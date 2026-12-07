# Claude 201 · Build for your team — course plan

- **Promise:** After this course you can set up a shared Project, a Skill, an Artifact tool and a Cowork job your team uses without you in the room, and decide what stays with people.
- **URL:** alex.dankoff.ca/training/claude-201/ (unlisted) · course-id `claude-201`
- **Audience:** team leads and power users who build things others run.
- **Length:** ~75 min self-paced; 6 sections + Start and Wrap-up, 42 slides.
- **Prerequisite:** Claude 101 (prompt anatomy, Projects, Skills, Artifacts). Slides link back to 101 slides instead of reteaching (`claude-101/#projects/holds`, `#skills/anatomy`, `#artifacts/share`).

## Main habit: Delegate

Deciding, before you build, which parts of the team's work Claude does, which it drafts for a person to approve, and which stay with people. Where it shows up:

- Section 1 is the decision itself: three lanes, the questions that put a task in a lane, the container each lane needs.
- Every build section opens with one line of its lane ("Claude drafts, the buyer approves") shown as a lane chip on the drawn mock.
- Project instructions, the Skill and the Cowork job each contain an explicit hand-back step ("stop and ask a person before…").
- Section 6: an owner for every piece, and a review date when the lane is re-decided.

## Example scenario (runs through every section)

Lakeshore Supply Co.'s **operations team** (8 people: ops lead, 3 buyers, 2 dispatchers, AP clerk, analyst). The ops lead builds the "Vendor desk":

| Piece | What it is | Lane |
|---|---|---|
| Shared Project "Vendor desk" | Contracts, rate cards and the vendor policy for Brightline, Northgate, Cedar Pallet, Harbor Fleet | Claude answers, cites the clause |
| Skill "Late-delivery credit claim" | Reads a delivery log and contract, works out the credit, drafts the claim email | Claude drafts, buyer approves and sends |
| Artifact "Freight cost calculator" + "Renewal tracker" | Small tools the whole team opens from a link | Claude built it, people use it |
| Cowork job "Harbor Fleet month-end" | Folder of 40 invoices → reconciliation sheet + exceptions memo | Claude does the legwork, AP clerk signs off |
| Kept with people | Negotiating renewals, disputing with a vendor, anything touching pay or performance | People only |

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Welcome | The Vendor desk as a finished picture: Project, Skill, two tools, a Cowork job, owner names | 6 section cards, resume where you left off | — |
| Nine words for building | Shared Project, Permission, Skill owner, Test case, Artifact tool, Cowork, Plugin, Hand-back, Version | Cards: what it is + a Lakeshore example | — |

## 1 · Decide what the team hands over

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| A week of team work | 12 task cards from the ops team (answer "what does the Brightline contract say about…", month-end invoice match, renewal negotiation, freight quote, new-hire vendor briefing…) | Hover a card: who does it, how often, how long | Inventory prompt |
| Three lanes | Lanes: Claude does · Claude drafts, a person decides · People only. The 12 cards placed, each with a one-line reason | Click a card to see why it sits there; toggle "high stakes" and watch two cards move lanes | — |
| What puts a task in a lane | Four questions: What if it's wrong? Does it need judgment or a relationship? Is the data sensitive? Can someone check the result quickly? | Step through one task (freight quote) answering each question; lane chip updates | — |
| Pick the container | Map: answers from shared files → Project · same method every time → Skill · something people use → Artifact tool · many steps on files → Cowork | Click a container: the Vendor desk piece it becomes | — |
| Starting points by role | Six tabs: Operations, Finance, Sales, People/HR, Marketing, Managers. Each tab: one Project, one Skill, one tool, one Cowork job, and what stays with people | Tabs; each item has a starter prompt | One starter prompt per item (24) |
| What managers keep | Manager tab expanded: Claude preps the 1:1 agenda and the team status roll-up; people own feedback, ratings, hiring calls | Toggle "prep" vs "decide" on 5 manager tasks | Status roll-up prompt |

Inventory prompt: "Here's a list of my team's recurring tasks with who does them and how often. For each, suggest a lane: Claude does it, Claude drafts and a person decides, or people only. Give one reason per task and flag any that involve personal, pay or customer-confidential data."

Role starter content (shown in tabs; all Lakeshore-flavoured):

