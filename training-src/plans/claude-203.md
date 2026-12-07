# Claude 203 · Governance and safe use

- **Promise:** After this course you can set the rules, settings and habits that let your team use Claude on real work without leaking data or shipping unchecked output.
- **Audience:** managers, team leads, IT.
- **Length:** ~60 minutes self-paced; 90 minutes led.
- **Prerequisite:** Claude 101 (prompt anatomy, Projects, Skills, Artifacts, the four checks).
- **URL:** alex.dankoff.ca/training/claude-203/ (unlisted).

## Main habit: all four, as things a manager sets up

| Habit | What the manager sets up | Where it shows |
|---|---|---|
| Delegate | A list of what may go to Claude, by data class and task | Sections 1, 5 |
| Describe | Shared team Projects whose instructions carry the rules, so nobody retypes them | Sections 3, 5 |
| Discern | Review levels by risk: who checks what before it leaves the team | Section 4 |
| Diligence | Disclosure, a named owner for every output, and a plan for when something gets out | Sections 4, 6 |

Each section ends its last slide with a one-line "habit card" (icon + the habit + the Lakeshore setup it produced). The wrap-up quick reference gathers the four cards.

## Example scenario

Lakeshore Supply Co. is moving 40 staff in purchasing, customer service and finance onto a company Claude plan. **Maya Ortiz** (operations manager) owns the rollout; **Sam Lee** (IT) runs the admin console.

- Today some staff use personal Claude accounts on work files.
- Work running through the course: the Brightline price list, a Northgate service complaint, Cedar Pallet invoices, the Harbor Fleet delivery contract, staff records in finance.
- Section 6 incident: a customer-service rep shares an Artifact link with Northgate; the table inside still holds Brightline's contract prices.

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Welcome | Six section cards; Lakeshore rollout in one line | Resume where you left off | — |
| Nine words you'll hear | Organization, Admin, Personal account, Work account, Confidential, Personal information, Connector, Retention, Disclosure | Cards: meaning + Lakeshore example | — |

## 1 · Which data can go where

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Personal account vs work account | Two drawn app windows side by side: same chat, different owner and rules | Toggle personal/work; panel shows who owns the chat, who can see it, which terms apply (VERIFY wording per plan) | — |
| Four classes of data | Public · Internal · Confidential · Personal information, each with Lakeshore examples (catalogue page, staff memo, Brightline prices, staff salaries) | Click a class → where it may go: personal account / work account / work account with approval / never | — |
| Where each Lakeshore file may go | Eight Lakeshore items laid on the four classes | Click an item → it slides into its class with the reason (worked example, unscored) | — |
| Strip it before you paste | Northgate complaint email before/after: names, phone, account number replaced with placeholders | Before/after toggle | "Before I use this text, list every name, contact detail, account number and price in it, then give me a copy with each one replaced by a placeholder like [CUSTOMER 1]. Change nothing else." |
| Files and connectors bring data in too | Diagram: typed text, attached files, connected Drive/email all land in the same chat | Click each path → what it exposes and who controls it (you / admin) | — |
| Habit card: Delegate | Lakeshore's one-line rule: "Confidential only in the work account; personal information only with Maya's OK" | — | — |

## 2 · How company plans handle your data

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Consumer vs Team vs Enterprise | Three columns: who owns the account, training on your chats, admin controls, SSO, audit logs | Toggle a plan → its column lights; every cell marked "check your agreement" | — |
| Training on your chats | Consumer plans: a setting the user controls. Team and Enterprise: commercial terms, not used for training by default | Toggle personal/work → the setting and who controls it | — |
| Retention and deletion | Timeline of a chat: created → deleted by user → removed from systems | Step-through | — |
| Who inside Lakeshore can see what | Private chats, shared Projects, shared Artifacts, admin access | Click each → who can see it | — |
| Questions to ask before you sign | Checklist for IT/procurement: training, retention, data location, sub-processors, audit logs, SSO, incident notice | Copyable checklist | "I'm reviewing [vendor]'s AI plan for a 40-person team handling customer prices and staff records. From the attached terms and privacy documents, answer: is our data used for training, how long is it kept, where is it stored, who are the sub-processors, and what notice do we get after a breach. Quote the section for each answer and say plainly where the documents don't settle it." |
| Habit card: Diligence | "Read the terms once, write down the answers, link them in the policy" | — | — |

