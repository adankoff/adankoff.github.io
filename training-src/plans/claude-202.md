# Claude 202 · Automate the routine

- **Promise:** After this course you can pick a routine job worth automating, have Claude run it on a schedule against the right files and mail, review every result before it goes out, and show how much time it saves.
- **Audience:** team leads and power users who finished 201.
- **Length:** same as 101 (Start, 6 sections, Wrap-up; ~45–60 min self-paced).
- **Prerequisite:** 101 (prompt anatomy, Projects, Skills, Artifacts) and 201. Link back instead of reteaching.
- **URL:** alex.dankoff.ca/training/claude-202/ (unlisted).

## Main habit: Diligence

You own what an automation sends, even when you weren't watching it run. In this course:
- Every automation ends in a **draft or a file**, never a sent message, until a person has looked.
- Every section has one slide where the review step is visible: read-only first (1), check the first runs by hand (2), least access (3), a gate between steps (4), the review itself (5), checking odd runs and retiring automations (6).
- Time saved is counted **after** review time, so diligence is part of the maths.

## Running scenario

**Lakeshore Supply Co.**, operations team. Sam, the ops lead (fictional), loses Monday mornings to routine work:

| Job | Today | What it becomes |
|---|---|---|
| Brightline late-shipment digest | 45 min every Monday, from vendor mail | Scheduled task, Monday 7:00, drafts a reply for review |
| Cedar Pallet invoices vs purchase orders | 2 h monthly, spreadsheet + PDFs | Multi-step workflow with a review gate |
| Harbor Fleet delivery exceptions | 20 min daily | Scheduled summary file in the shared folder |
| Northgate quarterly price review | 3 h quarterly, high stakes | Left as an assisted chat (not automated) |

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Welcome | What you'll be able to do; 6 section cards | Resume where you left off | — |
| Nine words to know | Automation, Scheduled task, Run, Trigger, Connector, Workflow, Review step, Draft, Run history | Cards: what it is + one-line Lakeshore example | — |

## 1 · Find work worth automating

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Your week, itemized | Sam's week as a list of 8 routine jobs with minutes each | Click a job to see how often and how long | — |
| Frequency × time × risk | Each job scored on three sliders; score = runs per month × minutes, with risk as a brake | Drag sliders; the job moves on a 2×2 (automate / assist / leave alone / not worth it) | — |
| Automate, assist or leave alone | The four Lakeshore jobs placed; Northgate stays a chat because a wrong price costs more than the time saved | Toggle each job between buckets and read why it belongs where it does | — |
| Start with a version that only reads | Same job, two versions: "reads mail, writes a summary" vs "reads mail, replies to vendor" | Toggle; the second lights up the risks the first avoids (Diligence) | — |
| Let Claude find candidates | Chat: Claude reviews a pasted week of calendar and task notes, returns a ranked table | Animated answer | "Here is my calendar and task list for the last two weeks. List every job I repeat at least monthly. For each: how often, minutes per run, what goes wrong if it's done badly, and whether it reads, writes or sends. Rank by minutes saved per month. Mark anything that sends to customers or vendors as high risk." |
| Write the job description | A one-page brief: trigger, inputs, steps, output, who reviews, what counts as done | Fill-in card with Brightline example filled; Copy button | "Turn this routine into an automation brief: when it runs, which files and mailboxes it reads, the steps, what it produces, who reviews it before it goes out, and what it should do if an input is missing. Ask me questions before you write it." |