| Role | Project | Skill | Artifact tool | Cowork job | Stays with people |
|---|---|---|---|---|---|
| Operations | Vendor desk | Late-delivery credit claim | Freight cost calculator | Weekly dock-schedule clean-up from carrier emails saved to a folder | Vendor negotiation |
| Finance | Month-end close notes | Variance commentary from the trial balance export | Payment-terms calculator | Harbor Fleet invoice reconciliation | Approving payments, journal sign-off |
| Sales | Account briefs (Brightline, Northgate) | Quote follow-up email from call notes | Discount impact calculator | Build a QBR deck outline from a folder of account files | Pricing exceptions, the customer call |
| People/HR | Policy handbook Q&A | Job-posting draft from an intake form | Onboarding checklist tracker | Turn 30 policy PDFs into one FAQ document | Hiring decisions, anything about one employee |
| Marketing | Brand and product facts | Product sheet from spec + brand guide | Campaign calendar tracker | Resize and rename a folder of product images, draft alt text | Final copy approval, claims about competitors |
| Managers | Team operating notes | Weekly status roll-up | Team capacity tracker | Collate a quarter of status reports into a review pack | Feedback, ratings, people decisions |

## 2 · A shared team Project

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| From my Project to our Project | 101's personal Project beside the team Vendor desk: what changes (instructions for strangers, shared files, an owner, permissions) | Toggle Personal / Team on one drawn Project; the panels relabel | — |
| Instructions written for a team | Before: "Keep it short, you know the vendors." After: who uses it, what it's for, sources to trust, answer format, cite the clause, hand-back rule ("contract changes or disputes → say so and name the ops lead") | Before/after toggle; colour-coded parts reuse 101's anatomy colours | Team instructions template |
| What goes in the files, what stays out | Two columns. In: signed contracts, rate cards, vendor policy, a FAQ of past answers. Out: drafts, personal notes, pay or HR files, anything not everyone on the team may see | Drag-free: click a file to see why it's in or out | — |
| Who can use it, who can change it | Drawn share dialog: team members, "Can view" vs "Can edit"; one named owner | Click each permission to see what that person can do | — |
| Test it with a teammate's first questions | Five real questions a new buyer would ask; Claude's answers with the clause cited; one answer that should hand back ("Can we skip the Q3 price increase?") | Step through the five; the hand-back one is highlighted | Test-questions prompt |
| Keep it current | Monthly owner routine: replace expired contracts, add new FAQ answers, re-run the five test questions; a "Changes" note file inside the Project | Timeline of one month | — |

Team instructions template: "This Project is for Lakeshore's operations team answering vendor questions. Use only the contracts, rate cards and vendor policy in this Project. Answer in 5 lines or fewer, quote the clause and file name. If the files don't answer it, say so. If a question is about changing a contract, a dispute or a payment, don't answer it: say it needs the ops lead."

Test-questions prompt: "Act as a new buyer on this team. Ask me the 5 questions you'd most likely ask in your first week, then answer each from this Project's files with the clause cited. Mark any you couldn't answer from the files."

> Checked Dec 2026: the permissions are "Can view" and "Can edit". Project sharing is Team and Enterprise only (not Pro). Owners can turn sharing off; Enterprise can also share with groups. Slide note: "Share as Can view or Can edit. Your admin can turn sharing off." Source: support.claude.com/en/articles/9519189

