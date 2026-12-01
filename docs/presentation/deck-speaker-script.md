# AMS Console: speaker script

Nine slides in about 10 minutes, then the live demo in 9 minutes, with almost a minute spare. **20 minutes in total.**

- [pause] means stop for two seconds. Let it land.
- [click] means press the arrow once and wait for the slide to change.
- Other lines in [brackets] are what to do, not what to say.
- Words in **bold** get a little extra weight.

## Time plan

| Part | Length | Clock when it ends |
|---|---|---|
| Slide 1: Opening | 0:40 | 0:40 |
| Slide 2: Two tickets | 1:20 | 2:00 |
| Slide 3: Six gaps | 0:50 | 2:50 |
| Slide 4: The knowledge exists | 1:00 | 3:50 |
| Slide 5: Five agents | 0:45 | 4:35 |
| Slide 6: One ticket, start to finish | 1:15 | 5:50 |
| Slide 7: Twelve capabilities | 1:20 | 7:10 |
| Slide 8: What we have measured | 1:45 | 8:55 |
| Slide 9: Where it stands, and the bridge to the demo | 1:15 | 10:10 |
| Live demo (see the demo guide) | 9:00 | 19:10 |
| Spare | 0:50 | 20:00 |

**If you are behind:** at 5:00 you should be starting slide 6. If you are later than that, skip slide 6 and say "you will see this live in a moment". The demo shows the same journey. You must start the demo by 11:00, or it will not fit.

---

**Slide 1: Opening** (0:40)

[do not look at the slide yet]

We asked one of our AMS support engineers a simple question.

Where does your time actually go on an incident?

[pause]

The answer was not "fixing it".

It was everything **before** the fix, and everything **after** it.

[pause]

Let me show you what that looks like.

[click]

---

**Slide 2: Two tickets** (1:20)

[point to the two boxes at the top, then follow each arrow down to its page]

Here are two tickets from the same morning.

They did not even come from the same place. One was raised in **Jira**. The other came by email, to the **support mailbox**.

[point to the red ring on each page as you say its priority]

The first is marked **Priority 1**. The problem is a spelling mistake on the claim form page.

The second is marked **Medium**. It says: insurance payment did not go through for deal 11111.

[pause]

Nobody did anything wrong. The requester picked a priority, because the form asks for one.

[click: the three questions pop up over the two pages]

So the engineer has three questions before any real work starts.

Is this ticket complete?

Is the priority right?

Has someone solved this before?

[pause]

[click: the pop-up closes, and a green band appears under each page. Point to it.]

That is what the AMS Console is for.

The spelling mistake drops to P5. The failed payment goes up to P2, and its SLA clock starts.

Every ticket reaches the engineer checked, prioritised, and with a suggested fix.

**The engineer still decides.**

---

**Slide 3: Six gaps** (0:50)

[the first gap is on screen. Click once for each of the next five, as you name it. Keep moving: one line each.]

Those two tickets show one gap. We see six, on every incident.

One. Tickets arrive incomplete, so the work waits.

Two. The priority is the requester's guess.

Three. Finding a free engineer takes a round of messages.

Four. The knowledge is scattered across runbooks, old tickets, emails and people.

Five. One outage arrives as twenty tickets, and deadlines slip unseen.

Six. Closure notes are written by hand, and often late.

[pause]

None of these is a hard problem on its own.

They all happen to the **same ticket**.

---

**Slide 4: The knowledge exists** (1:00)

[point to the left side]

This is today.

A request can come from **three places**. Jira, ServiceNow, or the support mailbox.

Then the searching starts. Past tickets. Runbooks. Confluence pages. And the people who solved it before.

The engineer goes through each one, **by hand**.

[pause]

[click, point to the right side]

Now add the console.

Every source comes into **one place**.

The console reads every runbook, every past ticket, and every published article.

It brings a **suggested fix**, with the source of each step beside it.

The engineer checks the facts, and **confirms**.

---

**Slide 5: Five agents** (0:45)

[the first agent is on screen. Click once for each of the next four, as you name it.]

The console is five agents. Each has one job.

**Data Quality** checks the ticket before work starts.

**Triage** sets the priority from the business rulebook.

**Resolution** suggests a fix, with its sources.

**Closure Quality** drafts the closure note and marks the gaps.

**Knowledge Builder** turns a good fix into an article, so the next engineer finds it in one search.

[click, point to the row below]

Around them: the Lead desk assigns the ticket. Incidents and SLA groups twenty tickets into one. And the assistant answers questions on the ticket.

---

**Slide 6: One ticket, start to finish** (1:15)

[one click per step, one line per click. Do not explain: the demo does that.]

Here is the whole journey, with our insurance payment ticket. You will see it live in a few minutes.

[click]

An email arrives: **insurance payment failed**.

[click]

**Data Quality** checks it. The deal number is there, so it is complete.

[click]

**Triage** checks the rulebook, and raises the priority. The SLA clock starts.

[click]

**Resolution** reads the runbooks and past tickets, and finds the fix.