> VERIFY: Team/Enterprise are not used for model training by default under commercial terms; current consumer training setting and retention periods (opt-in/out wording, 30-day vs longer retention); whether feedback (thumbs up/down) is kept separately.
> VERIFY: which of SSO, SCIM, audit logs, custom retention and data-residency choices are Enterprise-only vs also on Team.
> VERIFY: whether admins (Owners) can view members' chats or export them, and on which plan.

## 3 · Admin settings that matter

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Tour the admin console | Drawn org-settings screen with numbered hotspots: Members, Roles, Connectors, Sharing, Data and privacy, Billing | Click a number → highlight + what it controls | — |
| Members and roles | Owner / Admin / Member; who can invite, remove, change settings | Click a role → its powers | — |
| Connectors: on, off, or per team | Drive, email, calendar, custom connectors; org-wide switch vs user turns it on | Toggle a connector → which Lakeshore data becomes reachable | — |
| Sharing and Artifacts | Who can share Projects, who can share Artifact links, whether links can leave the organization | Toggles; preview shows who a link from a rep could reach | — |
| Lakeshore's settings, two ways | "Start small" vs "Regulated team" presets side by side | Toggle preset → every setting flips with a one-line reason | — |
| Habit card: Describe | Sam creates team Projects (Purchasing, Customer service, Finance) with the rules in the instructions | — | "Write Project instructions for Lakeshore's customer-service team. Rules: never include another customer's prices or contact details in a reply; mark every customer-facing draft 'DRAFT – needs review'; ask before using any file not in this Project. Keep it under 150 words." |

> VERIFY: exact names of roles (Owner / Admin / Member; Primary Owner) and where each setting sits in the current admin console.
> VERIFY: whether admins can restrict Artifact link sharing or publishing to inside the organization, and on which plan.
> VERIFY: org-level connector controls (allow-list, disable per connector, custom connectors) on Team vs Enterprise.