## 3 · A Skill others will run

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Your Skill, someone else's hands | The ops lead's Skill run by a dispatcher who never saw the original chat; what they don't know (which delivery log, what counts as late) | Toggle "Built by me" / "Run by a teammate": gaps light up on the Skill card | — |
| Write it for the person who isn't you | Annotated "Late-delivery credit claim" Skill: when to use, inputs it asks for, steps, the credit table, output, checks, hand-back ("don't send; give the draft to the buyer") | Click a section for why it's there; link to 101 Skill anatomy | Ask-Claude-to-write-it prompt |
| Three test cases before anyone else runs it | Normal (Brightline, 3 late loads) · messy (log with missing dates) · edge (late due to Lakeshore's own dock closure: no credit) | Tab through the three; expected vs actual output side by side | Test-case prompt |
| Fix what the test found | The edge case failed: Claude credited the dock-closure delay. One added rule in the Skill, re-run, now it passes | Before/after of the Skill text and the result | — |
| Share it with the team | Drawn Settings: upload the Skill; admin can make it available to the team; teammates turn it on | Step-through (3 steps) | — |
| When it goes wrong in someone else's hands | Three real failure notes from teammates and what the owner changes: unclear input, a new vendor not in the table, wrong tone | Click each: the fix and the version note it creates | — |

Ask-Claude-to-write-it prompt: "Turn this chat into a Skill a teammate can run without me. Include: when to use it, the inputs to ask for if missing, the steps, the credit table, the output format, the checks, and a final rule that it hands the draft to a person and never sends anything."

Test-case prompt: "Here are three test cases for the 'Late-delivery credit claim' Skill with the result I expect for each. Run the Skill on each one and show expected vs actual in a table. Flag every mismatch and suggest the smallest change to the Skill that fixes it."

> Checked Dec 2026: Skills are on all plans and need code execution on. Upload in Customize → Skills; share with colleagues (view-only) or "Publish to org" if policy allows. On Team and Enterprise, Owners turn Skills on in Organization settings → Plugins & skills and can provision a Skill to everyone. Slide note: "Your admin may need to turn Skills on. Share it from Customize → Skills → Share." Sources: support.claude.com/en/articles/12512180, /13119606

## 4 · Shared Artifact tools

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| A tool, not an answer | Freight cost calculator: pick carrier, weight, zone → cost and cheapest option. Renewal tracker: vendor, renewal date, owner, status | Use the drawn calculator live (in-browser JS, fixed sample rates) | — |
| Build it so others can use it | The build prompt with the parts that matter for teammates: labels in plain words, sample data only, a "How to use" line, the rate table's date shown on screen | Prompt with highlighted parts; resulting tool appears | Calculator build prompt |
| How teammates use it | Three paths: open the shared link and use it · make their own copy and change it · ask the owner for a change | Click each path: what they see, what stays with the owner | — |
| Where the data lives | Rates typed into the tool vs pasted each time vs pulled from a file; what that means when rates change | Toggle the three; "last updated" changes accordingly | — |
| Tools that call Claude | Renewal tracker with a "Draft reminder email" button that asks Claude; each person's use counts against their own plan | Click the button on the drawn tool | Tracker build prompt |
| Change it without breaking it | Owner changes the rate table; a new version; teammates re-open the link to get it; a "version and date" footer on the tool | Before/after with version footer | Change prompt |

Calculator build prompt: "Build a freight cost calculator for Lakeshore's dispatch team. Inputs: carrier (Harbor Fleet, Northgate), weight in kg, delivery zone 1–4. Use the rate table below. Show the cost per carrier and highlight the cheapest. Plain labels, one 'How to use' line at the top, and show 'Rates as of [date]' on screen. (rate table pasted here)"

Tracker build prompt: "Build a vendor renewal tracker: vendor, contract end date, owner, status (not started / reviewing / renewed). Sort by end date and colour anything within 60 days. Add a button on each row that asks Claude to draft a short reminder email to the owner."

Change prompt: "Replace the rate table with the one below, keep everything else the same, and change the footer to 'v3 · rates as of [date]'."

> Checked Dec 2026: on Team and Enterprise, Artifacts stay inside the organization unless an Owner allows outside sharing. There is no "Remix" or "Customize" button; invited people can duplicate an Artifact. AI-powered Artifacts use each viewer's own limits. Storage can be personal or shared (paid plans). Slide note: "Viewers use their own Claude limits. Check whether it uses shared storage before typing anything sensitive." Sources: support.claude.com/en/articles/9547008, /9487310, /16994751

## 5 · Cowork for multi-step work on files

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Chat vs Cowork | Chat: you paste, it answers. Cowork in the desktop app: you give it a folder and a goal, it plans and works through the files, you watch and step in | Toggle between the two drawn screens with the same month-end job | — |
| Give it a folder and a goal | Drawn desktop app: Cowork, choose the "Harbor Fleet / November" folder, type the task with done-when and limits | Step-through (choose folder → task → plan appears) | Month-end Cowork prompt |
| Watch the plan, steer it | Claude's plan (read 40 invoices, match to POs, build the sheet, list exceptions, draft memo); you add "skip credit notes, list them separately" | Step through the plan; your steer changes step 3 | — |
| It asks before it acts | Checkpoints: before overwriting a file, before deleting, at the hand-back. Mock approval prompt | Click Allow / Not now on the drawn prompt | — |
| Check the output | Reconciliation sheet + exceptions memo; the AP clerk spot-checks 3 invoices against the sheet, then signs off | Click a row → source invoice opens beside it | Spot-check prompt |
| Plugins: a starting kit per role | Role plugins bundle Skills and connectors for a job (finance, sales, marketing…); link back to section 1's role tabs | Cards per role | — |

Month-end Cowork prompt: "In this folder are November's Harbor Fleet invoices and our PO export. Match each invoice to its PO, build a spreadsheet (invoice, PO, amount, difference, status), and write a one-page exceptions memo. Don't change or delete the original files. Stop and show me the exceptions before writing the memo."

Spot-check prompt: "Pick 3 rows from the sheet at random, including one exception, and show me the source invoice line and PO line for each so I can check them."

> Checked Dec 2026: Cowork is out of preview. Paid plans, Claude Desktop on Mac and Windows (Linux beta). On by default for Team and Enterprise; Owners can turn it off. Claude works only in folders you connect and asks before permanently deleting files. Slide note: "On by default for Team and Enterprise; your admin can turn it off." Sources: support.claude.com/en/articles/13345190, /13455879

## 6 · Own it and roll it out

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| One owner per piece | Owner map for the Vendor desk: Project (ops lead), Skill (senior buyer), tools (analyst), Cowork job (AP clerk); each with a backup and a review date | Click a piece: owner, backup, what they check monthly | — |
| Versions people can trust | Version line on each piece ("v3 · 2026-11 · added Cedar Pallet rates"); a Changes file in the Project; old Skill version kept until the new one passes its tests | Timeline: v1 → v2 → v3 with what changed and which test ran | Changelog prompt |
| Pilot with three people | Two-week pilot: 2 buyers + 1 dispatcher; what they try, where they log problems, what "ready for the team" means | Step through week 1 / week 2 | — |
| The launch message | Short team message: what's new, when to use it, when not to (the people-only lane), who owns it, where to report problems | Edit-free preview with Copy | Launch message prompt |
| Feedback and re-deciding the lanes | Monthly 15-min review: what broke, what people stopped using, which tasks move lane (e.g. freight quotes move from "drafts" to "does" after 3 clean months) | Toggle month 1 / month 3: the lane board changes | Review prompt |
| Retire what nobody uses | Signals (no runs in 60 days, copies drifting from the original); archive and tell the team | Click a stale tool: archive steps | — |

Changelog prompt: "Compare the old and new versions of these Project instructions and write a 3-line changelog entry: version, date, what changed and why. Plain words."

Launch message prompt: "Draft a short message to Lakeshore's ops team announcing the Vendor desk: what each piece does, one example of when to use it, what it must not be used for (negotiations, disputes, payments), who owns each piece, and where to report problems. Under 150 words."

Review prompt: "Here are this month's problem notes and usage counts for our Project, Skill and tools. Summarise what broke, what nobody used, and suggest any task that could move lane, with the evidence for each."

## Wrap-up

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Quick reference | Card: the three lanes and four questions · team Project checklist · Skill test-case trio · tool build rules · Cowork prompt shape (folder, goal, limits, stop-points) · owner/version/review | Print or save as PDF | — |
| Glossary | The nine Start words plus Lane, Pilot, Changelog | Search-free list | — |
| The next level | Build → schedule it (scheduled tasks) → connect it (connectors to shared drives, CRM) → measure it; links to the next courses | Three-step path | — |
| Done | Completion screen with section ticks | — | — |

## New UI pieces (not in 101)

- **Lane board:** three columns of task cards, cards animate between lanes on a toggle (sections 1, 6).
- **Role tabs:** six-tab panel with a 5-row starter kit per role and per-item Copy.
- **Share dialog mock:** members list with use/edit permission chips (Projects; reused for Artifacts).
- **Expected-vs-actual test table:** three test-case tabs with a mismatch highlight.
- **Live mini tools:** working freight calculator and renewal tracker in plain in-browser JS.
- **Cowork window mock:** folder picker, plan list with step states, approval prompt, file output pane.
- **Version timeline and owner map:** reusable for 202/203.

## Open questions for Alex

1. Which plan should the course assume (Team or Enterprise)? Sharing for Projects, Skills and Artifacts differs; I've used "your admin may need to…" notes.
2. Cowork is out of preview (checked Dec 2026): keep the full section, or cut to 3 slides and merge into section 4?
3. Role plugins (finance, sales, marketing…): mention them, or keep to features every plan has?
4. Should 201 reuse 101's "Vendor renewal check" Skill, or keep the new "Late-delivery credit claim" so the examples don't repeat?
5. Is 42 slides (~75 min) right, or trim section 1's role tabs to 4 roles?
