# AMS Console: live demo guide

Step by step, **9 minutes**. Do this straight after slide 9. Deck and demo together are 20 minutes: about 10 for the deck, 9 for the demo, and almost a minute spare.

- **Do** is what to click. **Say** is what to say. **Show** is what the room should notice.
- [pause] means stop for two seconds.
- Never switch to Jira during the demo. Everything happens in the console.
- The demo uses the five insurance tickets, AMS-27 to AMS-31 (application: CreditorProtect). Rehearse once and adjust anything that differs.
- AMS-29 and AMS-27 are the two tickets on slide 2. Say so: the room has already seen them.
- The time after each step name is how long it should take. The clock in brackets is where you should be when it ends, counted from the start of the demo.
- **If you are behind:** skip the optional part of Step 2 and the assistant question in Step 4. If Step 4 still ends after 5:30, skip Step 5 (the lead's view) too. Never skip Step 6.

## Before the demo (30 minutes before)

- Start the backend on port 8010 and the console on port 3000. Open the console at http://localhost:3000 in the browser, full screen. Use port 3000: the Atlassian sign-in only returns to that address.
- Check that you can sign in as all three people: an admin, a lead and an engineer.
- To start from a clean state, sign in as the admin and press Reset demo. It puts the console and Jira back to the saved starting point of 1 December 2026, which includes the five insurance tickets. Do it at least 10 minutes before, not in front of the room.
- Open these three tickets once, so they load fast later: AMS-28 "Insurance payment didn't go through", AMS-29 "Spelling mistake on the claim form page", and AMS-27 "Insurance payment didn't go through for deal 11111".
- Check that the checkout tickets (AMS-15 to AMS-20) show as **one** storm on the Incidents page, with a "Declare major incident" button on it.
- Close Jira, email and chat. Turn notifications off.
- Keep the deck open in a second tab, on slide 6, in case the console fails.

## Step 1: Sign in and the home page · 0:30 (ends 0:30)

**Do:** Be signed in as the admin before you switch to the console. Stay on Home.

**Say:** This is the console. I am signed in as an admin, so I see everything.

**Show:** The tiles at the top: how many tickets are open, and how many need a person.

**Say:** These tickets came in from Jira. ServiceNow and the mailbox come in the same way.

[pause]

## Step 2: Data Quality stops a bad ticket · 1:00 (ends 1:30)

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

## Step 3: Triage corrects the priority · 1:30 (ends 3:00)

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

## Step 4: Resolution suggests the fix · 1:30 (ends 4:30)

**Do:** Stay on AMS-27. Scroll to the Suggested fix.

**Say:** Now the part that used to take the longest. Finding the answer.

**Show:** The three steps, and the source next to them: KB-CRD-001.

**Say:** The ticket had a return code in it. The agent found the runbook article for that code, and picked the steps that apply.

**Say:** Every step shows where it came from. So the engineer can check it, not just trust it.

**Do:** If you are on time, type one question into the AI assistant on the ticket, for example: "What if the retry fails again?" If you are behind, skip it.

**Say:** And if something is unclear, the engineer can ask, right here on the ticket.

[pause]

## Step 5: The lead's view · 1:15 (ends 5:45)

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

## Step 6: The engineer fixes and closes · 1:30 (ends 7:15)

**Do:** Use "View as" to become the engineer. Open My worklist.

**Say:** Now I am the engineer. My list is ordered by SLA time left. The most urgent is on top.

**Do:** Open AMS-27. Mark the fix as applied and working.

**Say:** I retried the payment, and it settled. The customer's cover is still active.

**Show:** The drafted closure note, with the gaps marked.

**Say:** The console has written the closure note. I only complete it.

**Do:** Complete the note and send it.

**Say:** Because this is a high-priority ticket, it goes to the lead for approval before it closes.

[pause]

## Step 7: Knowledge Builder closes the loop · 0:45 (ends 8:00)

**Do:** Go back to the admin. Open Agents, then Knowledge Builder.

**Say:** The ticket is closed. But the story does not end there.

**Show:** The drafts, the repeat issues, and the coverage per application.

**Say:** A fix that had no article becomes a draft article. An expert reviews it. Then the next search finds it.

[pause]

## Step 8: The team is in control · 0:45 (ends 8:45)

**Do:** Open Rule builder.

**Say:** The team writes the rules. Not us, and not the model.

**Show:** One rule, then the Runs page with the revert button.

**Do:** Open Settings, then Change history.

**Say:** Every change to a setting is recorded here, with who and when. And there are reports by application, by agent and by engineer.

[Do not open Reports unless someone asks: there is no time for it.]

[pause]

## Step 9: Close · 0:15 (ends 9:00)

**Do:** Go back to Home. Take your hands off the keyboard.

**Say:** So that is one ticket, from arrival to closure, in one place.

**Say:** The agents did the groundwork. A person made every decision.

[pause]

**Say:** Happy to take questions.

## If something goes wrong

- **A page is slow or blank:** say "let me show you the same thing on the slide", and go to slide 6 in the deck.
- **The suggested fix is missing:** open another ticket that has one; say that the agent answers "no match" when no runbook covers the problem.
- **Sign-in fails:** use the admin and "View as" for the other two roles.
- **Someone asks to see Jira:** say that Jira is only the source and the destination, and the closure note is written back there.

## After the demo

- Press Reset demo before the next run. It puts AMS-27, AMS-28 and AMS-29 back as they were. AMS-30 and AMS-31 are spare tickets of the same kind if you want a second example.
