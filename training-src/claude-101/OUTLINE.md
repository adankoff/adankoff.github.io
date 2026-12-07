# Claude 101 — interactive training site: outline (draft for Alex's OK)

Live URL when shipped: https://alex.dankoff.ca/training/claude-101/
Fictional example company used throughout: **Lakeshore Supply Co.** (a mid-size distributor). Examples are generic office work: a vendor contract, two versions of a policy, a weekly status report, a meeting-notes email. No client names, systems or data.

## Shell (every slide)

- One slide on screen, Fraunces headline, Inter body, paper grain, clay accent, light/dark (same tokens as the shortcuts tool).
- Left rail: 5 sections with progress dots; top bar: section name, slide n/N, theme toggle.
- Keys: ← → move, 1–5 jump to a section, `C` copies the prompt on screen. Swipe on phones.
- Each slide has its own link (`#prompts/anatomy`), so a trainer can send one slide.
- Progress saved in the browser (localStorage). Finishing a section ticks it on the start page.
- Every prompt shown has a **Copy** button.
- App screens are drawn in HTML/SVG, labelled "illustrative; your version may look slightly different".

## 0 · Start

| Slide | Interaction |
|---|---|
| Welcome: what you'll be able to do | 5 section cards, resume where you left off |
| Nine words you'll hear: Prompt, Context, Model, Chat, Project, Skill, Artifact, Connector, Hallucination | Cards: what it is + a one-line example |

## 1 · Find your way around the Claude desktop app

| Slide | Interaction |
|---|---|
| Tour the window | Drawn app window with numbered hotspots: sidebar (New chat, Projects, Artifacts, Recents), message box, **+** button, model picker, settings. Click a number → it highlights and explains |
| The **+** button: attach files, turn connectors on | Clickable mock menu |
| Pick a model | Three tiers (quick / most work / hardest thinking) + "which would you pick?" mini quiz |
| Set Claude up once: instructions and memory | Mock Settings panel; type sample preferences and see where they apply |
| Watch your usage | Five habits (new chat per topic, ask about sections not whole files…) |
| Check yourself | "Where would you click to…?" — click the spot on the drawn window |

## 2 · Good prompts vs bad prompts

| Slide | Interaction |
|---|---|
| Same request, two prompts | Side by side: "Summarize this." → wall of text vs a specific prompt → tidy table (animated answers) |
| Anatomy of a strong prompt: Context · Task · Sources · Output · Checks | Colour-coded prompt; toggle each part off and watch the answer get worse |
| Spot what's missing | 4 weak prompts, pick the missing part, instant feedback |
| The answer isn't right yet: steer it | Say what to change · edit your message · start fresh · ask Claude how to ask |
| Working with documents | Four moves: bring them in, long documents, compare two, sum up a thread |
| Check Claude's work | Four checks: Risk, Reason, Challenge, Review; stakes slider shows how much to check |
| Your turn: rewrite a weak prompt | Text box with a live checklist (context / task / sources / format / checks detected in the browser, no AI call) |

## 3 · Use your prompts in a Project

| Slide | Interaction |
|---|---|
| What a Project holds | Diagram: instructions + files + every chat inside it |
| Build one, step by step | Stepper over a drawn mock: New project → name → instructions → files |
| Same task, in and out of a Project | The prompt shrinks from 5 lines to 1 because the Project carries the context |
| One Project, many conversations | Diagram of reuse |
| Bigger tasks: plan, question, build | Three-step loop with example prompts |
| Prompts to keep | Copyable library, filter by kind |

## 4 · Turn a prompt into a Skill

| Slide | Interaction |
|---|---|
| What a Skill is | A saved playbook Claude runs when you ask in plain English |
| When it's worth one | Checklist: you've run the same chain 3+ times, others need it, the steps must be identical |
| Turn the chat that worked into a Skill | Animation: four prompts from one chat collapse into a Skill card; the prompt to ask Claude to write it |
| Anatomy of a good Skill | Annotated sample: name, when to use, steps, output, checks |
| Run it, then check it | Mock run with the four checks |
| Prompt, Project or Skill? | Sort 6 scenarios into the right bucket |

## 5 · Create Artifacts from a prompt

| Slide | Interaction |
|---|---|
| What an Artifact is | A standalone thing beside the chat: document, table, chart, small app, diagram |
| From prompt to Artifact | Animated mock: prompt typed → Artifact panel builds a status dashboard |
| What you can make | Gallery of 5 kinds, each with its prompt |
| Change it by asking | Before/after with the follow-up prompt; versions |
| Where they live, and sharing safely | Artifacts list in the sidebar; what's private vs shared; no sensitive data in shared ones |
| Your turn | Three starter prompts to copy |

## 6 · Wrap-up

| Slide | Interaction |
|---|---|
| Keep this: quick reference | One printable card (print stylesheet) |
| The next level | Ask well → save it (Project/Skill) → automate it (scheduled tasks, hand-offs) |
| Done | Completion screen with section ticks |

## Build approach

Vite + React + TypeScript + Framer Motion, same as the shortcuts tool.
- Source: `training-src/claude-101/` in this repo. `npm run build` writes static files to `training/claude-101/`, which is committed (GitHub Pages has no build step).
- Why not plain HTML: the drawn app mocks, hotspots, quizzes and animated answers are ~30 interactive pieces; components and shared tokens keep them consistent and reusable for later trainings. Output is still static files, no backend.
- Content lives in one data file per section, so a future client run can change examples without touching components.
