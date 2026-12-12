import type { SectionDef } from "./deck";
import { Welcome, Roles as RoleMap } from "./slides/Start";
import { Payoff, Traps, Value, Goals } from "./slides/Strategy";
import { Intake, Score, Pipeline, Charter, Decide } from "./slides/UseCases";
import { Policy, DataClasses, Review, Approvals } from "./slides/Governance";
import { Plan, Identity, Roles, Capabilities, Connectors, DataSettings } from "./slides/Admin";
import { DataFlow, Injection, Vendor, Incident } from "./slides/Security";
import { Baseline, Ladder, Dashboard, TimeSaved } from "./slides/Measure";
import { Champions, Plan90, Paths, Worries, Rhythm } from "./slides/Change";
import { Brief, Build, ReviewPlan } from "./slides/Capstone";
import { Quiz, QuickRef, Done } from "./slides/Wrap";
import { CheckStrategy, CheckUseCases, CheckGovernance, CheckAdmin, CheckSecurity, CheckMeasure, CheckChange } from "./slides/Checks";

export const BRAND = { name: "Claude 401", storage: "c401" };

export const SECTIONS: SectionDef[] = [
  {
    id: "start",
    num: "0",
    title: "Start here",
    blurb: "What the course covers and who does what in a rollout.",
    slides: [
      { id: "welcome", title: "Welcome", Component: Welcome },
      { id: "roles", title: "Who does what", Component: RoleMap },
    ],
  },
  {
    id: "strategy",
    num: "1",
    title: "Strategy",
    blurb: "Where AI pays off, where it doesn't, and goals you can check.",
    slides: [
      { id: "payoff", title: "Where AI pays off", Component: Payoff },
      { id: "traps", title: "Where it doesn't, yet", Component: Traps },
      { id: "value", title: "Three kinds of value", Component: Value },
      { id: "goals", title: "Goals you can check", Component: Goals },
      { id: "check", title: "Your turn", Component: CheckStrategy },
    ],
  },
  {
    id: "usecases",
    num: "2",
    title: "Use cases",
    blurb: "Collect ideas, score them, pilot the best and decide what scales.",
    slides: [
      { id: "intake", title: "One short intake form", Component: Intake },
      { id: "score", title: "Score every idea", Component: Score },
      { id: "pipeline", title: "Idea to rollout", Component: Pipeline },
      { id: "charter", title: "A pilot charter", Component: Charter },
      { id: "decide", title: "Scale, fix or stop", Component: Decide },
      { id: "check", title: "Your turn", Component: CheckUseCases },
    ],
  },
  {
    id: "governance",
    num: "3",
    title: "Governance",
    blurb: "A one-page policy, data classes, human review and clear approvals.",
    slides: [
      { id: "policy", title: "A one-page policy", Component: Policy },
      { id: "data", title: "Data classes", Component: DataClasses },
      { id: "review", title: "Human review by risk", Component: Review },
      { id: "approvals", title: "Who approves what", Component: Approvals },
      { id: "check", title: "Your turn", Component: CheckGovernance },
    ],
  },
  {
    id: "admin",
    num: "4",
    title: "Admin setup",
    blurb: "Plans, identity, roles, features, connectors, retention and audit.",
    slides: [
      { id: "plan", title: "Team or Enterprise", Component: Plan },
      { id: "identity", title: "Identity first", Component: Identity },
      { id: "roles", title: "Roles", Component: Roles },
      { id: "features", title: "Features in stages", Component: Capabilities },
      { id: "connectors", title: "Connectors", Component: Connectors },
      { id: "data", title: "Retention, audit, spend", Component: DataSettings },
      { id: "check", title: "Your turn", Component: CheckAdmin },
    ],
  },
  {
    id: "security",
    num: "5",
    title: "Security and risk",
    blurb: "Data flow, prompt injection, the vendor review and incidents.",
    slides: [
      { id: "flow", title: "Follow the data", Component: DataFlow },
      { id: "injection", title: "Prompt injection", Component: Injection },
      { id: "vendor", title: "The vendor review", Component: Vendor },
      { id: "incident", title: "When something goes wrong", Component: Incident },
      { id: "check", title: "Your turn", Component: CheckSecurity },
    ],
  },
  {
    id: "measure",
    num: "6",
    title: "Measuring value",
    blurb: "Baselines, a metric ladder, the dashboard and honest time savings.",
    slides: [
      { id: "baseline", title: "Measure before you start", Component: Baseline },
      { id: "ladder", title: "Four layers of metrics", Component: Ladder },
      { id: "dashboard", title: "The usage dashboard", Component: Dashboard },
      { id: "time", title: "Time saved, honestly", Component: TimeSaved },
      { id: "check", title: "Your turn", Component: CheckMeasure },
    ],
  },
  {
    id: "change",
    num: "7",
    title: "Change and training",
    blurb: "Champions, the first 90 days, training paths and keeping skills current.",
    slides: [
      { id: "champions", title: "Champions network", Component: Champions },
      { id: "plan", title: "The first 90 days", Component: Plan90 },
      { id: "paths", title: "Training paths", Component: Paths },
      { id: "worries", title: "Answer the worries", Component: Worries },
      { id: "rhythm", title: "Keep skills current", Component: Rhythm },
      { id: "check", title: "Your turn", Component: CheckChange },
    ],
  },
  {
    id: "capstone",
    num: "8",
    title: "Capstone",
    blurb: "Plan the rollout at a fictional insurance broker, on one page.",
    slides: [
      { id: "brief", title: "The brief", Component: Brief },
      { id: "build", title: "Build the plan", Component: Build },
      { id: "review", title: "Review the plan", Component: ReviewPlan },
    ],
  },
  {
    id: "wrap",
    num: "9",
    title: "Wrap-up",
    blurb: "A quiz and a quick reference to keep.",
    slides: [
      { id: "quiz", title: "Quiz", Component: Quiz },
      { id: "reference", title: "Quick reference", Component: QuickRef },
      { id: "done", title: "Done", Component: Done },
    ],
  },
];
