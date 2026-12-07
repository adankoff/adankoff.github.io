# Claude 104 · Writing and communication

- **Promise:** After this course you can clear an inbox, turn a meeting into decisions and actions, and send messages that sound like you, with Claude doing the first pass and you owning every word that goes out.
- **Audience:** anyone who writes email, updates and meeting follow-ups for a living (managers, coordinators, sales, customer service, admin).
- **Length:** ~60 minutes self-paced; 90 minutes led.
- **Prerequisite:** Claude 101 (prompt anatomy, instructions and memory, Projects, the four checks).
- **URL:** alex.dankoff.ca/training/claude-104/ (unlisted).

## Main habit: Diligence (owning what you send)

Claude drafts; your name goes on it. Shows up as:
- A **send check** before anything leaves: facts, numbers, names, promises, tone (built in section 3, reused in 4 and 5).
- Replies and follow-ups that mark what Claude couldn't know (`[confirm date]`, "not stated in notes") instead of guessing.
- Choosing who holds the pen per message (section 5).
- Saying when AI helped, where it matters (section 5).

## Example scenario

**Dana Ruiz, customer service lead at Lakeshore Supply Co.** It's Monday:
- A Cedar Pallet shortage delays a **Brightline** order by a week. Brightline's buyer is annoyed.
- **Northgate** asks for a 5% discount on their renewal. Dana can't approve it.
- A Thursday ops meeting with **Harbor Fleet** about delivery windows left messy notes and no follow-up.
- Her VP wants a two-line update on the Brightline delay; the warehouse team needs the detail.

Every section works on one of these. The same delay message carries through sections 2–5.

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Welcome | Five section cards, Dana's Monday as the thread | Resume where you left off | — |
| Nine words | Voice · Tone · Register · Style guide · Draft · Triage · Action item · Send check · Disclosure | 3×3 cards, each with a Lakeshore example | — |

## 1 · Your voice, on file

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Why drafts sound generic | Same ask, no voice info vs Dana's voice: "I hope this finds you well…" vs her short, direct reply | Toggle between the two drafts | — |
| Collect your samples | 3–5 of your own sent emails (varied: a yes, a no, an update); strip client names first | Drawn sent-folder; tick samples, a "remove names" pass highlights what to strip | — |
| Ask Claude to write your style guide | Chat: samples in, one-page guide out (sentence length, greetings, sign-off, words you never use, how you say no) | Reply animates in; guide items colour-coded | "Here are 4 emails I wrote. Describe my writing style as a short style guide another writer could follow: greetings and sign-offs, sentence length, how direct I am, how I say no, words and phrases I use and ones I never use. Bullets only. Don't copy any client details." |
| Where to keep it | Three homes: profile instructions (every chat) · a Skill built from your samples (Styles are moving to Skills) · a Project (one kind of work, e.g. "Customer replies") | Click each home; drawn mock of where it lives and what it affects | — |
| Same ask, with your guide | Prompt shrinks; reply now sounds like Dana | Before/after toggle | "Reply to Brightline about the one-week delay. Use my style guide." |

> Checked Dec 2026: Anthropic is moving Styles to Skills: custom styles become Skills under Customize → Skills, and the Styles menu goes away. So the course keeps the guide in instructions, a Project or a Skill, never a Style. Source: support.claude.com/en/articles/10181068 (now offline), /12512176

## 2 · Tone and length

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Tone words that work | Vague ("make it professional") vs specific ("warm, direct, no apology beyond one sentence, no exclamation marks") | Toggle; reply changes | — |
| Length you can count | "Shorter" vs "under 80 words", "3 bullets", "fits a phone screen", "subject line + 2 sentences" | Pick a length chip; draft re-renders to that length | "Rewrite this in under 80 words. Keep the new ship date and the next step; cut everything else." |
| One message, four readers | The Brightline delay for: the customer · the VP (2 lines) · the warehouse (full detail) · a Teams post | Audience tabs over one source note; facts stay highlighted identically across all four | "Here are the facts about the Brightline delay. Write four versions: (1) email to Brightline's buyer, apologetic once, focused on the new date; (2) two-line update for my VP; (3) detailed note for the warehouse with PO numbers and dates; (4) a short Teams post for the sales channel. Keep every fact identical across versions." |
| Facts don't move | Rewrites can drift: a date shifts, "we'll waive freight" appears | Spot-the-drift: two versions side by side, drifted words highlighted on click | "Compare these two versions. List any fact, date, number or promise that differs." |
| Cut the repeats | A padded draft; the restated lines struck through | Toggle "trim" | "Cut any sentence that repeats an earlier one or only reassures. Don't add anything." |

