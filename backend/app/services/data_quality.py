"""Run the Data Quality agent over pending tickets and record each verdict."""

import hashlib
import logging
from collections import Counter
from dataclasses import asdict, dataclass, field

from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.agents.data_quality.model_check import check_completeness, dq_completeness_spec
from app.agents.data_quality.rules import evaluate
from app.agents.data_quality.verdict import Verdict
from app.core.config import settings
from app.llm import ModelError, ModelUnavailableError
from app.llm.client import effort, model_id
from app.models.ticket import AgentRun, PipelineStatus, Ticket
from app.services import feedback

logger = logging.getLogger("app.data_quality")

AGENT = "data_quality"
VERDICT_STATUS = {
    Verdict.NOT_AN_INCIDENT: PipelineStatus.REJECTED,
    Verdict.NEEDS_INFO: PipelineStatus.AWAITING_INFO,
    Verdict.PASSED: PipelineStatus.DQ_PASSED,
}  # uncertain keeps the ticket pending until the model step decides
ASK_FOR = ["what is not working", "which application", "the error message or what you see"]  # when a rule says needs_info


@dataclass
class RunResult:
    evaluated: int = 0
    skipped: int = 0
    model_errors: int = 0
    by_verdict: Counter = field(default_factory=Counter)


def chase_email(missing: list[str]) -> str:
    """The reply drafted for the reporter when a rule stops a ticket: the same shape as the model's chase email."""
    asks = "\n".join(f"{n}. {item[:1].upper()}{item[1:]}." for n, item in enumerate(missing, 1))
    return ("Hello,\n\nThank you for raising a ticket. To help us look into this, could you please tell us:\n\n"
            f"{asks}\n\nOnce we have these details we can start investigating.\n\nKind regards,\nApplication Support")


def reporter_text(ticket: Ticket) -> str:
    """The original description, every reply from the reporter and the support engineer's note, so a re-check sees the
    full story."""
    note = [f"Note from the support engineer:\n{ticket.guidance}"] if ticket.guidance else []
    return "\n\n".join([ticket.description, *(c.body for c in ticket.comments if c.from_reporter), *note])


def fingerprint(*parts: str | None) -> str:
    """Hash of what the check saw. Equal fingerprints mean it would see the same thing again."""
    return hashlib.sha256("\x1f".join(p or "" for p in parts).encode()).hexdigest()


def last_run(ticket: Ticket, agent: str) -> AgentRun | None:
    return next((r for r in reversed(ticket.agent_runs) if r.agent == agent), None)


class OutageBreaker:
    """Counts model outages in a row. A run stops once `limit` is reached; any other result resets the count."""

    def __init__(self, limit: int):
        self.limit, self.in_a_row = limit, 0

    def record(self, error: ModelError | None) -> bool:
        """Record one ticket's outcome (None = no model error). True means: stop the run now."""
        self.in_a_row = self.in_a_row + 1 if isinstance(error, ModelUnavailableError) else 0
        return self.in_a_row >= self.limit


def _input_hash(ticket: Ticket, body: str) -> str:
    """What the check saw, including which stages ran: switching the model on or changing its prompt re-checks."""
    model = f"{model_id('data_quality')}|{effort('data_quality')}|{dq_completeness_spec().prompt_version}"
    stages = model if settings.LLM_ENABLED else "rules"
    return fingerprint(ticket.summary, body, ticket.attachments, ticket.application, stages)


def check_ticket(db: Session, ticket: Ticket) -> AgentRun:
    """Rules first; the model only for tickets the rules cannot decide, and only when LLM_ENABLED.

    Raises app.llm.ModelError if the model gives no usable answer. The rules verdict is still recorded,
    without an input hash, so the next run tries again.
    """
    body = reporter_text(ticket)
    input_hash = _input_hash(ticket, body)
    asked = last_run(ticket, AGENT)  # the check before this one
    outcome = evaluate(ticket.summary, body, ticket.attachments, ticket.application)
    final = AgentRun(
        ticket_id=ticket.id,
        agent=AGENT,
        verdict=outcome.verdict,
        input_hash=input_hash,
        output={"stage": "rules", "rule": outcome.rule, "reason": outcome.reason, "signals": asdict(outcome.signals),
                **({"missing": ASK_FOR, "chase_email": chase_email(ASK_FOR)} if outcome.verdict == Verdict.NEEDS_INFO else {})},
    )
    db.add(final)

    if outcome.verdict == Verdict.UNCERTAIN and settings.LLM_ENABLED:
        try:
            answer, audit = check_completeness(ticket, body, outcome.signals)
        except ModelError:
            final.input_hash = None
            final.output = {**final.output, "ai": "failed"}  # counted on the dashboard
            raise
        final = AgentRun(
            ticket_id=ticket.id,
            agent=AGENT,
            verdict=Verdict.PASSED if answer.complete else Verdict.NEEDS_INFO,
            input_hash=input_hash,
            output={"stage": "model", "answer": answer.model_dump(), "audit": asdict(audit)},
        )
        db.add(final)

    ticket.pipeline_status = VERDICT_STATUS.get(final.verdict, ticket.pipeline_status)
    if asked is not None and asked.verdict == Verdict.NEEDS_INFO and final.verdict == Verdict.PASSED and any(
            c.from_reporter and c.created_at.replace(tzinfo=None) > asked.created_at.replace(tzinfo=None)  # both UTC
            for c in ticket.comments):
        # the reporter's reply supplied what Data Quality asked for: it was right to ask
        feedback.from_use(db, asked, feedback.UP, "Reporter reply", "the reporter supplied what was missing")
    return final


def run_data_quality(db: Session) -> RunResult:
    """Check every pending ticket. Tickets whose input has not changed since their last check are skipped."""
    tickets = db.scalars(
        select(Ticket)
        .where(Ticket.pipeline_status == PipelineStatus.PENDING, Ticket.closed_at.is_(None))  # closed in the source: left alone
        .options(selectinload(Ticket.agent_runs), selectinload(Ticket.comments))
    ).all()

    result = RunResult()
    breaker = OutageBreaker(settings.DQ_OUTAGE_BREAKER)
    for ticket in tickets:
        last = last_run(ticket, AGENT)
        if last is not None and last.input_hash == _input_hash(ticket, reporter_text(ticket)):
            result.skipped += 1
            continue

        try:
            agent_run = check_ticket(db, ticket)
        except ModelError as exc:
            result.model_errors += 1
            logger.warning(f"Data Quality: model stage failed for {ticket.id}: {exc!r}")
            if breaker.record(exc):
                logger.error(f"Data Quality: model unavailable {breaker.in_a_row} times in a row, stopping this run")
                break
            continue
        breaker.record(None)
        result.evaluated += 1
        result.by_verdict[agent_run.verdict] += 1
    db.commit()

    logger.info(
        f"Data Quality: evaluated={result.evaluated} skipped={result.skipped} "
        f"model_errors={result.model_errors} by_verdict={dict(result.by_verdict)}"
    )
    return result
