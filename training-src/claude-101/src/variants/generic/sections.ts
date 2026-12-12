import { createElement } from "react";
import type { SectionDef } from "../../deck";
import { Welcome, Words } from "../../slides/Start";
import { Tour, PlusButton, Models, SetUp, Usage } from "../../slides/Desktop";
import { TwoPrompts, Anatomy, Steer, Documents, YourTurn } from "../../slides/Prompts";
import { Holds, Build, InOut, Loop, Library } from "../../slides/Projects";
import { WhatSkill, WorthIt, MakeSkill, SkillAnatomy, RunCheck, Sort } from "../../slides/Skills";
import { WhatArtifact, FromPrompt, Gallery, ChangeIt, Sharing } from "../../slides/Artifacts";
import { QuickRef, Glossary, NextLevel, Done } from "../../slides/Wrap";

// This variant is its own course: no checks section, no automate or art-of-the-possible sections.
const GenericRunCheck = () => createElement(RunCheck, { tags: { reason: "Source", challenge: "Assumptions", review: "Sign-off" } });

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
    blurb: "Where everything is, the + button, models and your settings.",
    slides: [
      { id: "tour", title: "Tour the window", Component: Tour },
      { id: "plus", title: "The + button", Component: PlusButton },
      { id: "models", title: "Pick a model", Component: Models },
      { id: "setup", title: "Instructions and memory", Component: SetUp },
      { id: "usage", title: "Habits that save usage", Component: Usage },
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
      { id: "run", title: "Run it, then check it", Component: GenericRunCheck },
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
    id: "wrap",
    num: "6",
    title: "Wrap-up",
    blurb: "A quick-reference card, a glossary and where to go next.",
    slides: [
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "glossary", title: "Glossary", Component: Glossary },
      { id: "next", title: "The next level", Component: NextLevel },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];

export const BRAND = { name: "Claude 101", storage: "c101" };
