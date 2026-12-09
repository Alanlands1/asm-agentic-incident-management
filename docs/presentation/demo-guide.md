# AOC: live demo guide

Step by step, **9 minutes**. Do this straight after slide 9. Deck and demo together are 20 minutes: about 10 for the deck, 9 for the demo, and almost a minute spare.

- **Do** is what to click. **Say** is what to say. **Show** is what the room should notice.
- [pause] means stop for two seconds.
- Never switch to Jira during the demo. Everything happens in the console.
- The demo uses the five insurance tickets, AMS-27 to AMS-31 (application: CreditorProtect). Rehearse once and adjust anything that differs.
- The demo has two parts. Part 1 (Steps 1 to 6, about 5 minutes) takes the two tickets on slide 2, AMS-29 and AMS-27, from arrival to closure. Say so: the room has already seen them. Part 2 (Steps 7 to 11, about 4 minutes) shows the other features as extras.
- You start as the engineer, not the admin: the deck opened with the engineer's problem, so the room sees the engineer's screen first. The roles then go up: engineer (Steps 1 to 7), lead (Step 8), admin (Steps 9 to 11).
- The time after each step name is how long it should take. The clock in brackets is where you should be when it ends, counted from the start of the demo.
- **If you are behind:** skip the assistant question in Step 4, the optional part of Step 7, and the two "if you are on time" parts of Step 8. If Part 1 ends after 5:45, skip Step 10. If it ends after 6:15, skip Step 9 too. If it ends after 7:00, skip Step 8 too. Never skip Steps 1 to 6, and always finish with Step 11.

## Before the demo (30 minutes before)

- Start the backend on port 8010 and the console on port 3000. Open the console at http://localhost:3000 in the browser, full screen. Use port 3000: the Atlassian sign-in only returns to that address.
- Check that you can sign in as all three people: an admin, a lead and an engineer.
- To start from a clean state, sign in as the admin and press Reset demo. It puts the console and Jira back to the saved starting point of 1 December 2026, which includes the five insurance tickets. Do it at least 10 minutes before, not in front of the room.
- After the reset, AMS-27 has no engineer. Open AMS-27 as the admin or the lead and set "Assigned to" (in Details, on the right) to the engineer you will be in the demo, Alan Test. Do this after every reset: the engineer comes before the lead's view, and an engineer cannot assign tickets.
- Last thing before you present: signed in as the admin, use "View as" to become that engineer, and leave the console on My worklist. Check that AMS-27 is in the list.
- Open these three tickets once, so they load fast later: AMS-29 "Spelling mistake on the claim form page", AMS-27 "Insurance payment didn't go through for deal 11111", and AMS-28 "Insurance payment didn't go through".
- Check that the checkout tickets (AMS-15 to AMS-20) show as **one** storm on the Incidents page, with a "Declare major incident" button on it.
- Close Jira, email and chat. Turn notifications off.
- Keep the deck open in a second tab, on slide 6, in case the console fails.

# Part 1: The two tickets from the slide

## Step 1: The engineer's worklist · 0:30 (ends 0:30)

**Do:** Be viewing as the engineer, on My worklist, before you switch to the console.

**Say:** This is the console. I am the support engineer, and this is my morning.

**Show:** The greeting with the engineer's name, and the list of tickets under it.

**Say:** These are my tickets, ordered by priority, then by deadline. The most urgent is on top.

**Say:** They came in from Jira. ServiceNow and the mailbox come in the same way.

[pause]

## Step 2: The spelling mistake drops to P5 · 0:45 (ends 1:15)

**Do:** Open All tickets. Open AMS-29, "Spelling mistake on the claim form page". (It has no engineer yet, so it is not on My worklist.)

**Say:** You saw this one on the slide. The requester marked it as the highest priority. It is a spelling mistake. Customers can still submit the form.

**Show:** The priority the agent set, P5, and the reason beside it.

**Say:** The agent used the rulebook, not the requester's guess. And because that is a big change, it waits for a person to agree.

**Do:** Click "Agree with P5".

[pause]

## Step 3: The failed payment goes up to P2 · 0:45 (ends 2:00)

**Do:** Go back to My worklist. Open AMS-27, "Insurance payment didn't go through for deal 11111".

**Say:** And this is the other ticket from the slide. It was raised as Medium. But a customer's insurance payment has failed, and their cover is at risk.

**Show:** The priority P2, the reason, and the SLA time left.

**Say:** The agent raised it, and it tells you why. The SLA clock is already running.

[pause]

## Step 4: Resolution suggests the fix · 1:15 (ends 3:15)

**Do:** Stay on AMS-27. Scroll to the Suggested fix.

**Say:** Now the part that used to take the longest. Finding the answer.

**Show:** The three steps, and the source next to them: KB-CRD-001.

**Say:** The ticket had a return code in it. The agent found the runbook article for that code, and picked the steps that apply.

**Say:** Every step shows where it came from. So the engineer can check it, not just trust it.

**Do:** If you are on time, click "Ask the AI assistant" under the fix, type "What if the retry fails again?" and press Ctrl+Enter. The answer takes about 10 seconds. Close the panel with the X. If you are behind, skip it.

**Say:** And if something is unclear, the engineer can ask, right here on the ticket.

[pause]

## Step 5: The engineer fixes and closes · 1:45 (ends 5:00)

**Do:** Stay on AMS-27. Under the fix, click "Yes, resolved". Speak while the closure note is drafted: it takes about 10 seconds.

**Say:** I retried the payment, and it settled. The customer's cover is still active.

**Show:** The drafted closure note. Closure Quality says "needs work", and the last line reads "Checked: [engineer to add: check]".