## 4 · Review by risk, and saying AI helped

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Three risk levels for the team | Low / Medium / High with Lakeshore examples (internal note, vendor summary for Maya, customer price quote) | Stakes slider (reuses 101's four checks) → required checks + who signs off | — |
| Who checks what | Grid: output type × risk level → reviewer (self, peer, manager, finance) | Click a cell → reviewer and what they look at | — |
| Build the check into the work | A Skill whose last step lists figures and sources for the reviewer | Before/after: Skill without and with the review step | "Add a final step to this Skill: list every figure, date and name in the output with the file it came from, and flag anything you inferred. Put it under a heading 'For the reviewer'." |
| When to say AI helped | Audience toggle: internal note / customer email / contract / public post | Toggle → disclose or not, and the line to use | — |
| Disclosure line, worked | Northgate reply before/after with a plain disclosure line and a named owner | Before/after | — |
| Habit card: Discern | "High-risk output gets a second person; the sender owns it" | — | — |

## 5 · Write a one-page team AI policy

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| What fits on one page | Annotated one-pager: purpose, accounts, data classes, approved uses, review levels, disclosure, incidents, owner + review date | Hover each block → why it's there | — |
| Draft it with Claude | Stepper: gather inputs → draft → challenge → cut to one page | Step-through with a drawn chat | "Draft a one-page AI use policy for Lakeshore's [team]. Inputs: our data classes [paste], review levels [paste], disclosure rule [paste], incident contact [name]. Sections: purpose, which account, what data may go in, approved uses, review before sending, disclosure, if something goes wrong, owner and review date. Plain English, under 400 words. Then list three situations the policy doesn't answer." |
| Challenge the draft | Three edge cases Claude raised (a temp worker's personal account, a vendor asking for an Artifact link, a connector to a shared inbox) and the line added for each | Click a case → policy line it adds | "Act as a sceptical team member. Find five real situations where this policy is unclear or would stop normal work, and suggest one sentence to fix each." |
| Put the policy where the work is | Policy pasted into each team Project's instructions, so Claude reminds people in the chat | Before/after: rep asks to paste Brightline prices → Claude points to the policy | — |
| Roll it out and keep it current | Launch email, 15-minute walkthrough, review every quarter or after any incident | Timeline | — |
| Habit card: Delegate | "Approved uses are written down, so people don't have to guess" | — | — |

## 6 · When a mistake gets out

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| What happened at Lakeshore | The Northgate link holding Brightline prices | Step-through: shared → noticed → reported | — |
| The first hour | Stop the spread (unshare link, delete or restrict), tell Maya and IT, record what, when, who saw it | Checklist that ticks as you step | — |
| Who to tell, and when | Inside: manager, IT, privacy/legal. Outside: affected customer or vendor, per contract and law | Click each → when and why; "your legal team decides external notice" | — |
| Write the notice | Draft to Brightline: facts, what was done, what changes; no blame, no guessing | Before/after (defensive vs plain) | "Draft a short, factual note to [vendor] about [what was exposed, to whom, when]. Say what we did to stop it and what we're changing. No speculation, no blame. Flag every statement I need to confirm before sending." |
| Fix the system, not the person | Blameless review: what made it easy (link sharing open outside the org, no review step) → setting changed, policy line added | Before/after of settings and policy | "From these notes on the incident, write a blameless review: timeline, what made the mistake easy, and up to three changes to settings or process. No names." |
| Habit card: Diligence | "Every team knows the first-hour steps before they need them" | — | — |

> VERIFY: whether unsharing an Artifact link revokes access immediately and whether the recipient could have copied it; whether admins see a log of shared links.

## Wrap-up

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Quick reference | Printable card: four data classes, three risk levels, disclosure rule, first-hour steps, four habit cards | Print stylesheet | — |
| Glossary | Course terms + links back to 101 slides | Search box | — |
| The next level | Policy → settings → audit: monthly look at connectors and shared links; ask Claude to check a draft against the policy | Three level cards | "Here is our team AI policy and a draft I'm about to send. List anything in the draft that breaks the policy, quoting the policy line." |
| Done | Section ticks | — | — |

## New UI pieces (beyond 101)

- **AccountSwitch:** two app windows toggled personal/work, with an ownership side panel.
- **DataClassBoard:** four columns; items animate into a column on click with a reason.
- **PlanCompare:** three-column table with a plan toggle and per-cell VERIFY/"check your agreement" tags.
- **AdminConsole:** drawn org-settings window with hotspots and working toggles; presets flip all toggles.
- **ReviewGrid:** output type × risk matrix with clickable cells.
- **PolicyPage:** annotated one-page document with hover notes; doubles as the printable template.
- **IncidentStepper:** timeline with a checklist that ticks per step.
- **HabitCard:** small end-of-section card collected on the quick reference.

## Open questions for Alex

1. Plan facts (training default, retention, roles, artifact-sharing controls, admin access to chats): check each VERIFY yourself, or should a session research current Anthropic docs and cite them?
2. Disclosure: recommend a default rule (always disclose to customers) or show options and let each team choose?
3. Ship a downloadable policy template (Markdown/Word) alongside the slide, or slide only?
4. Incident section: include a "your legal team decides" note only, or add a slide on privacy-law notice timelines (jurisdiction-specific)?
5. Enterprise-only features (SSO, SCIM, audit logs): give them a slide for IT, or one line on the plan comparison?
