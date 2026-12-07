"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { RefreshCw } from "lucide-react";
import { AppShell } from "@/components/console/app-shell";
import { PageHeader } from "@/components/console/page-header";
import { TicketCard } from "@/components/console/persona-overview";
import { NO_ENGINEER, STATUSES, appOf, statusOf, useBoard } from "@/components/console/persona-parts";
import { useAttention } from "@/hooks/use-attention";
import { usePerson, useViewAs } from "@/lib/view-as";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const never = () => () => {};
const thisMinute = () => Math.floor(Date.now() / 60000) * 60000;
const SELECT = "h-8 rounded-[10px] bg-raised px-2.5 text-[13px] text-foreground shadow-raised outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Every open ticket as a card in the column of its work status. Read only: cards move as agents and people act. */
export default function BoardPage() {
  const engineer = useViewAs() === "engineer";
  const viewer = usePerson();
  const { board, error, load } = useBoard(engineer ? viewer : undefined);
  const storms = useAttention().data?.storms ?? [];
  const now = useSyncExternalStore(never, thisMinute, () => null);
  const [app, setApp] = useState("all");
  const [person, setPerson] = useState("all");

  const tickets = useMemo(() => board?.tickets ?? [], [board]);
  const apps = [...new Set(tickets.map(appOf))].sort();
  const people = [...new Set(tickets.map((t) => t.assignee ?? NO_ENGINEER))].sort();
  const shown = tickets.filter((t) => (app === "all" || appOf(t) === app) && (person === "all" || (t.assignee ?? NO_ENGINEER) === person));

  // One card per storm: the main ticket stands for the others, the way the Overview shows it.
  const stormOf = new Map(storms.flatMap((s) => s.ticket_ids.map((id) => [id, s] as const)));
  const cards = shown.filter((t) => {
    const s = stormOf.get(t.id);
    return !s || s.main_ticket_id === t.id || !shown.some((o) => o.id === s.main_ticket_id);
  });

  return (
    <AppShell>
      <PageHeader
        title="Project board"
        context={engineer ? "Your open tickets by where they are in the workflow." : "Every open ticket by where it is in the workflow. Cards move as the agents and people act."}
        actions={
          <Button variant="secondary" onClick={load}>
            <RefreshCw />
            Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        <select aria-label="Application" value={app} onChange={(e) => setApp(e.target.value)} className={SELECT}>
          <option value="all">All applications</option>
          {apps.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        {!engineer && (
          <select aria-label="Engineer" value={person} onChange={(e) => setPerson(e.target.value)} className={SELECT}>
            <option value="all">All engineers</option>
            {people.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        )}
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {!board && !error && <p className="text-muted-foreground">Loading…</p>}

      {board && (
        <div className="scroll-thin -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
          {STATUSES.map((status) => {
            const column = cards.filter((t) => statusOf(t)?.key === status.key);
            return (
              <section key={status.key} aria-label={status.label} className="flex w-72 shrink-0 flex-col gap-3 rounded-[20px] bg-card p-3 [&_[data-slot=card]]:bg-raised [&_[data-slot=card]]:shadow-raised">
                <header className="flex items-baseline justify-between gap-2 px-1">
                  <div>
                    <h2 className="text-sm font-semibold">{status.label}</h2>
                    <p className="text-xs text-muted-foreground">{status.sub}</p>
                  </div>
                  <span className="rounded-[6px] bg-raised px-1.5 text-xs font-medium tabular-nums shadow-raised">{column.length}</span>
                </header>
                {column.length === 0 && <p className="px-1 py-6 text-center text-xs text-muted-foreground">No tickets</p>}
                {column.map((t) => {
                  const s = stormOf.get(t.id);
                  return <TicketCard key={t.id} ticket={t} now={now} stack={s && s.main_ticket_id === t.id ? s.ticket_count : 1} />;
                })}
              </section>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
