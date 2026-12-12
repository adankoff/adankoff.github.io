import type { SectionDef } from "./deck";
import { Welcome, Words } from "./slides/Start";
import { AnswerAct, Loop, Tools, Permissions, Trust } from "./slides/Agent";
import { StartTask, EditPlan, Approvals, LongTasks, Schedule } from "./slides/Cowork";
import { InTab, Sites, PageInjection, GoodJobs } from "./slides/Chrome";
import { WhatServer, RemoteLocal, AddConnector, ToolPerms } from "./slides/Mcp";
import { WhereCode, FirstTask, CodeModes, Review, ProjectSetup } from "./slides/Code";
import { BuildOrUse, ToolCall, AgentSdk } from "./slides/Api";
import { DoneWhen, Eval, Transcript, Failures, Injection } from "./slides/Test";
import { Design, Checks, RunWatch } from "./slides/Capstone";
import { WhichTool, QuickRef, Done } from "./slides/Wrap";
import { CheckAgent, CheckCowork, CheckChrome, CheckMcp, CheckCode, CheckApi, CheckTest } from "./slides/Checkpoint";

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What this course covers, and nine words you'll need.",
    slides: [
      { id: "welcome", title: "Welcome", Component: Welcome },
      { id: "words", title: "Nine words to know", Component: Words },
    ],
  },
  {
    id: "agents",
    num: "1",
    title: "How an agent works",
    blurb: "The loop, the tools, the permissions, and when to trust the result.",
    slides: [
      { id: "act", title: "Answer or act", Component: AnswerAct },
      { id: "loop", title: "The agent loop", Component: Loop },
      { id: "tools", title: "Tools", Component: Tools },
      { id: "permissions", title: "Permissions", Component: Permissions },
      { id: "trust", title: "When to trust it", Component: Trust },
      { id: "yourturn", title: "Your turn", Component: CheckAgent },
    ],
  },
  {
    id: "cowork",
    num: "2",
    title: "Cowork in depth",
    blurb: "Folders, plans, approvals, long tasks and schedules.",
    slides: [
      { id: "start", title: "Start a task", Component: StartTask },
      { id: "plan", title: "Fix the plan", Component: EditPlan },
      { id: "approvals", title: "Answer approvals", Component: Approvals },
      { id: "long", title: "Long tasks", Component: LongTasks },
      { id: "schedule", title: "Put it on a schedule", Component: Schedule },
      { id: "yourturn", title: "Your turn", Component: CheckCowork },
    ],
  },
  {
    id: "chrome",
    num: "3",
    title: "Claude in Chrome",
    blurb: "Let Claude act on web pages, and keep it on the sites you chose.",
    slides: [
      { id: "tab", title: "It works in your tab", Component: InTab },
      { id: "sites", title: "Modes and sites", Component: Sites },
      { id: "injection", title: "Pages that give orders", Component: PageInjection },
      { id: "jobs", title: "Good and bad jobs", Component: GoodJobs },
      { id: "yourturn", title: "Your turn", Component: CheckChrome },
    ],
  },
  {
    id: "mcp",
    num: "4",
    title: "Connectors and MCP",
    blurb: "What a server is, adding one, and setting each tool's permission.",
    slides: [
      { id: "server", title: "What a server is", Component: WhatServer },
      { id: "remote", title: "Remote or local", Component: RemoteLocal },
      { id: "add", title: "Add a connector", Component: AddConnector },
      { id: "perms", title: "Tool permissions", Component: ToolPerms },
      { id: "yourturn", title: "Your turn", Component: CheckMcp },
    ],
  },
  {
    id: "code",
    num: "5",
    title: "Claude Code",
    blurb: "For analysts and developers: a first task, modes, reviewing changes.",
    slides: [
      { id: "where", title: "Where it runs", Component: WhereCode },
      { id: "first", title: "A first task", Component: FirstTask },
      { id: "modes", title: "Permission modes", Component: CodeModes },
      { id: "review", title: "Review the change", Component: Review },
      { id: "setup", title: "Teach it your project", Component: ProjectSetup },
      { id: "yourturn", title: "Your turn", Component: CheckCode },
    ],
  },
  {
    id: "api",
    num: "6",
    title: "The API and Agent SDK",
    blurb: "When a custom agent beats the app, and what one looks like.",
    slides: [
      { id: "build", title: "App or custom agent", Component: BuildOrUse },
      { id: "toolcall", title: "One tool call", Component: ToolCall },
      { id: "sdk", title: "The Agent SDK", Component: AgentSdk },
      { id: "yourturn", title: "Your turn", Component: CheckApi },
    ],
  },
  {
    id: "testing",
    num: "7",
    title: "Test and watch it",
    blurb: "Success criteria, evals, run logs, failure modes and prompt injection.",
    slides: [
      { id: "done", title: "Define done", Component: DoneWhen },
      { id: "eval", title: "Run an eval", Component: Eval },
      { id: "log", title: "Read the run log", Component: Transcript },
      { id: "fail", title: "How automations fail", Component: Failures },
      { id: "injection", title: "Layers against injection", Component: Injection },
      { id: "yourturn", title: "Your turn", Component: CheckTest },
    ],
  },
  {
    id: "capstone",
    num: "8",
    title: "Capstone",
    blurb: "Design a weekly automation end to end, with its checks.",
    slides: [
      { id: "design", title: "Design it", Component: Design },
      { id: "checks", title: "Add the checks", Component: Checks },
      { id: "run", title: "Run, watch, improve", Component: RunWatch },
    ],
  },
  {
    id: "wrap",
    num: "9",
    title: "Wrap-up",
    blurb: "Which tool when, and a quick-reference card.",
    slides: [
      { id: "which", title: "Which would you use?", Component: WhichTool },
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];

export const BRAND = { name: "Claude 301", storage: "c301" };
