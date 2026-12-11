// Leasing variant: the same shared slides in a leasing-team order, with a
// shopping-center art-of-the-possible section. All names are fictional.
import type { SectionDef } from "../../deck";
import { Welcome, Words } from "../../slides/Start";
import { Tour, PlusButton, Models, SetUp, Usage } from "../../slides/Desktop";
import { TwoPrompts, Anatomy, Steer, Documents, Checks, YourTurn } from "../../slides/Prompts";
import { Holds, Build, Loop, Library } from "../../slides/Projects";
import { WhatSkill, MakeSkill, SkillAnatomy, RunCheck } from "../../slides/Skills";
import { Done } from "../../slides/Wrap";
import { LeasingQuickRef, LeasingGlossary } from "./wrap";
import { RightTool, Sources, HandOff, Schedule, Workbook, ExcelCheck } from "../../slides/More";
import { HeatMap, Center3D, LeaseApp, InstallApp, DealCalc, FiveMore } from "./Possible";

export const BRAND = { name: "Claude 101", storage: "c101b" };

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What we'll cover today.",
    slides: [{ id: "welcome", title: "Welcome", Component: Welcome }],
  },
  {
    id: "fits",
    num: "1",
    title: "How Claude fits in",
    blurb: "Which tool to start in, the words you'll hear, and where answers come from.",
    slides: [
      { id: "tool", title: "One rule for choosing a tool", Component: RightTool },
      { id: "words", title: "Words you'll hear today", Component: Words },
      { id: "sources", title: "Where answers come from", Component: Sources },
    ],
  },
  {
    id: "setup",
    num: "2",
    title: "Get in and get set up",
    blurb: "Find your way around the desktop app.",
    slides: [
      { id: "tour", title: "Find your way around", Component: Tour },
      { id: "plus", title: "The + button", Component: PlusButton },
    ],
  },
  {
    id: "yours",
    num: "3",
    title: "Make Claude yours",
    blurb: "Instructions, memory, usage, the model, and a Project for work you repeat.",
    slides: [
      { id: "setup", title: "Instructions and memory", Component: SetUp },
      { id: "usage", title: "Watch your usage", Component: Usage },
      { id: "models", title: "Choose a model", Component: Models },
      { id: "holds", title: "What a Project holds", Component: Holds },
      { id: "build", title: "Create a Project", Component: Build },
    ],
  },
  {
    id: "talk",
    num: "4",
    title: "How to talk to Claude",
    blurb: "What separates a vague request from one that gets a usable answer.",
    slides: [
      { id: "two", title: "Same question, two prompts", Component: TwoPrompts },
      { id: "anatomy", title: "Anatomy of a strong prompt", Component: Anatomy },
      { id: "steer", title: "Steer the answer", Component: Steer },
      { id: "documents", title: "Working with documents", Component: Documents },
      { id: "loop", title: "Plan, question, build", Component: Loop },
      { id: "library", title: "Prompts to keep", Component: Library },
    ],
  },
  {
    id: "skills",
    num: "5",
    title: "Skills: your team's playbooks, and your own",
    blurb: "Run a Skill, turn a chat into one, and check the result.",
    slides: [
      { id: "what", title: "What a Skill is", Component: WhatSkill },
      { id: "run", title: "Run a Skill, then check it", Component: RunCheck },
      { id: "make", title: "Turn a chat into a Skill", Component: MakeSkill },
      { id: "anatomy", title: "What makes a good Skill", Component: SkillAnatomy },
      { id: "checks", title: "Weigh the stakes", Component: Checks },
    ],
  },
  {
    id: "handoff",
    num: "6",
    title: "Hand it off, keep it, put it on a schedule",
    blurb: "Long tasks, a finished file, a second check in Excel, and a schedule.",
    slides: [
      { id: "handoff", title: "Long tasks: plan first, then let Claude run", Component: HandOff },
      { id: "workbook", title: "From a document to a finished file", Component: Workbook },
      { id: "excel", title: "Check a figure with Claude in Excel", Component: ExcelCheck },
      { id: "schedule", title: "Put it on a schedule", Component: Schedule },
    ],
  },
  {
    id: "lab",
    num: "7",
    title: "Hands-on: your turn",
    blurb: "Write the request yourself.",
    slides: [{ id: "rewrite", title: "Your turn", Component: YourTurn }],
  },
  {
    id: "possible",
    num: "8",
    title: "Art of the possible",
    blurb: "A few steps further: what Claude can build.",
    slides: [
      { id: "heat", title: "Every risky clause in one picture", Component: HeatMap },
      { id: "3d", title: "A site plan becomes a 3D center", Component: Center3D },
      { id: "app", title: "An app that answers lease questions", Component: LeaseApp },
      { id: "install", title: "Install it on your computer", Component: InstallApp },
      { id: "calc", title: "A deal calculator with the rules built in", Component: DealCalc },
      { id: "five", title: "Five things to try", Component: FiveMore },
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
