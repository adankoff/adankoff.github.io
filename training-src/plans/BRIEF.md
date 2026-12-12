# Brief for every course plan (shared by 102–203)

Each course is an interactive web slideshow, the same shell as Claude 101 (`training-src/claude-101/`, outline in `training-src/claude-101/OUTLINE.md`; read it and skim `src/sections.ts` and `src/slides/*.tsx` to see the patterns available).

## Rules
- Public, unlisted page on alex.dankoff.ca/training/<course-id>/. Client-neutral: fictional company **Lakeshore Supply Co.** (mid-size distributor) and its fictional customers/vendors (Brightline, Northgate, Cedar Pallet, Harbor Fleet). No real client names, people, systems or data.
- Original artwork only: app screens are drawn in HTML/SVG, never screenshots; no Anthropic logos.
- Slides show the **title only**: no kicker, no subline, no text restating what the UI shows.
- Every slide fits one screen (~1440×860).
- **No quizzes, scores or "check yourself" exercises.** Teach with worked examples, before/after, toggles, step-throughs, copyable prompts.
- Chats fill their space; every prompt has a Copy button; each slide has its own link.
- Same length as 101: 5–6 sections, 4–7 slides each, plus Start (welcome + words) and Wrap-up (quick reference, glossary, next level, done).
- Assume the learner finished 101 (prompt anatomy, Projects, Skills, Artifacts). Don't reteach; link back.
- Only claim Claude features that exist; where a feature depends on plan or admin settings, say so on the slide ("your admin may need to turn this on"). Mark anything you're unsure of with `> VERIFY:` so Alex can check.
- Thread in the course's main habit from the AI Fluency "four habits" (Delegate, Describe, Discern, Diligence) in our own words, no copied text. Woven into slides, not a separate lecture.

## File format (write exactly one file: `training-src/plans/<course-id>.md`)
1. Title, one-line promise ("After this course you can…"), audience, length, prerequisite.
2. Main habit and how it shows up.
3. Example scenario running through the course (Lakeshore).
4. Sections: a table per section, columns `Slide | What it shows | Interaction | Prompt to copy (if any)`. Same style as 101's OUTLINE.md.
5. New UI pieces the build needs that 101 doesn't have (short list).
6. Open questions for Alex (max 5).
Be succinct. No restating. No preamble.
