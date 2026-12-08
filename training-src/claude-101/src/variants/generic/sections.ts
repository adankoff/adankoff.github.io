import type { SectionDef } from "../../deck";
import { Welcome, Words } from "../../slides/Start";
import { Tour, PlusButton, Models, SetUp, Usage } from "../../slides/Desktop";
import { TwoPrompts, Anatomy, Steer, Documents, Checks, YourTurn } from "../../slides/Prompts";
import { Holds, Build, InOut, Loop, Library } from "../../slides/Projects";
import { WhatSkill, WorthIt, MakeSkill, SkillAnatomy, RunCheck, Sort } from "../../slides/Skills";
import { WhatArtifact, FromPrompt, Gallery, ChangeIt, Sharing } from "../../slides/Artifacts";
import { QuickRef, Glossary, NextLevel, Done } from "../../slides/Wrap";
import { RightTool, Sources, HandOff, Schedule, Workbook, ExcelCheck, Further, FiveThings, YourDay, BiggerIdeas } from "../../slides/More";

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What you'll learn, and nine words you'll hear all day.",
    slides: [
      { id: "welcome", title: "Welcome", Component: Welcome },
      { id: "words", title: "Nine words to know", Component: Words },
    ],
  },
  {
    id: "desktop",
    num: "1",
    title: "The desktop app",
    blurb: "Where everything is, your settings, and when to use Claude.",
    slides: [
      { id: "tour", title: "Tour the window", Component: Tour },
      { id: "plus", title: "The + button", Component: PlusButton },
      { id: "models", title: "Pick a model", Component: Models },
      { id: "setup", title: "Instructions and memory", Component: SetUp },
      { id: "usage", title: "Habits that save usage", Component: Usage },
      { id: "tool", title: "The right tool", Component: RightTool },
      { id: "sources", title: "Where answers come from", Component: Sources },
    ],
  },
  {
    id: "prompts",
    num: "2",
    title: "Good prompts, bad prompts",
    blurb: "What separates a vague request from one that gets a usable answer.",
    slides: [
      { id: "two", title: "Same file, two prompts", Component: TwoPrompts },
      { id: "anatomy", title: "Anatomy of a strong prompt", Component: Anatomy },
      { id: "steer", title: "Steer the answer", Component: Steer },
      { id: "documents", title: "Working with documents", Component: Documents },
      { id: "checks", title: "The four checks", Component: Checks },
      { id: "rewrite", title: "Rewrite a weak prompt", Component: YourTurn },
    ],
  },
  {
    id: "projects",
    num: "3",
    title: "Prompts in a Project",
    blurb: "Keep instructions and files in one place for work you repeat.",
    slides: [
      { id: "holds", title: "What a Project holds", Component: Holds },
      { id: "build", title: "Build one in four steps", Component: Build },
      { id: "inout", title: "Same task, shorter prompt", Component: InOut },
      { id: "loop", title: "Plan, question, build", Component: Loop },
      { id: "library", title: "Prompts to keep", Component: Library },
    ],
  },
  {
    id: "skills",
    num: "4",
    title: "From prompt to Skill",
    blurb: "Turn the chat that worked into a playbook anyone can run.",
    slides: [
      { id: "what", title: "A saved playbook", Component: WhatSkill },
      { id: "worth", title: "When it's worth one", Component: WorthIt },
      { id: "make", title: "Turn a chat into a Skill", Component: MakeSkill },
      { id: "anatomy", title: "Anatomy of a good Skill", Component: SkillAnatomy },
      { id: "run", title: "Run it, then check it", Component: RunCheck },
      { id: "sort", title: "Prompt, Project or Skill?", Component: Sort },
    ],
  },
  {
    id: "artifacts",
    num: "5",
    title: "Artifacts",
    blurb: "Ask for a document, dashboard or small app, and change it by asking.",
    slides: [
      { id: "what", title: "What an Artifact is", Component: WhatArtifact },
      { id: "build", title: "From prompt to Artifact", Component: FromPrompt },
      { id: "kinds", title: "What you can make", Component: Gallery },
      { id: "change", title: "Change it by asking", Component: ChangeIt },
      { id: "share", title: "Where they live, sharing safely", Component: Sharing },
    ],
  },
  {
    id: "automate",
    num: "6",
    title: "Automate and review",
    blurb: "Hand Claude a multi-step task, put it on a schedule, and keep checking.",
    slides: [
      { id: "handoff", title: "Ask, or hand it off", Component: HandOff },
      { id: "schedule", title: "Put it on a schedule", Component: Schedule },
      { id: "workbook", title: "Contract to workbook", Component: Workbook },
      { id: "excel", title: "Check a figure in Excel", Component: ExcelCheck },
    ],
  },
  {
    id: "possible",
    num: "7",
    title: "Art of the possible",
    blurb: "A few steps further: what Claude can do, and how to get there.",
    slides: [
      { id: "further", title: "One step further", Component: Further },
      { id: "five", title: "Five things to try", Component: FiveThings },
      { id: "day", title: "Your calendar and your day", Component: YourDay },
      { id: "ideas", title: "Bigger ideas", Component: BiggerIdeas },
      { id: "next", title: "The next level", Component: NextLevel },
    ],
  },
  {
    id: "wrap",
    num: "8",
    title: "Wrap-up",
    blurb: "A quick-reference card and a glossary.",
    slides: [
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "glossary", title: "Glossary", Component: Glossary },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];

export const BRAND = { name: "Claude 101", storage: "c101" };
