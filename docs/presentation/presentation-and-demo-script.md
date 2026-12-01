# AMS Console: presentation and demo script

One script for the whole session: nine slides, then the live demo. **20 minutes in total.**

- Lines with no label, and lines marked **Say**, are what you say.
- [pause] means stop for two seconds. [click] means press the arrow once and wait for the slide to change.
- Other lines in [brackets], and lines marked **Do**, are what to do. **Show** is what the room should notice.
- Words in **bold** get a little extra weight.
- Never switch to Jira during the demo. Everything happens in the console.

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
| Demo step 1: Sign in and the home page | 0:30 | 10:40 |
| Demo step 2: Data Quality stops a bad ticket | 1:00 | 11:40 |
| Demo step 3: Triage corrects the priority | 1:30 | 13:10 |
| Demo step 4: Resolution suggests the fix | 1:30 | 14:40 |
| Demo step 5: The lead's view | 1:15 | 15:55 |
| Demo step 6: The engineer fixes and closes | 1:30 | 17:25 |
| Demo step 7: Knowledge Builder closes the loop | 0:45 | 18:10 |
| Demo step 8: The team is in control | 0:45 | 18:55 |
| Demo step 9: Close | 0:15 | 19:10 |
| Spare | 0:50 | 20:00 |

**If you are behind:** at 5:00 you should be starting slide 6. If you are later than that, skip slide 6 and say "you will see this live in a moment". The demo shows the same journey. You must start the demo by 11:00, or it will not fit.

