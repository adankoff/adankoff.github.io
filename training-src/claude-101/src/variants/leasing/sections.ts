// Leasing variant: the same shared slides in a leasing-team order, with a
// shopping-center art-of-the-possible section. All names are fictional.
import type { SectionDef } from "../../deck";
import { Welcome, Words } from "../../slides/Start";
import { Tour, PlusButton, Models, SetUp, Usage } from "../../slides/Desktop";
import { TwoPrompts, Anatomy, Steer, Documents, Checks, YourTurn } from "../../slides/Prompts";
import { Holds, Build, Loop, Library } from "../../slides/Projects";
import { createElement } from "react";
import { WhatSkill, MakeSkill, SkillAnatomy, RunCheck } from "../../slides/Skills";
import { Done } from "../../slides/Wrap";
import { LeasingQuickRef, LeasingGlossary } from "./wrap";
import { RightTool, Sources, HandOff, Schedule, Workbook, ExcelCheck } from "../../slides/More";
import { HeatMap, Center3D, LeaseApp, InstallApp, DealCalc, FiveMore } from "./Possible";

export const BRAND = { name: "Claude 101", storage: "c101b" };

// Same check labels as the generic course.
const LeasingRunCheck = () => createElement(RunCheck, { tags: { reason: "Source", challenge: "Assumptions", review: "Sign-off" } });

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What we'll cover today.",
    slides: [{ id: "welcome", title: "Welcome", Component: Welcome }],
  },
  {
    id: "where",
    num: "1",
    title: "Where Claude fits",
    blurb: "Which tool to start in, the key words, and what Claude reads.",
    slides: [
      { id: "tool", title: "Which tool to start in", Component: RightTool },
      { id: "words", title: "Key words", Component: Words },
      { id: "sources", title: "What Claude reads", Component: Sources },
    ],
  },
  {
    id: "setup",
    num: "2",
    title: "Getting started",
    blurb: "A tour of the desktop app.",
    slides: [
      { id: "tour", title: "Tour the window", Component: Tour },
      { id: "plus", title: "The + button", Component: PlusButton },
    ],
  },
  {
    id: "personal",
    num: "3",
    title: "Set it up for your work",
    blurb: "Instructions, memory, usage, the model, and a Project for work you repeat.",
    slides: [
      { id: "setup", title: "Instructions and memory", Component: SetUp },
      { id: "usage", title: "Save your usage", Component: Usage },
      { id: "models", title: "Pick a model", Component: Models },
      { id: "holds", title: "What a Project holds", Component: Holds },
      { id: "build", title: "Set up a Project", Component: Build },
    ],
  },
  {
    id: "asking",
    num: "4",
    title: "Asking well",
    blurb: "What separates a vague request from one that gets a usable answer.",
    slides: [
      { id: "two", title: "Two ways to ask", Component: TwoPrompts },
      { id: "anatomy", title: "Parts of a strong prompt", Component: Anatomy },
      { id: "steer", title: "Steer the answer", Component: Steer },
      { id: "documents", title: "Long documents", Component: Documents },
      { id: "loop", title: "Plan first on bigger tasks", Component: Loop },
      { id: "library", title: "Prompts worth saving", Component: Library },
    ],
  },
  {
    id: "skills",
    num: "5",
    title: "Skills: shared and your own",
    blurb: "Run a Skill, save a chat as one, and check the result.",
    slides: [
      { id: "what", title: "What a Skill is", Component: WhatSkill },
      { id: "run", title: "Run it, then check it", Component: LeasingRunCheck },
      { id: "make", title: "Save a chat as a Skill", Component: MakeSkill },
      { id: "anatomy", title: "Anatomy of a good Skill", Component: SkillAnatomy },
      { id: "checks", title: "Check by the stakes", Component: Checks },
    ],
  },
  {
    id: "longer",
    num: "6",
    title: "Longer tasks and schedules",
    blurb: "Handing over a whole job, a finished workbook, Claude in Excel, and tasks that repeat.",
    slides: [
      { id: "handoff", title: "Ask, or hand it off", Component: HandOff },
      { id: "workbook", title: "From a contract to a workbook", Component: Workbook },
      { id: "excel", title: "How a number was built", Component: ExcelCheck },
      { id: "schedule", title: "Weekly, on its own", Component: Schedule },
    ],
  },
  {
    id: "practice",
    num: "7",
    title: "Practice",
    blurb: "Write the request yourself.",
    slides: [{ id: "rewrite", title: "Rewrite a weak prompt", Component: YourTurn }],
  },
  {
    id: "further",
    num: "8",
    title: "Going further",
    blurb: "What Claude can build once you're comfortable.",
    slides: [
      { id: "heat", title: "Lease risk in one view", Component: HeatMap },
      { id: "3d", title: "Site plan to 3D", Component: Center3D },
      { id: "app", title: "A lease question app", Component: LeaseApp },
      { id: "install", title: "Install as a desktop app", Component: InstallApp },
      { id: "calc", title: "Deal calculator", Component: DealCalc },
      { id: "five", title: "Ideas for later", Component: FiveMore },
    ],
  },
  {
    id: "wrap",
    num: "9",
    title: "Wrap-up",
    blurb: "A quick-reference card and a glossary.",
    slides: [
      { id: "reference", title: "Quick reference", Component: LeasingQuickRef },
      { id: "glossary", title: "Glossary", Component: LeasingGlossary },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];