## 2 · Scheduled tasks

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| What a scheduled task is | Diagram: a prompt or Skill + a time + where the result lands | Hover each part | — |
| Set one up | Drawn mock of the scheduled-task editor: name, instructions, frequency, time, folder | Stepper over the mock (4 steps) | — |
| A prompt that runs without you | Before/after: a chat prompt ("summarize this") vs a standalone one (dates as "last 7 days", where to save, what to do if nothing's found) | Toggle; the weak version's gaps are highlighted | "Every Monday at 7:00: read mail from brightline.example in the last 7 days. List every shipment that is late or has a changed date: PO number, original date, new date, reason given. Save it as 'Brightline late shipments – <date>' in Ops/Weekly. If there are no messages, save a file saying so. Don't reply to anyone." |
| Prompt or Skill inside it | Same task: a long prompt vs one line that calls the Brightline Skill from 101 | Toggle; shows the Skill keeps steps identical across runs | "Run the Brightline late-shipment Skill for last week and save the result to Ops/Weekly." |
| When it runs, and where results land | Timeline: scheduled time, computer asleep, catch-up run, result file, notification | Step-through of one Monday | — |
| Run now, pause, edit, history | Drawn run-history list: ran, skipped, needs attention | Click a run to see its output; first three runs flagged "check by hand" (Diligence) | — |

> Checked Dec 2026: "Scheduled" in the left sidebar; paid plans; admins control Cowork access. Tasks run in the cloud, even with the laptop asleep or the app closed. Only a task tied to a local folder needs the computer awake and the app open. Catch-up for missed runs isn't documented for these tasks, so the course doesn't promise it. Source: support.claude.com/en/articles/13854387

## 3 · Reach the right files and mail

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Which connector reaches what | Map: mail, calendar, shared drive folder, each linked to the Lakeshore job that needs it | Click a job; its connectors light up | — |
| Point it at exactly the right place | Before/after: "check my email" vs "mail from brightline.example, label Vendors, last 7 days" | Toggle; the vague version pulls in 140 messages, the precise one 9 | "Only use mail from brightline.example in the last 7 days, and only the folder Ops/Purchase Orders. If you need anything else, stop and tell me what and why." |
| Read, draft, send: give the least it needs | Three access levels for the same job and what each could do if a run goes wrong | Slider read → draft → send; "send" shows the Diligence warning | — |
| Worked example: the Monday digest | Scheduled task + mail + drive: reads vendor mail, checks the PO file, saves a digest, writes a draft reply | Step-through, 5 steps, each showing what was read and written | — |
| What it can't see | It uses your access: a folder you can't open, an expired connection, an attachment it can't read | Click each case to see how the run reports it | "If you can't open a file or mailbox you need, don't guess. List what you couldn't reach at the top of the result." |

> Checked Dec 2026: scheduled tasks use the same connectors as other Cowork tasks. A tool set to "Always ask", or one that needs org approval, pauses the run or is skipped. Gmail can send, so "draft, don't send" is an instruction in the Skill. Microsoft 365 sends only once an admin turns on write tools. Sources: support.claude.com/en/articles/13854387, /10166901, /12542951

## 4 · Multi-step workflows

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Break the job into steps | Cedar Pallet invoice check as a pipeline: gather → match → flag → draft → review → send | Click a step for its input and output | — |
| Each step leaves a file | Intermediate files (matched.csv, exceptions.md) so a person can see where a run went wrong | Toggle "files on / off"; off shows one opaque answer | — |
| Walk through one run | The monthly run end to end with 3 exceptions found (price, quantity, missing PO) | Step-through over a drawn workspace | "Step 1: list every Cedar Pallet invoice in Finance/Invoices this month with number, PO, quantity and price. Save as invoices.csv. Step 2: match each to its PO in Ops/Purchase Orders; save matched.csv. Step 3: list every line where price, quantity or PO differs, with both values. Save as exceptions.md. Stop there." |
| A gate between steps | Where the pipeline pauses for a person (before anything leaves Lakeshore) | Drag the gate along the pipeline; past "draft" turns red (Diligence) | — |
| Chain Skills | One scheduled task runs two Skills in order: match invoices, then draft the vendor note | Diagram; Copy | "Run the Cedar Pallet match Skill for this month. If it finds exceptions, run the vendor query Skill on exceptions.md and save the draft. Don't send it." |

## 5 · Review before anything goes out

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Same run, with and without review | Brightline digest with a wrong date: auto-sent (vendor confusion, follow-up mail) vs held as a draft (caught in 2 minutes) | Toggle review on/off | — |
| Draft, don't send | Three patterns: mail drafts, a "to review" folder, a summary that lists what's waiting | Click each; shows where Sam finds it Monday at 8:00 | — |
| Make it show its work | Before/after result: plain answer vs one with sources, a "flags" block and a confidence note per line | Toggle | "At the top, list anything you're unsure of, any input you couldn't read, and anything unusual compared with last week. For every number, name the email or file it came from." |
| The two-minute review | Checklist laid over a real result: numbers vs source, recipients, tone, anything new, anything missing | Click each check; it highlights the part of the result it applies to | — |
| Who owns it | Card: owner, backup, who reviews, when it's checked, how to turn it off | Fill-in card with the Brightline task | — |

## 6 · When it breaks, and what it saves

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Four ways a run goes wrong | Didn't run · couldn't reach an input · empty result · confident but wrong | Click each: how you'd notice, what to do | — |
| Read an odd run | A Harbor Fleet summary showing zero exceptions on a busy day | Step-through: check history, check inputs, ask Claude why, rerun | "This run reported zero delivery exceptions on a day we had 40 deliveries. Before changing anything, tell me which files you read, how many records you found in each, and what rule you used to count an exception." |
| Fix the instructions, not the output | Before/after: editing one result by hand vs adding the missing rule to the task | Toggle; the second fixes next Monday too | "Update the task instructions so this doesn't happen again. Show me the change as before and after, and don't run it until I approve." |
| Measure before you automate | Two weeks of logged minutes per job as a baseline | Small editable table | — |
| Time saved, honestly | Calculator: (old minutes − review minutes − fix minutes) × runs per month | Sliders for the Lakeshore jobs; Northgate shows why "leave alone" was right | — |
| Keep, fix or retire | Monthly look at each automation's run history and time saved | Sort the four Lakeshore automations into keep / fix / retire | "Here's the run history for my scheduled tasks this month. For each: how many runs, how many needed fixing, average review time, and whether it's worth keeping. Recommend keep, fix or retire, with one reason each." |

## 7 · Wrap-up

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Quick reference | One printable card: scoring a job, a standalone task prompt, least access, the gate, the two-minute review, the four failures, the time-saved formula | Print stylesheet | — |
| Glossary | Course words with one-line definitions | — | — |
| The next level | What 203 covers (link) | — | — |
| Done | Section ticks | — | — |

## New UI pieces (not in 101)

- Scheduled-task editor mock (name, instructions, frequency, time, folder).
- Run-history list with statuses and a clickable output pane.
- Score sliders feeding a 2×2 plot.
- Pipeline diagram with a draggable review gate.
- Access-level slider (read / draft / send).
- Drawn mail drafts list and shared-folder view.
- Time-saved calculator.
- Editable small table (baseline minutes).

## Open questions for Alex

1. Which surface teaches scheduled tasks: the desktop app's scheduled tasks, or also cloud scheduled tasks? Affects slides 2.2–2.5 and the plan/admin note.
2. Does 201 already cover connectors? If so, cut 3.1 and link back.
3. Mail connector: can it draft only, or send too? Decides how 3.3 and 5.2 are worded.
4. Running character is Sam Okafor (ops lead); Dana Ruiz is already 104's CS lead.
5. What is 203, so 7.3 can point to it?