[click]

The ticket is assigned. The engineer applies the fix and confirms that it worked.

[click]

**Closure Quality** drafts the closure note. The engineer completes it and sends it.

[click]

**Knowledge Builder** writes up a new fix as a draft article.

[click]

And that is the loop. The article feeds the next search. So next time, the answer is **already there**.

---

**Slide 7: Twelve capabilities** (1:20)

[do not read the cards. Click once for each column.]

Twelve capabilities make that work, in three groups.

Look at the colours first. The red cards use AI. The dark cards do not.

Only **five of the twelve** use AI. The other seven are plain rules and code.

[pause]

[point to the first column]

**Accurate answers.** The agent searches, reads what it found, and searches again. It searches by meaning and by keyword. And if the model says something about a ticket, it must show the **exact words** from the ticket.

[click, point to the second column]

**Faster handling.** Rules go first, and the model is asked only once. Twenty tickets for one problem become **one incident**. Every ticket shows its SLA time left. And assignment is automatic.

[click, point to the third column]

**Under control.** The team writes the rules, and can **undo** any run. Personal data is masked before any model sees it. And every change is recorded, with who and when.

---

**Slide 8: What we have measured** (1:45)

[point to the big number on the left]

A fair question now is: does it actually work?

For the AI, we use **RAGAS**. It is a standard open-source way to score this kind of search-and-answer system.

We gave the Resolution agent 25 closed tickets where we know the right answer. A second model acted as the judge.

[pause]

The headline is **faithfulness: 0.95 out of 1**. That means the answer comes from what the agent read, not from guessing.

[point to the three tiles below]

The same run gives three more scores.

Context precision is **0.98**: the articles it read were the useful ones.

Context recall is **1**: the articles it read covered the full answer.

And for all 25 tickets, it cited the **right runbook article**.

[pause]

[point to the four rows]

The other four agents are scored against cases with a known answer. Across all five agents, **205 of 205 passed**.

[click, point to the middle panel]

The build itself has **445** automated tests. All pass.

[click, point to the right panel]

And what is still open. The test cases are small, and our own team wrote them, so the support lead still has to confirm them. Resolution is scored on 25 of its 33 tickets; the full set is next.

None of this blocks the demo. All of it comes before wider use.

---

**Slide 9: Where it stands** (1:15, including the bridge)

[the first column is on screen. Click once for each of the next two, and once for the bottom strip.]

So where are we today? There are eighteen capabilities in total.

**Ten** are working in this demo, right now. All five agents, the assistant, the Lead desk, incidents and SLA, reports, and sign-in with a live Jira project.

[click]

**Four** are in progress. They are built, but they run on sample or provisional data. ServiceNow and the mailbox load from files, and the SLA targets are ours.

[click]

**Four** are planned. Ask a question, a log analyzer, problem records, and an agent for major incidents.

[click, point to the bottom strip]

To move from a demo to a pilot, we need three things.

The support lead confirms our test cases. We get access to ServiceNow and the mailbox. And we agree the SLA targets.

[pause]

[look up from the slide]

The agents do the groundwork. **Our people make the decisions.**

Let me show you. Remember the two tickets from the start? Here they are, live.

[switch to the console. Follow the demo guide.]

---

## If they ask

- **"Is this live?"** It is a demo build. Ten of eighteen capabilities work today, on a live Jira project.
- **"Has it saved time?"** We have not measured that yet. Slide 8 shows what we have measured.
- **"What is RAGAS?"** An open-source method for scoring systems that search and then answer. A second model reads the agent's answer and what the agent had read, and scores how well they match. Each score is between 0 and 1.
- **"How good are the scores?"** 205 of 205, on small case sets our team wrote. The support lead still has to confirm them.
- **"Did anything fail?"** One. On 33 tickets Triage had not seen before, it got 32 right. That set is not on the slide.
- **"How did you test Resolution?"** 25 closed tickets with a known answer, scored with RAGAS: faithfulness 0.95, context precision 0.98, context recall 1.00. All 25 cited the right article. The full set is still to run.
- **"Did you score answer relevance?"** (Not on the slide. Only if someone asks.) Yes: 0.50 on the same 25 tickets. That score compares the wording of the answer with the wording of the ticket. Our answers go straight to the cause and the fix, so the wording is far from the ticket even when the fix is right. Having the answer restate the reported problem first should raise it; that change is planned for after the demo.
- **"Which AI?"** Claude. Personal data is masked by Presidio before every call.
- **"How much does the AI do alone?"** It assigns tickets, groups incidents and sends stakeholder updates. Changing a priority, applying a fix, sending a closure note and publishing an article always need a person.
- **"Who uses it?"** Three roles, one console. The engineer works the ticket, the lead runs the team and approves P1 and P2 closures, and the admin writes the rules and can turn the model off.
- **"Do we move off Jira or ServiceNow?"** No. They stay the source and the destination.
- **"What if the model is wrong or down?"** Rules run first and do not need it. An admin can turn it off.
