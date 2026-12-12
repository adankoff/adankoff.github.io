import type { SectionDef } from "./deck";
import { Welcome, Words } from "./slides/Start";
import { OtherHands, WriteForOthers, TestCases, FixIt, ShareSkill, WhenItBreaks } from "./slides/Skills";
import { OurProject, TeamInstructions, InOrOut, WhoCan, TestProject } from "./slides/Projects";
import { Reach, SameConnector, ReadAct, PickConnectors } from "./slides/Connectors";
import { ToolNotAnswer, BuildForOthers, KeepData, CallClaude, ShareTool } from "./slides/Tools";
import { AskOrHand, FolderGoal, Steer, ReviewPoints, Schedule } from "./slides/Handoff";
import { Owners, Versions, Rings, NeverIn, Retire } from "./slides/Safe";
import { MapProcess, StagePrompt, StageSkill, StageSchedule } from "./slides/Capstone";
import { CheckSkills, CheckProjects, CheckConnectors, CheckTools, CheckHandoff, CheckSafe } from "./slides/Checks";
import { WhichOne, QuickRef, Glossary, Done } from "./slides/Wrap";

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What 201 covers, and the words from 101 you'll build on.",
    slides: [
      { id: "welcome", title: "Welcome", Component: Welcome },
      { id: "words", title: "Twelve words for building", Component: Words },
    ],
  },
  {
    id: "skills",
    num: "1",
    title: "Skills in depth",
    blurb: "Write a Skill other people can run, test it, fix it and share it.",
    slides: [
      { id: "hands", title: "Someone else's hands", Component: OtherHands },
      { id: "write", title: "Write it for others", Component: WriteForOthers },
      { id: "test", title: "Three test cases", Component: TestCases },
      { id: "fix", title: "Fix what the test found", Component: FixIt },
      { id: "share", title: "Share it", Component: ShareSkill },
      { id: "breaks", title: "When it breaks", Component: WhenItBreaks },
      { id: "check", title: "Your turn", Component: CheckSkills },
    ],
  },
  {
    id: "projects",
    num: "2",
    title: "Team Projects",
    blurb: "Shared instructions and files a newcomer can rely on.",
    slides: [
      { id: "ours", title: "My Project, our Project", Component: OurProject },
      { id: "instructions", title: "Instructions for a team", Component: TeamInstructions },
      { id: "files", title: "What goes in", Component: InOrOut },
      { id: "share", title: "Who can change it", Component: WhoCan },
      { id: "test", title: "Test it with a newcomer", Component: TestProject },
      { id: "check", title: "Your turn", Component: CheckProjects },
    ],
  },
  {
    id: "connectors",
    num: "3",
    title: "Connectors",
    blurb: "What they reach, whose access they use, and which ones a job needs.",
    slides: [
      { id: "reach", title: "What a connector reaches", Component: Reach },
      { id: "people", title: "Different people, different answers", Component: SameConnector },
      { id: "act", title: "Reading versus acting", Component: ReadAct },
      { id: "pick", title: "Only what the job needs", Component: PickConnectors },
      { id: "check", title: "Your turn", Component: CheckConnectors },
    ],
  },
  {
    id: "tools",
    num: "4",
    title: "Artifacts as team tools",
    blurb: "Calculators and trackers the team opens from a link, and the data they keep.",
    slides: [
      { id: "tool", title: "When a tool beats an answer", Component: ToolNotAnswer },
      { id: "build", title: "Build it for others", Component: BuildForOthers },
      { id: "data", title: "Tools that keep data", Component: KeepData },
      { id: "ai", title: "Tools that ask Claude", Component: CallClaude },
      { id: "share", title: "Share with the right role", Component: ShareTool },
      { id: "check", title: "Your turn", Component: CheckTools },
    ],
  },
  {
    id: "handoff",
    num: "5",
    title: "Hand-offs and schedules",
    blurb: "Hand Claude a task on files, choose its stops, and put it on a timetable.",
    slides: [
      { id: "task", title: "A question or a task", Component: AskOrHand },
      { id: "brief", title: "Folder, goal and limits", Component: FolderGoal },
      { id: "steer", title: "Steer the plan", Component: Steer },
      { id: "stops", title: "Where it stops", Component: ReviewPoints },
      { id: "schedule", title: "Put it on a schedule", Component: Schedule },
      { id: "check", title: "Your turn", Component: CheckHandoff },
    ],
  },
  {
    id: "safe",
    num: "6",
    title: "Keeping shared tools safe",
    blurb: "Owners, versions, careful rollout, and retiring what nobody uses.",
    slides: [
      { id: "owners", title: "One owner per piece", Component: Owners },
      { id: "versions", title: "Versions people can trust", Component: Versions },
      { id: "rings", title: "Roll out in rings", Component: Rings },
      { id: "never", title: "What never goes in", Component: NeverIn },
      { id: "retire", title: "Retire what nobody uses", Component: Retire },
      { id: "check", title: "Your turn", Component: CheckSafe },
    ],
  },
  {
    id: "capstone",
    num: "7",
    title: "Capstone",
    blurb: "One team process, from a prompt to a Skill to a scheduled run.",
    slides: [
      { id: "map", title: "Map the process", Component: MapProcess },
      { id: "prompt", title: "Stage 1: the prompt", Component: StagePrompt },
      { id: "skill", title: "Stage 2: the Skill", Component: StageSkill },
      { id: "schedule", title: "Stage 3: the schedule", Component: StageSchedule },
    ],
  },
  {
    id: "wrap",
    num: "8",
    title: "Wrap-up",
    blurb: "Six cases to think through, a quick-reference card and a glossary.",
    slides: [
      { id: "which", title: "Which would you build?", Component: WhichOne },
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "glossary", title: "Glossary", Component: Glossary },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];

export const BRAND = { name: "Claude 201", storage: "c201" };
