import type { SectionDef } from "../../deck";
import { Welcome, Words } from "../../slides/Start";
import { Tour, Models, SetUp } from "../../slides/Desktop";
import { TwoPrompts, Anatomy, Steer, Documents, Checks, YourTurn } from "../../slides/Prompts";
import { Holds, Build, InOut } from "../../slides/Projects";
import { WhatSkill, MakeSkill, Sort } from "../../slides/Skills";
import { WhatArtifact, FromPrompt, ChangeIt, Sharing } from "../../slides/Artifacts";
import { QuickRef, Glossary, Done } from "../../slides/Wrap";
import { Sources, HandOff } from "../../slides/More";
import {
  Strengths,
  Delegate,
  Surfaces,
  SafeUse,
  SpotClaim,
  SearchModes,
  Files,
  Roles,
  Places,
  Capstone,
  NextCourses,
  CheckMeet,
  CheckPrompts,
  CheckOutput,
  CheckData,
  CheckArtifacts,
  CheckSaved,
  CheckReach,
} from "./Course";

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What you'll be able to do, and nine words you'll hear all day.",
    slides: [
      { id: "welcome", title: "Welcome", Component: Welcome },
      { id: "words", title: "Nine words to know", Component: Words },
    ],
  },
  {
    id: "meet",
    num: "1",
    title: "What Claude is for",
    blurb: "What it does well, where it slips, and what to hand it.",
    slides: [
      { id: "strengths", title: "Good at, and where it slips", Component: Strengths },
      { id: "delegate", title: "Hand it off, or keep it?", Component: Delegate },
      { id: "surfaces", title: "Chat, Cowork or Code", Component: Surfaces },
      { id: "tour", title: "Find your way around", Component: Tour },
      { id: "models", title: "Pick a model", Component: Models },
      { id: "check", title: "Your turn", Component: CheckMeet },
    ],
  },
  {
    id: "prompts",
    num: "2",
    title: "Better prompts",
    blurb: "Context, task, sources, output and checks, then refine instead of restarting.",
    slides: [
      { id: "two", title: "Same file, two prompts", Component: TwoPrompts },
      { id: "anatomy", title: "Anatomy of a strong prompt", Component: Anatomy },
      { id: "steer", title: "Steer the answer", Component: Steer },
      { id: "setup", title: "Instructions and memory", Component: SetUp },
      { id: "rewrite", title: "Rewrite a weak prompt", Component: YourTurn },
      { id: "check", title: "Your turn", Component: CheckPrompts },
    ],
  },
  {
    id: "checking",
    num: "3",
    title: "Check the output",
    blurb: "Catch what isn't supported, and know what to keep out.",
    slides: [
      { id: "checks", title: "The four checks", Component: Checks },
      { id: "spot", title: "Spot the unsupported claim", Component: SpotClaim },
      { id: "safe", title: "What to share", Component: SafeUse },
      { id: "check", title: "Your turn", Component: CheckOutput },
    ],
  },
  {
    id: "data",
    num: "4",
    title: "Files and search",
    blurb: "Ask about your documents, pick the right search, and get files back.",
    slides: [
      { id: "documents", title: "Working with documents", Component: Documents },
      { id: "search", title: "Search, thinking or Research", Component: SearchModes },
      { id: "files", title: "Files Claude makes", Component: Files },
      { id: "check", title: "Your turn", Component: CheckData },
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
      { id: "change", title: "Change it by asking", Component: ChangeIt },
      { id: "share", title: "Sharing safely", Component: Sharing },
      { id: "check", title: "Your turn", Component: CheckArtifacts },
    ],
  },
  {
    id: "saved",
    num: "6",
    title: "Projects and Skills",
    blurb: "Stop repeating yourself: save the files, instructions and method.",
    slides: [
      { id: "holds", title: "What a Project holds", Component: Holds },
      { id: "build", title: "Build one in four steps", Component: Build },
      { id: "inout", title: "Same task, shorter prompt", Component: InOut },
      { id: "skill", title: "A saved playbook", Component: WhatSkill },
      { id: "make", title: "Turn a chat into a Skill", Component: MakeSkill },
      { id: "sort", title: "Prompt, Project or Skill?", Component: Sort },
      { id: "check", title: "Your turn", Component: CheckSaved },
    ],
  },
  {
    id: "reach",
    num: "7",
    title: "Your tools",
    blurb: "Connectors, handing off a task, and Claude outside the chat window.",
    slides: [
      { id: "sources", title: "Where answers come from", Component: Sources },
      { id: "handoff", title: "Ask, or hand it off", Component: HandOff },
      { id: "places", title: "Other places Claude works", Component: Places },
      { id: "check", title: "Your turn", Component: CheckReach },
    ],
  },
  {
    id: "capstone",
    num: "8",
    title: "Capstone",
    blurb: "Take one task of yours from prompt to something you can reuse.",
    slides: [
      { id: "roles", title: "What people in your role ask", Component: Roles },
      { id: "task", title: "One task, end to end", Component: Capstone },
    ],
  },
  {
    id: "wrap",
    num: "9",
    title: "Wrap-up",
    blurb: "A cheat sheet, a glossary, and where to go next.",
    slides: [
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "glossary", title: "Glossary", Component: Glossary },
      { id: "next", title: "Where to go next", Component: NextCourses },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];

export const BRAND = { name: "Claude 101", storage: "c101", tagline: "From your first conversation to a workflow of your own, in about 90 minutes." };