**If you are behind in the demo:** skip the optional part of Step 2 and the assistant question in Step 4. If Step 4 still ends after clock 15:40, skip Step 5 (the lead's view) too. Never skip Step 6.

## Before you start (30 minutes before)

- Start the backend on port 8010 and the console on port 3000. Open the console at http://localhost:3000 in the browser, full screen. Use port 3000: the Atlassian sign-in only returns to that address.
- Check that you can sign in as all three people: an admin, a lead and an engineer.
- To start from a clean state, sign in as the admin and press Reset demo. It puts the console and Jira back to the saved starting point of 1 December 2026, which includes the five insurance tickets. Do it at least 10 minutes before, not in front of the room.
- Open these three tickets once, so they load fast later: AMS-28 "Insurance payment didn't go through", AMS-29 "Spelling mistake on the claim form page", and AMS-27 "Insurance payment didn't go through for deal 11111".
- Check that the checkout tickets (AMS-15 to AMS-20) show as **one** storm on the Incidents page, with a "Declare major incident" button on it.
- Close Jira, email and chat. Turn notifications off.
- Keep the deck open in a second tab, on slide 6, in case the console fails.

---

# Part 1: The presentation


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

# Part 2: The live demo

AMS-29 and AMS-27 are the two tickets from slide 2. The room has already seen them.

## Step 1: Sign in and the home page · 0:30 (clock 10:40)

**Do:** Be signed in as the admin before you switch to the console. Stay on Home.

**Say:** This is the console. I am signed in as an admin, so I see everything.

**Show:** The tiles at the top: how many tickets are open, and how many need a person.

**Say:** These tickets came in from Jira. ServiceNow and the mailbox come in the same way.

[pause]

## Step 2: Data Quality stops a bad ticket · 1:00 (clock 11:40)

**Do:** Open All tickets. Open AMS-28, "Insurance payment didn't go through".

**Say:** Look at this ticket. "Insurance payment failed. Please fix asap." Which deal? Which customer? Nobody can work on that.

**Show:** The Data Quality card: "Needs more information", the reason, and the list of what is missing.

**Say:** The agent has stopped it, and said why.

**Do:** In the same card, click the glowing "Draft reply to the requester" button. The reply opens as a pop-up.

**Show:** The drafted reply in the pop-up.

**Say:** It has also written the reply asking for the missing details.

**Do:** Click Close. Point to the "Post draft reply to Jira" button at the bottom of the card. Do not press it.

**Say:** One click sends it to the requester on their ticket.

**Say:** The engineer has not spent a minute on it.

[The next part is optional and takes about 30 seconds. Do it only if you are on time. If you skip it, leave the two closed rows under the card, "Add context for the agents" and "Updates", closed.]

**Say:** And sometimes the engineer already knows the answer. Then there is no need to wait for the requester.

**Do:** Under the card, open "Add context for the agents". Type: "The customer called. It is deal 20417. Deal history shows RETURNED with code PAD-RET-901." Click "Save and rerun".

**Show:** The page says the agents are running. Wait for Data Quality to turn green.

**Say:** The agent read my note together with the ticket. Now it has enough, and the ticket moves on.

[pause]

## Step 3: Triage corrects the priority · 1:30 (clock 13:10)

**Do:** Go back. Open AMS-29, "Spelling mistake on the claim form page".

**Say:** You saw this one on the slide. The requester marked it as the highest priority. It is a spelling mistake. Customers can still submit the form.

**Show:** The priority the agent set, P5, and the reason beside it.

**Say:** The agent used the rulebook, not the requester's guess. And because that is a big change, it waits for a person to agree.

**Do:** Accept the priority.

**Do:** Go back. Open AMS-27, "Insurance payment didn't go through for deal 11111".

**Say:** And this is the other ticket from the slide. It was raised as Medium. But a customer's insurance payment has failed, and their cover is at risk.

**Show:** The priority P2, the reason, and the SLA time left.

**Say:** The agent raised it, and it tells you why. The SLA clock is already running.

[pause]

## Step 4: Resolution suggests the fix · 1:30 (clock 14:40)

**Do:** Stay on AMS-27. Scroll to the Suggested fix.

**Say:** Now the part that used to take the longest. Finding the answer.

**Show:** The three steps, and the source next to them: KB-CRD-001.

**Say:** The ticket had a return code in it. The agent found the runbook article for that code, and picked the steps that apply.

**Say:** Every step shows where it came from. So the engineer can check it, not just trust it.

**Do:** If you are on time, type one question into the AI assistant on the ticket, for example: "What if the retry fails again?" If you are behind, skip it.

**Say:** And if something is unclear, the engineer can ask, right here on the ticket.

[pause]

## Step 5: The lead's view · 1:15 (clock 15:55)

**Do:** Use "View as" to become the lead. Open the Lead desk.

**Say:** Now I am the team lead.

**Show:** Each engineer's open tickets, hours and leave.

**Say:** Tickets are assigned by shift, leave and load. I only step in when everyone is at their limit.

**Do:** If AMS-27 has no engineer yet, assign it here to the engineer you will sign in as.

**Do:** Open Incidents.

**Say:** This morning several people reported that checkout is failing.

**Show:** One incident card, with the linked tickets inside it.

**Say:** The console grouped them into one incident. We work it once, not ten times. And the stakeholder update goes out on its own.

**Do:** If you are on time, click "Declare major incident" on the card and confirm.

**Say:** The lead decides when it is a major incident. The console records who declared it, and when.

[pause]

## Step 6: The engineer fixes and closes · 1:30 (clock 17:25)

**Do:** Use "View as" to become the engineer. Open My worklist.

**Say:** Now I am the engineer. My list is ordered by SLA time left. The most urgent is on top.

**Do:** Open AMS-27. Mark the fix as applied and working.

**Say:** I retried the payment, and it settled. The customer's cover is still active.

**Show:** The drafted closure note, with the gaps marked.

**Say:** The console has written the closure note. I only complete it.

**Do:** Complete the note and send it.

**Say:** Because this is a high-priority ticket, it goes to the lead for approval before it closes.

[pause]

## Step 7: Knowledge Builder closes the loop · 0:45 (clock 18:10)

**Do:** Go back to the admin. Open Agents, then Knowledge Builder.

**Say:** The ticket is closed. But the story does not end there.

**Show:** The drafts, the repeat issues, and the coverage per application.

**Say:** A fix that had no article becomes a draft article. An expert reviews it. Then the next search finds it.

[pause]

## Step 8: The team is in control · 0:45 (clock 18:55)

**Do:** Open Rule builder.

**Say:** The team writes the rules. Not us, and not the model.

**Show:** One rule, then the Runs page with the revert button.

**Do:** Open Settings, then Change history.

**Say:** Every change to a setting is recorded here, with who and when. And there are reports by application, by agent and by engineer.

[Do not open Reports unless someone asks: there is no time for it.]

[pause]

## Step 9: Close · 0:15 (clock 19:10)

**Do:** Go back to Home. Take your hands off the keyboard.

**Say:** So that is one ticket, from arrival to closure, in one place.

**Say:** The agents did the groundwork. A person made every decision.

[pause]

**Say:** Happy to take questions.

---

## If something goes wrong

- **A page is slow or blank:** say "let me show you the same thing on the slide", and go to slide 6 in the deck.
- **The suggested fix is missing:** open another ticket that has one; say that the agent answers "no match" when no runbook covers the problem.
- **Sign-in fails:** use the admin and "View as" for the other two roles.
- **Someone asks to see Jira:** say that Jira is only the source and the destination, and the closure note is written back there.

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

## After the session

- Press Reset demo before the next run. It puts AMS-27, AMS-28 and AMS-29 back as they were. AMS-30 and AMS-31 are spare tickets of the same kind if you want a second example.