**Say:** The console has written the closure note, and it tells me what is still missing: how I checked the fix.

**Do:** In the note, replace "[engineer to add: check]" with: "Retried the premium once. Deal history shows SETTLED and the coverage is still ACTIVE." Click "Save and recheck" and wait about 10 seconds for "Ready to submit".

**Say:** I only complete it. Now it meets the standard.

**Do:** Click "Submit for lead approval".

**Say:** Because this is a high-priority ticket, it goes to the lead for approval before it closes.

[pause]

## Step 6: The two tickets, done · 0:15 (ends 5:15)

**Do:** Stay as the engineer. Go back to My worklist. Speak while the page changes.

**Say:** Those are the two tickets from the slide. One was lowered, one was raised, fixed and sent for closure. All in one place.

**Say:** Now let me show you what else is around them.

[pause]

# Part 2: The extras

## Step 7: Data Quality stops a bad ticket · 1:00 (ends 6:15)

**Do:** Open All tickets. Open AMS-28, "Insurance payment didn't go through".

**Say:** Before either of those tickets reached me, there was a check. Here is one it stopped.

**Say:** "Insurance payment failed. Please fix asap." Which deal? Which customer? Nobody can work on that.

**Show:** The Data Quality card: "Needs more information", the reason, and the list of what is missing.

**Say:** The agent has stopped it, and said why.

**Do:** In the same card, click the glowing "Draft reply to the requester" button. The reply opens as a pop-up.

**Show:** The drafted reply in the pop-up.

**Say:** It has also written the reply asking for the missing details.

**Do:** Click Close. Point to the "Post draft reply to Jira" button at the bottom of the card. Do not press it.

**Say:** One click sends it to the requester on their ticket. I have not spent a minute on it.

[The next part is optional and takes about 30 seconds. Do it only if you are ahead of the clock. If you skip it, leave the two closed rows under the card, "Add context for the agents" and "Updates", closed.]

**Say:** And sometimes I already know the answer. Then there is no need to wait for the requester.

**Do:** Under the card, open "Add context for the agents". Type: "The customer called. It is deal 20417. Deal history shows RETURNED with code PAD-RET-901." Click "Save and rerun".

**Show:** The page says the agents are running. Wait for Data Quality to turn green.

**Say:** The agent read my note together with the ticket. Now it has enough, and the ticket moves on.

[pause]

## Step 8: The lead's view · 1:15 (ends 7:30)

**Do:** Use "View as" to become the lead. Open the Lead desk.

**Say:** Now I am the team lead.

**Show:** The tile "Closure notes to approve: 1", and AMS-27 in the list under it.

**Say:** Here is the closure note I just sent as the engineer. It waits for the lead.

**Do:** If you are on time, click "Review closure note", then "Approve closure note", then "Send closure note to Jira". After about 10 seconds every stage at the top is green and the ticket is closed. Then go back to the Lead desk.

**Say:** Approved, sent to Jira, and closed. That ticket is done.

**Show:** The Unassigned list: each ticket has a suggested engineer, and the reason beside it.

**Say:** Tickets are assigned by shift, leave and load. I only step in when everyone is at their limit.

**Do:** Open Incidents.

**Say:** This morning six tickets came in about checkout failing.

**Show:** One incident card, with the linked tickets inside it.

**Say:** The console grouped them into one incident. We work it once, not ten times. And the stakeholder update goes out on its own.

**Do:** If you are on time, click "Declare major incident" on the card and confirm.

**Say:** The lead decides when it is a major incident. The console records who declared it, and when.

[pause]

## Step 9: Knowledge Builder closes the loop · 0:45 (ends 8:15)

**Do:** Use "View as" to go back to yourself, the admin. Open Agents, then Knowledge Builder. Click the Coverage tab. (The Drafts and Repeat issues tabs are empty in the demo data: do not stop on them.)

**Say:** And this is the admin, who sees everything. When a ticket is closed, the story does not end there.

**Show:** The coverage per application. If you closed AMS-27 in Step 8, the CreditorProtect row shows one case, 100% covered.

**Say:** Every fix is matched to a knowledge article. A fix that has no article becomes a draft article. An expert reviews it. Then the next search finds it.

[pause]

## Step 10: The team is in control · 0:30 (ends 8:45)

**Do:** Open Settings, then Change history. (Do not open Rule builder: the demo data has no rules to show.)

**Say:** The team writes the rules. Not us, and not the model.

**Say:** Every change to a setting is recorded here, with who and when. And there are reports by application, by agent and by engineer.

[Do not open Reports unless someone asks: there is no time for it.]

[pause]

## Step 11: Close · 0:15 (ends 9:00)

**Do:** Go back to Home. Take your hands off the keyboard.

**Say:** So that is the two tickets from the slide, from arrival to closure, and what sits around them. In one place.

**Say:** The agents did the groundwork. A person made every decision.

[pause]

**Say:** Happy to take questions.

## If something goes wrong

- **A click answers "Internal Server Error":** the model is not reachable (on 9 December it was a rejected API key). Do not retry in front of the room. Say "let me show you the same thing on the slide", and go to slide 6.
- **A page is slow or blank:** say "let me show you the same thing on the slide", and go to slide 6 in the deck.
- **The suggested fix is missing:** open another ticket that has one; say that the agent answers "no match" when no runbook covers the problem.
- **Sign-in fails:** use the admin and "View as" for the other two roles.
- **Someone asks to see Jira:** say that Jira is only the source and the destination, and the closure note is written back there.

## After the demo

- Press Reset demo before the next run. It puts AMS-27, AMS-28 and AMS-29 back as they were. AMS-30 and AMS-31 are spare tickets of the same kind if you want a second example.
