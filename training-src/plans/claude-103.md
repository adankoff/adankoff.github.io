# Claude 103 · Documents, spreadsheets, decks — course plan

- **Promise:** After this course you can pull exact terms and tables out of long PDFs, get answers, formulas, charts and clean data from a spreadsheet, have Claude make Word, Excel and PowerPoint files, edit your own files and get them back, and tie every number out before it leaves your desk.
- **Audience:** office staff who live in contracts, spreadsheets and slide decks (finance, operations, purchasing, sales support).
- **Length:** ~60 min self-paced, or a 90-min live session. 6 sections + Start + Wrap-up, 34 slides.
- **Prerequisite:** Claude 101 (prompt anatomy, the four checks, Projects, Skills, Artifacts). URL: alex.dankoff.ca/training/claude-103/
- **Shell:** same as 101 (title-only slides, copy buttons, slide links, progress, light/dark).

## Main habit: Describe

Say what the finished thing looks like **before** Claude starts: the **format** (table, columns, file type, length), an **example** (one row, one slide, one sentence in the style you want) and the **audience** (who reads it, what they decide). Files are where vague asks cost most: a wrong column order or a deck pitched at the wrong reader means redoing the file, not a sentence.

How it shows up:
- A reusable **Describe strip** (Format · Example · Audience chips) sits on the slide wherever the habit applies; toggling a chip off changes the output on screen. Marked ◆ in the tables.
- Each section's prompts open with the description, so the learner sees the pattern 20+ times without a lecture.
- The Wrap-up quick-reference card leads with the three-part Describe line.
- Checking (section 6) reuses 101's four checks; it doesn't reteach them.

## Example scenario (Lakeshore Supply Co.)

