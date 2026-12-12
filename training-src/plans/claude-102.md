# 102 · Claude with your data

- **Promise:** After this course you can connect Claude to your email, calendar and files, ask questions across them and the web, run a cited Research report, and judge whether the answer is safe to use.
- **Audience:** office staff who finished 101 and use Claude most days.
- **Length:** ~60 min self-paced, 5 sections + Start and Wrap-up.
- **Prerequisite:** [Claude 101](../claude-101/) (prompt anatomy, checking your work, Projects, Skills, Artifacts).
- **URL:** alex.dankoff.ca/training/claude-102/ (unlisted).

## Main habit: Discern

Judging what came back: which source it used, how old it is, what it missed, and whether the citation says what Claude says it does.

| Where | How it shows up |
|---|---|
| 1 Connectors | "What Claude could see" panel beside every answer: which tools were searched, which weren't |
| 2 Ask across tools | Meeting brief with a stale item (a superseded price) to catch |
| 3 Web search | Two sources for one fact: vendor page vs a 2023 forum post |
| 4 Research | Report with one citation that doesn't support its sentence |
| 5 Check the sources | The habit made explicit: four questions, applied to every earlier example |

## Example scenario

Priya Shah, account manager at **Lakeshore Supply Co.**, has a renewal meeting with **Brightline** tomorrow and a pallet shortage from **Cedar Pallet** this week. Her mailbox, calendar and the shared Sales drive hold the facts; the web holds Cedar Pallet's public notices and market prices. Each section adds one source: her tools (1–2), the web (3), a full Research report on alternative pallet suppliers (4), then checking it all (5). **Northgate** and **Harbor Fleet** appear as other accounts in her inbox and drive.

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Welcome | 5 section cards, Priya's week as the thread | Resume where you left off | — |
| Nine words | Connector, Permission, Source, Citation, Web search, Enterprise search, Research, Stale, Gap | Cards: what it is + one-line Lakeshore example | — |

## 1 · Connectors: what Claude can see

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Your tools, one chat | Drawn app with email, calendar, drive icons linking into the chat | Click each tool → what Claude can read from it (messages, events, files) | — |
| Turn one on | Settings → Connectors mock, then the + menu toggle per chat | Stepper: connect once → switch on per chat. Note: "your admin may need to approve this connector" | — |
| Same keys as you | Diagram: Priya's access vs Claude's access, identical. A file she can't open is greyed for Claude too | Toggle "Priya has access" on a folder → Claude's view changes | — |
| Ask your inbox | Chat: Claude finds the Cedar Pallet delay emails and lists dates | Answer animates; side panel "Searched: Mail · Not searched: Drive, Calendar" | "Find every email from Cedar Pallet in the last two weeks about delivery dates. List date, sender, what they promised, and link each email." |
| What it can't see | Four cards: tools not connected, files you can't open, attachments it couldn't read, anything after the last sync | Flip cards; each shows the wrong answer you'd get if you forgot it | "Before you answer, tell me which tools and folders you searched and which you couldn't." |
| Read, draft, don't send | Claude drafts a reply; Send stays with you | Toggle draft vs sent. Checked Dec 2026: "Gmail and Calendar can create drafts and events (Claude asks first). Microsoft 365 needs your admin to turn on write tools." Gmail can also send, so "don't send" is an instruction in the prompt, not a connector limit. Sources: support.claude.com/en/articles/10166901, /12542951 | "Draft a reply to Cedar Pallet's latest email asking for a firm delivery date. Don't send it." |

## 2 · Ask across your tools

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| One question, many tools | Diagram: one prompt fans out to mail, calendar, drive, chat tool; answer comes back with a source chip per line | Animated fan-out. Note: "enterprise search is set up by your admin on Team and Enterprise plans" Checked Dec 2026: enterprise search shows in the sidebar as "Ask Your Org". Team and Enterprise only; an Owner does a one-time setup with at least one documents and one chat connector. Results follow each source's permissions. Not in the mobile apps. Source: support.claude.com/en/articles/12489464 | — |
| Prep me for tomorrow | Calendar mock (3 meetings) → one brief per meeting: who, last thread, open items, files | Step through the three briefs | "Prep me for tomorrow's meetings. For each: who's attending, the last email thread with them, open items, and the files I should have open. Link every source." |
| Catch the stale line | Brightline brief quotes last spring's price list; a newer one sits in the drive | Click the line you'd question → reveal the newer file and its date | "For each fact in this brief, show the date of the source. Flag anything older than 90 days." |
| Where's the gap? | Brief says "no open issues with Brightline"; Priya's Teams-style chat wasn't connected | Toggle the chat tool on → an open complaint appears | "What sources didn't you check that could change this answer?" |
| Prompts that work across tools | Before/after: "What's up with Northgate?" vs a prompt naming tools, dates and output | Toggle weak/strong (101 anatomy, linked) | "Search my email, calendar and the Sales drive for Northgate since 1 October. Give me a timeline table: date, source, what happened. Mark anything you're unsure of." |