## 3 · Email triage and replies

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Bring the inbox in | Two routes: paste/forward the threads, or the email connector (Gmail; Microsoft 365 on business plans) | Drawn + menu with connector toggle; "your admin may need to turn this on" | — |
| Triage in one pass | 12 drawn Lakeshore emails sorted into Reply today · Decide · FYI · Ignore, each with a one-line why | Click "Triage"; cards fly into four columns | "Go through these emails. Sort them into: reply today, needs my decision, FYI, ignore. One line each on why. Don't draft anything yet." |
| Draft the reply | Brightline reply in Dana's voice; missing facts left as `[confirm new ship date]` | Reply animates; placeholders glow | "Draft a reply to Brightline in my style. If you don't know a fact, leave a bracketed placeholder instead of guessing." |
| The hard reply: saying no | Northgate discount: no, plus what Dana can offer; three drafts from firm to soft | Firmness slider | "Draft a reply to Northgate declining the 5% discount. I can offer net-45 terms instead. Firm but friendly; no promises beyond net-45." |
| The send check | Five checks on the Brightline draft: facts · numbers & dates · names & recipients · promises · tone. Ties to 101's Risk/Review | Click each check; matching words highlight in the draft; one deliberate error (wrong PO) to find | "Before I send this: list every fact, date, number and commitment in it so I can check each one." |

> Checked Dec 2026: Gmail can draft and also send, reply and forward (Claude asks first by default). Microsoft 365 is read-only unless an admin turns on write tools. Both on all plans; on Team and Enterprise the Owner enables them. The course still never shows Claude sending. Sources: support.claude.com/en/articles/10166901, /12542951

## 4 · Meeting notes to decisions and actions

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Messy notes in | Dana's Harbor Fleet notes: fragments, initials, half-sentences | Drawn notes page | — |
| Decisions · actions · open questions | Notes become three blocks; actions as a table (what · owner · due) | Step-through: each line in the notes lights up as it lands in a block | "From these notes, list: decisions made, action items (what, owner, due date), and open questions. Use only what's in the notes. If an owner or date isn't stated, write 'not stated'." |
| Not stated beats invented | Bad version invents "Owner: Dana, due Friday"; good version says "not stated" | Before/after toggle | — |
| The follow-up email | Actions table turns into a short recap email to Harbor Fleet in Dana's voice | Reply animates | "Turn this into a follow-up email to the attendees: decisions first, then actions with owners and dates, then open questions. Under 150 words. My style." |
| Check it against the room | Send check applied to a recap: did we agree to that? Is that the right owner? | Click flagged lines to see the note line they came from (or "no source") | "For each action and decision, quote the line in my notes it came from." |

## 5 · Who holds the pen, and saying AI helped

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Two ways to work | You draft, Claude edits vs Claude drafts, you edit. When each fits: sensitive/personal → you draft; routine/volume → Claude drafts | Sort 6 Lakeshore messages (condolence note, shipping update, performance feedback…) into the two columns; each reveals the reason | — |
| Edit my draft, don't replace it | Dana's rough draft → tracked-changes view with a reason per change | Diff view; accept/reject each change | "Edit my draft for clarity and length. Keep my wording where it works. Show each change and why. Don't add new facts or promises." |
| What you change before sending | Claude's draft vs what Dana actually sent: the personal line, the real date, a softened promise | Diff view | — |
| When to say AI helped | Three cases: often no need (routine email you checked) · say it (published content, reports, anything your company's policy covers) · always (when asked, or where the reader would expect to know) | Cards; "follow your company's policy first" banner | — |
| How to say it | Plain lines: "Drafted with help from Claude, reviewed by me." / a note in a report's method section | Toggle a disclosure line on a report footer | — |
| What not to paste | Personal data, other people's confidential email, anything your policy keeps out | Short list with Lakeshore examples | — |

## 6 · Wrap-up

| Slide | What it shows | Interaction | Prompt to copy |
|---|---|---|---|
| Quick reference | Style-guide prompt, four-audience prompt, triage prompt, notes→actions prompt, send check | Printable card | All five, copyable |
| Glossary | The nine words, plus Style and Connector (link back to 101) | Searchable list | — |
| The next level | Save the style guide in a Project; make "meeting notes → follow-up" a Skill (link to 101 §4) | Two cards | — |
| Done | Section ticks | — | — |

## New UI pieces (not in 101)

- **Mock inbox**: email list with sender, subject, preview; cards animate into triage columns.
- **Audience tabs**: one source note, N rewritten versions; shared facts highlighted the same in each.
- **Diff / tracked-changes view**: insertions, deletions, per-change reason, accept/reject.
- **Placeholder chips** in replies (`[confirm …]`) that glow.
- **Source-link highlight**: click an output line, the input line it came from lights up (meeting notes, send check).
- **Slider-to-variant**: one slider (firmness, length) swaps pre-written drafts.

## Open questions for Alex

1. Styles: keep it as a "home" for the style guide in section 1, given plan/naming uncertainty, or teach only instructions + Project?
2. Email connectors: show Gmail and Microsoft 365, or keep triage paste-only so it works for every plan?
3. Disclosure: stay generic ("follow your company's policy"), or give Lakeshore a sample one-paragraph AI-use policy to point at?
4. Scenario persona "Dana Ruiz, customer service lead": fine, or a different role to suit Federal / Alverna audiences?
5. Should 104 reuse 101's four checks by name in the send check, or keep the send check as its own five-item list?