Same cast as 101. Lakeshore's quarterly vendor review is due Friday. Over the course the learner:
1. Reads **Brightline service agreement v4.pdf** (42 pages) and compares it with **v5 (Brightline's redraft).pdf**.
2. Pulls the price schedule out of **Cedar Pallet price list 2027.pdf** (a scanned table).
3. Analyses **Q3 freight spend.xlsx** (2,140 rows from the accounting export: Brightline, Harbor Fleet Services, Northgate Packaging, Cedar Pallet Co.; mixed date formats, "Northgate Packaging" vs "NORTHGATE PKG", blank regions, a few credits entered as positive numbers).
4. Produces three files: **Vendor review memo.docx** for the CFO, **Q3 freight clean.xlsx** with live formulas, **Q3 vendor review.pptx** (5 slides) for the ops meeting.
5. Gets the CFO's marked-up memo back, has Claude apply the edits, and ties the deck's totals out to the workbook before sending.

All names, figures and documents are fictional and drawn in HTML/SVG.

## 0 · Start

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Welcome | The Friday deadline and the three files the learner will end up with (memo, workbook, deck) | 6 section cards, resume where you left off; link back to 101 | — |
| Nine words you'll hear | Extract, Redline, Source cite, Clean data, Formula, Pivot, File creation, Round-trip, Tie-out | Cards: what it is + a Lakeshore one-liner | — |

## 1 · Long PDFs and contracts

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Find the terms that matter ◆ | Drawn 42-page PDF beside a chat; answer is a term table (term, what it says, section) | Click a section cite in the answer → the drawn PDF jumps to that page and highlights the clause | `Read the attached Brightline service agreement v4. Table for our purchasing manager: term, what it says in one plain sentence, section number. Terms: length, renewal and notice, pricing changes, service level and credits, termination, liability cap. Quote the clause where wording matters. Write "not found" rather than guess.` |
| Ask the question you'll be asked | Three real questions a manager asks ("Can they raise prices mid-term?", "What if they miss 98%?", "Can we leave early?"), each with a short quoted answer | Tabs per question | `Can Brightline raise prices before the term ends? Answer yes, no or only if, then quote the clause and give the section.` |
| Compare two versions ◆ | v4 vs v5 as a drawn redline; answer is a change table rated Material / Minor / Wording only | Toggle "all changes" vs "material only"; the table shrinks from 23 rows to 5 | `Compare Brightline v4 (ours) with v5 (their redraft). Table: section, v4, v5, what it means for Lakeshore, rating (Material / Minor / Wording only). Sort Material first. Skip pure rewording. Audience: our CFO, who has 5 minutes.` |
| Pull a table out of a PDF ◆ | Scanned Cedar Pallet price list → clean table; side-by-side with and without describing the columns | Describe strip: toggle Format (columns, units, one row per SKU) and Example (one finished row) and watch the extracted table go from merged cells to clean rows | `Extract the price table from the attached Cedar Pallet price list as a table I can paste into Excel. Columns: SKU, description, size (in), price per pallet (CAD), minimum order. One row per SKU. Example row: CP-4840 | Standard 48x40 | 48x40 | 14.50 | 200. Mark any cell you couldn't read with "??".` |
| When PDFs fight back | Four trouble cases: scanned pages, tables split across pages, footnotes that change a number, charts as images | Card flip: the problem → the line to add to your prompt | `This PDF has scanned pages and a table that breaks across pages 7–8. Treat it as one table. List any page you couldn't read.` Checked Dec 2026: Claude reads images and charts in PDFs up to 100 pages; 101–1000 pages are read as text only; over 1000 are rejected. Slide note: "Split long scanned files." Help pages disagree on the file-size limit (500MB vs 30MB), so the slide shows no size. Sources: support.claude.com/en/articles/8241126, /12111783 |
| Many contracts at once | A Project holding 12 vendor agreements; one ask produces a renewal table across all of them | Step-through: files in Project → one prompt → table → click a row to see its source | `Across all agreements in this Project, table for the vendor review: vendor, term end, notice deadline, notice period, auto-renews (Y/N), section. Sort by notice deadline. Flag any agreement where you couldn't find a field.` |

## 2 · Questions over a spreadsheet

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Ask the sheet a question ◆ | Q3 freight spend.xlsx attached; answer is a 5-row table, not a paragraph | Describe strip: toggle Audience (CFO vs warehouse lead) and see the same answer reworded and re-cut (dollars and % vs shipments and late loads) | `Using the attached Q3 freight spend, which vendors' spend grew most vs Q2? Table: vendor, Q2, Q3, change $, change %. Top 5 only. One line under the table on what drove the biggest jump. Audience: CFO.` |
| How Claude does the maths | Claude runs code on the file rather than estimating; drawn "show work" panel with the steps it ran | Toggle "show work" open/closed; callout that the setting must be on | — Checked Dec 2026: Settings → Capabilities → "Create and edit files" (older layout: "Code execution and file creation"). All plans; on Team and Enterprise the Owner controls it. Source: support.claude.com/en/articles/12111783 |
| Formulas, explained | A nested `IFERROR(INDEX(MATCH…))` from the old workbook, broken into plain-English steps | Step-through: each click highlights one part of the formula and the cells it reads | `Explain this formula in plain English, one step per line, for someone who knows VLOOKUP but not INDEX/MATCH: [paste formula]. Then tell me what breaks if a vendor name has a trailing space.` |
| Formulas, written ◆ | Describe the columns + one worked example → a formula that drops into the sheet | Toggle Example on/off: without it the formula uses the wrong column; with it, correct | `Write an Excel formula for column H: late-delivery credit owed. Columns: D = vendor, F = promised date, G = delivered date, E = invoice amount. Rule: Brightline owes 2% of the invoice per day late, max 10%. Example: invoice 1,000, 3 days late → 60. Give the formula for row 2, then explain it in two lines.` |
| Pivot it | Spend by vendor × month, built from the 2,140 rows | Before/after: raw rows → pivot table; option to get it as a new sheet in a file (links to section 4) | `Summarise Q3 freight spend by vendor (rows) and month (columns), with totals both ways. Return it as a table. Then tell me the three numbers I should look at first and why.` |
| Chart it ◆ | Same data, two charts: one picked by Claude, one described | Toggle Format: "make a chart" (pie of 4 vendors × 3 months, unreadable) vs described (bar, sorted, labelled, one colour highlighting Brightline) | `Chart Q3 freight spend by vendor: horizontal bars, sorted largest first, dollar labels on the bars, Brightline highlighted, everything else grey. Title says the finding, not the topic. For a slide in the ops meeting.` |

## 3 · Clean messy data

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Spot the mess | Drawn sheet with problems marked: name variants, three date formats, blank regions, credits as positives, a totals row inside the data | Hover each marker for what it is and why it skews a total | `Before changing anything, list every data-quality problem in the attached Q3 freight spend: column, problem, how many rows, an example. Don't fix yet.` |
| Say what "clean" means ◆ | Rules list (one name per vendor, dates as YYYY-MM-DD, credits negative, drop the totals row, blanks → "Unassigned") | Toggle each rule; the preview sheet and its total update | `Clean the attached Q3 freight spend with these rules: 1) one spelling per vendor, using the names in column B of the Vendor list; 2) dates as YYYY-MM-DD; 3) credits (memo says "credit") as negative amounts; 4) remove subtotal and total rows; 5) blank region → "Unassigned". Don't drop any other rows.` |
| Log every change | Cleaned sheet plus a "Changes" tab: row, column, before, after, rule | Click a change → jumps to the row | `Add a Changes sheet: row, column, old value, new value, which rule. Then a one-line count: rows in, rows out, changes made.` |
| Keep the original | Original file untouched; cleaned version saved as a new file with a new name | Animation: original stays, new file appears beside it | `Return the cleaned data as a new file, Q3 freight clean.xlsx. Leave my original as it is.` |
| Ask before guessing | Claude flags 14 rows it couldn't place (vendor unclear) instead of assigning them | Click "flagged" to see the 14; prompt for deciding them in one pass | `List every row where you weren't sure which rule applied. For each, your best guess and why. I'll decide before you change them.` |

## 4 · Make Word, Excel and PowerPoint files

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Files, not just answers | A chat reply ending in three file cards (.docx, .xlsx, .pptx) with Download; how this differs from an Artifact (101) | Click a card → drawn preview of the file | — Checked Dec 2026: Word, Excel, PowerPoint and PDF files on all plans, web, desktop and mobile, with Create and edit files on. Download or save straight to Google Drive. 30MB per file. Source: support.claude.com/en/articles/12111783 |
| A Word memo ◆ | Vendor review memo.docx for the CFO: one-page, headings, the v4/v5 change table | Describe strip: toggle Audience (CFO vs Brightline account manager) and Format (1 page vs full report); preview page changes | `Write a one-page Word memo to our CFO: Brightline renewal, recommend renegotiate. Sections: Decision needed (by Nov 30), What changed in v5 (table, material changes only), Cost impact, Recommendation. Plain language, no legal jargon. Use the comparison from earlier in this chat.` |
| An Excel workbook ◆ | Q3 freight clean.xlsx: Data, Summary (live formulas), Chart, Changes tabs | Click a Summary cell → shows its formula (=SUMIFS…), not a pasted value | `Build an Excel workbook from the cleaned data: sheet Data; sheet Summary with spend by vendor and month using SUMIFS formulas that point at Data (not typed numbers); a bar chart of Q3 by vendor; the Changes sheet. Freeze headers, currency format, column widths that fit.` Checked Dec 2026: working formulas confirmed. Native Excel charts inside the file are not confirmed, so the slide says "check the chart is an Excel chart, not a picture". Source: support.claude.com/en/articles/12111783 |
| A PowerPoint deck ◆ | Q3 vendor review.pptx, 5 slides; Example chip shows one sample slide given up front | Toggle Example: with a sample slide the deck matches it (headline finding + one chart + 3 bullets); without, text-heavy slides | `Make a 5-slide PowerPoint for Thursday's ops meeting (15 min, warehouse and purchasing leads). Slides: 1 Q3 in one number, 2 Spend by vendor (the bar chart), 3 Brightline renewal, 4 Late deliveries and credits, 5 Decisions we need. Each slide: a headline that states the finding, one visual, max 3 bullets. Speaker notes with the numbers.` |
| Your template, your look | Upload last quarter's deck or the company template; Claude follows its layouts and colours | Before/after: default styling vs on-template | `Use the attached Q2 vendor review.pptx as the template: same layouts, fonts and colours. Keep slide 1's format exactly.` Checked Dec 2026: no source says how closely chat follows an uploaded template. Slide note: "Close but not perfect: check fonts and layouts. Inside PowerPoint, the add-in uses your slide master." Sources: claude.com/docs/office-agents/powerpoint, /word |
| In the Office apps | Claude inside Excel and PowerPoint as a side panel | Drawn side panel in a spreadsheet window | — Checked Dec 2026: Claude for Excel, PowerPoint and Word are generally available (since May 7, 2026) on Pro, Max, Team and Enterprise, Mac, Windows and web. Install from Microsoft AppSource or IT deploys it. Keep the slide. Source: claude.com/changelog/claude-for-excel-powerpoint-word-generally-available |

## 5 · Edit your file, get it back

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| The round trip | Upload a file → ask for changes → download the new version → check → repeat | Animated loop with the file version number ticking v1 → v2 → v3 | — |
| Apply someone's markup ◆ | The CFO's comments on the memo applied; a change list comes back with the file | Before/after page with the comments resolved | `Attached is the memo with the CFO's comments. Apply every comment. Keep everything else word for word. Return the updated .docx and a list: comment, what you changed. Flag any comment you didn't apply and why.` Checked Dec 2026: reading comments and returning tracked changes is documented only for the Claude for Word add-in. This slide shows the add-in; for a file uploaded to chat, ask for a change list and check the returned file. Source: claude.com/docs/office-agents/word |
| Change only what you name | One cell, one slide, one paragraph changed; everything else identical | Toggle "vague ask" ("update the deck with Q3 actuals") vs scoped ask; diff shows how much moved | `In the attached deck change only slide 4: replace the September credit figure with 18,420 and update the chart to match. Don't touch any other slide. List what you changed.` |
| Update with new data | October numbers dropped into the workbook; Summary and chart refresh | Step-through: new rows → formulas recalc → chart updates | `Add the attached October rows to the Data sheet of Q3 freight clean.xlsx. Clean them with the same rules as before. Keep all formulas; extend ranges if needed. Tell me how the vendor totals changed.` |
| Name versions so nobody guesses | File names with date and version; a short "what changed" line each time | Drawn file list sorted by version | `Save as Vendor review memo v3 2026-11-14.docx and give me one line on what changed since v2.` |

## 6 · Check the numbers

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Tie it out | Deck total vs workbook total vs source export: three numbers that must match | Tick each tie-out; one doesn't match (credits double-counted) and is highlighted | `Tie out the deck: for every number on slides 1–5, give the cell in Q3 freight clean.xlsx it came from and confirm it matches. Table: slide, number, source cell, match (Y/N).` |
| Totals that add up | Row and column totals re-added independently; rounding called out | Toggle "rounded" vs "exact": a 1-dollar gap explained | `Recalculate every total in the Summary sheet from the Data sheet, independently of the existing formulas. List any total that differs, by how much, and why.` |
| Rows in, rows out | Row counts and sums before and after cleaning, side by side | Counter animation: 2,140 in → 2,126 out (14 removed: subtotals) | `Before vs after cleaning: row count, total amount, count per vendor. Explain every difference.` |
| Check the extract against the page | Cedar Pallet table: 3 random rows opened next to the scanned page | Click "spot-check" → picks 3 rows and shows the page crop | `Pick 5 rows at random from the price table you extracted. For each, give the page and quote the line from the PDF so I can check it.` |
| How much checking? | 101's stakes slider reused for files: internal draft vs CFO memo vs a figure sent to a vendor | Slider; links back to 101's four checks | — |

## 7 · Wrap-up

| Slide | What it shows | Interaction | Prompt to copy (if any) |
|---|---|---|---|
| Quick reference | One printable card: the Describe line (format, example, audience), one prompt per section, the tie-out line | Print stylesheet | — |
| Glossary | The nine words plus SUMIFS, INDEX/MATCH, .docx/.xlsx/.pptx | — | — |
| The next level | Save the cleaning rules and memo format as a Skill (link to 101 §4); put vendor contracts in a Project; next course | Three cards with prompts | `Turn the cleaning rules we used in this chat into a Skill called "Clean freight export": inputs, rules in order, the Changes sheet, the before/after counts. Ask me anything that isn't clear first.` |
| Done | Completion screen with section ticks | — | — |

## New UI pieces (not in 101)

- **Describe strip:** Format · Example · Audience chips that toggle and drive the output beside them.
- **Drawn PDF viewer:** pages, scroll, highlight a clause from a clicked cite; scanned-page look.
- **Redline view:** inserted/deleted text, "material only" filter.
- **Spreadsheet grid:** cells, tabs, issue markers, click-a-cell shows its formula, recalculating totals.
- **Formula step-through:** highlight one part of a formula and the cells it reads.
- **Chart mock:** bar chart that restyles on toggle.
- **File card + previews:** .docx / .xlsx / .pptx download chip, drawn Word page, sheet and slide thumbnails.
- **Version loop / file list:** file names ticking v1 → v3.
- **Tie-out table:** rows that tick to matched / mismatched.

## Open questions for Alex

1. Six content sections (34 slides) sits at the top of the brief's range. Merge 5 (round-trip) into 4 to get five?
2. Keep the "In the Office apps" slide (Claude for Excel / PowerPoint add-ins) or stay in the Claude app only?
3. File creation and code execution depend on plan and admin settings; one shared "ask your admin" callout, or a note on each slide that needs them?
4. Which course is "next" on the Next level slide (104?), and should 103 link to 102?
5. Reuse 101's Brightline contract (§2.3, Nov 30 notice) as v4, or keep 103's documents independent of 101?