## 3 · Web search

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| When Claude goes to the web | Two chats: one answers from training (out of date), one searches and cites | Toggle web search off/on; answer and date change. Note: "your admin may need to allow web search" | — |
| Ask so it searches | Weak vs strong: name the time frame, the kind of source, ask for links | Toggle | "Search the web for Cedar Pallet's public notices about supply delays since September. Use the company's own site and news outlets, not forums. Link each source and give its date." |
| Two sources, one fact | Vendor press release vs a 2023 forum post, both "cited" | Pick which you'd trust → explanation of who wrote it, when, why | — |
| Web + your data | Claude combines Cedar Pallet's public notice with Priya's emails; chips show which line came from where | Hover a line → its source lights up (web vs inbox) | "Compare what Cedar Pallet says publicly about the delay with what they've told us by email. Table: claim, public source, our email, match or not." |

## 4 · Research mode

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Chat or Research? | Scale: quick fact → normal chat with web search; many-source question → Research | Six Lakeshore questions; tap each to see where it lands and why | — |
| Start a Research run | + menu → Research, the prompt, progress as it reads | Stepper over the drawn mock. Note on plans that include it. Checked Dec 2026: + menu → Research, paid plans only (web search must be on). Most runs take 5–15 minutes, some up to about 45. No source says Claude shows a plan to approve, so the stepper skips that step. Sources: support.claude.com/en/articles/11088861; claude.com/blog/integrations | "Research alternative pallet suppliers within 300 km of Toronto that can deliver 2,000 pallets a month. Compare price range, lead time, certifications and recent reliability news. Cite every claim and say where sources disagree." |
| How long, and what to do meanwhile | Clock: minutes, not seconds; keep working in another chat | Animated timeline of searches and reads | — |
| Read the report | Finished report: summary, comparison table, numbered citations, "where sources disagree" | Click a citation → source card opens beside it | — |
| One citation doesn't hold | Report sentence "Supplier X ships in 5 days" cites a page that says "5–10 business days" | Click the citation → mismatch highlighted | "Check each citation in this report. For any claim the source doesn't fully support, quote what the source actually says." |
| Turn it into something | Report → one-page Artifact comparison for the buyer (links to 101 §5) | Before/after | "Turn this report into a one-page comparison for our purchasing lead. Keep the citations." |

## 5 · Check the sources

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Four questions for any source | Who wrote it · When · Does it say that · What's missing | Cards; each opens the example from earlier in the course that it would have caught | — |
| Read a citation | Anatomy of a citation chip: title, site, date, the quoted passage | Annotated hotspots | — |
| Stale, partial, made up | Three failures side by side: old price list, half a policy, a link that doesn't exist | Tabs; each shows how to spot it and the fix prompt | "Which of these sources is the newest? Are any of these links ones you didn't actually open?" |
| How much to check | Stakes slider (reuses 101 Checks): internal note → customer email → contract or price | Slider changes which of the four questions apply | — |
| Ask Claude to show its work | Copyable library of checking prompts, filter by source type (email, drive, web, Research) | Filter + copy | "List every source you used with its date, and mark which claims rest on a single source." |

## 6 · Wrap-up

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Quick reference | Card: turning sources on, when to use which (connector / web / Research), the four questions, five best prompts | Print stylesheet | — |
| Glossary | The nine words plus Sync, Scope | Search box | — |
| The next level | Save the meeting-prep prompt as a Skill; schedule it every morning (link to the automation course) | Three steps with a prompt each | "Turn my meeting-prep prompt into a Skill that runs each morning and posts the brief to me." |
| Done | Completion with section ticks | — | — |

## New UI pieces (not in 101)

- **Source chip**: inline tag on an answer line showing tool icon (mail, calendar, drive, chat, web) + date; hover highlights the line.
- **"What Claude could see" panel**: searched / not searched list beside an answer, toggleable sources.
- **Settings → Connectors mock** and a per-chat connector toggle in the + menu (extends `AppWindow` `PLUS_ITEMS`).
- **Fan-out diagram**: one prompt animating out to several tools and back.
- **Research run mock**: plan, progress timeline, finished report with numbered citations and a side source card.
- **Citation-vs-source compare**: claim on the left, source passage on the right, mismatch highlighted.
- **Drawn calendar and inbox**: small reusable mocks for meeting prep and email search.

## Open questions for Alex

1. Microsoft 365 or Google Workspace look for the drawn mail/calendar/drive? (Neutral generic icons is the fallback.)
2. Name the enterprise-search feature on slides by its product name, or describe it generically ("ask across your tools") so it survives renames?
3. Include a chat tool (Slack/Teams-style) as a source, or keep to email, calendar and drive?
4. Next-level slide points to scheduled tasks: is there a course for that (e.g. 201/203) to link to, and its id?
5. Real place names in the Research example (Toronto, 300 km) OK, or keep fully fictional?
