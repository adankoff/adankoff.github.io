import { useState } from "react";
import { Head, TryIt } from "../components/Kit";
import c from "./Checks.module.css";

/* Every content module ends with "Your turn": a short exercise, two quick questions and a prompt. */

type CheckQ = { q: string; opts: string[]; a: number; why: string };

function CheckQuestion({ q }: { q: CheckQ }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className={c.cpQ}>
      <p>{q.q}</p>
      <div className={c.cpOpts}>
        {q.opts.map((o, j) => (
          <button key={o} type="button" aria-pressed={pick === j} disabled={pick !== null} data-res={pick === null ? undefined : j === q.a ? "ok" : j === pick ? "bad" : undefined} onClick={() => setPick(j)}>
            {o}
          </button>
        ))}
      </div>
      <p className={c.cpWhy}>{pick !== null && (pick === q.a ? "Right. " : "Not quite. ") + q.why}</p>
    </div>
  );
}

function checkpoint(task: { title: string; steps: string[]; prompt: string }, qs: CheckQ[]) {
  return function Checkpoint() {
    const [done, setDone] = useState<number[]>([]);
    return (
      <div>
        <Head title={`Your turn: ${task.title}`} />
        <div className={c.cp}>
          <div className={c.cpTask}>
            <span className={c.label}>Try it with your team</span>
            <ol>
              {task.steps.map((st, i) => (
                <li key={st}>
                  <label>
                    <input type="checkbox" checked={done.includes(i)} onChange={() => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))} />
                    <span>{st}</span>
                  </label>
                </li>
              ))}
            </ol>
          </div>
          <div className={c.cpQs}>
            <span className={c.label}>Quick check</span>
            {qs.map((q) => (
              <CheckQuestion key={q.q} q={q} />
            ))}
          </div>
        </div>
        <TryIt items={[{ label: task.title[0].toUpperCase() + task.title.slice(1), text: task.prompt }]} />
      </div>
    );
  };
}

export const CheckStrategy = checkpoint(
  {
    title: "map one team's tasks",
    steps: ["List ten tasks one team does every week.", "Place each on how often it happens and how easy it is to check.", "Pick two from the “start here” corner."],
    prompt: "Here are ten tasks my [team] does: [list]. For each, estimate how often it happens and how quickly a person could check Claude's result. Then sort them into start here, pilot with review, let people try, and leave for later.",
  },
  [
    { q: "A task happens daily, but errors are hard to spot. What do you do?", opts: ["Leave it for later", "Pilot it with a named reviewer", "Let people try it alone"], a: 1, why: "The payoff is big, so pilot it with a reviewer and a sample check." },
    { q: "Which is a reason to leave a task out for now?", opts: ["It takes an hour each time", "The law reserves the decision for a person", "Three teams do it"], a: 1, why: "Credit, hiring, medical and legal calls stay with people." },
  ],
);

export const CheckUseCases = checkpoint(
  {
    title: "run three ideas through intake",
    steps: ["Collect three ideas from one team.", "Fill in the intake form for each.", "Score them and pick one to pilot."],
    prompt: "Turn these three ideas into intake entries with task, team, how often, minutes per task, how a person checks it, data class and owner: [ideas]. Flag any field I still need to find out.",
  },
  [
    { q: "An idea reads “use AI for marketing”. What's missing?", opts: ["A budget", "A named task and the team that does it", "A vendor"], a: 1, why: "Without a real task and team, it can't be scored." },
    { q: "Which intake field drives value the most?", opts: ["How often the task happens", "Which tool it uses", "Who suggested it"], a: 0, why: "Volume multiplies every minute saved. Ask for a count." },
  ],
);

export const CheckGovernance = checkpoint(
  {
    title: "draft the one-page policy",
    steps: ["Write the rule on which accounts staff may use.", "Sort five real documents into data classes.", "Name who signs off on each review tier."],
    prompt: "Draft a one-page AI use policy for [company] with these parts: approved accounts, data classes with examples, human review by risk, decisions people keep, and how to report a problem. Plain words, one line per rule.",
  },
  [
    { q: "Employee sick-leave notes belong in which class?", opts: ["Internal", "Confidential", "Restricted"], a: 2, why: "Health data about staff is the most sensitive class." },
    { q: "A reply goes to many customers. Which review tier?", opts: ["Self-check", "Second reader", "Person decides"], a: 1, why: "Anything customers or many staff see gets a second reader." },
  ],
);

export const CheckAdmin = checkpoint(
  {
    title: "plan the admin setup",
    steps: ["List the directory groups that will use Claude.", "Map each group to a Claude role.", "Write which features are on at launch and which wait."],
    prompt: "Help me plan our Claude admin setup. Our identity provider is [name] and these groups will use it: [groups]. Propose the role for each group, the launch order for features, and the questions I should answer before I turn on single sign-on.",
  },
  [
    { q: "What do you do before turning on single sign-on?", opts: ["Verify your domain with a DNS record", "Invite every user by email", "Buy extra seats"], a: 0, why: "A TXT record proves you own the domain." },
    { q: "Who should hold the Primary Owner role?", opts: ["The newest admin", "A shared service account", "Every department head"], a: 1, why: "There's only one, and a shared account doesn't leave with a person." },
  ],
);

export const CheckSecurity = checkpoint(
  {
    title: "rehearse an incident",
    steps: ["Pick one scenario, such as a connector that sent a file outside.", "Walk through contain, evidence, assess and fix.", "Note which step you couldn't do today."],
    prompt: "Run a 20-minute tabletop exercise with me. Scenario: [what went wrong]. Ask me what I'd do at each step: contain, collect evidence, assess impact, fix the cause. Point out any gap in my answers.",
  },
  [
    { q: "A connector sent a file outside the company. First move?", opts: ["Delete the chats", "Turn off the connector and keep the evidence", "Email all staff"], a: 1, why: "Stop it spreading, and delete nothing until you've collected the evidence." },
    { q: "Where does the evidence come from?", opts: ["The audit log export", "Asking Claude what happened", "Staff memory"], a: 0, why: "Export the audit log, then write down the timeline." },
  ],
);

export const CheckMeasure = checkpoint(
  {
    title: "set a baseline",
    steps: ["Pick one task from your pilot.", "Time it five times the way it's done today.", "Write the average down before anyone uses Claude for it."],
    prompt: "I'm about to pilot Claude on [task]. Design a simple two-week baseline: what to time, how many samples, how to record quality, and a one-line report I can repeat after the pilot.",
  },
  [
    { q: "Weekly active seats are high. What does that show?", opts: ["People are using it", "It saves time", "The work is better"], a: 0, why: "Usage is the first rung. Time and quality need their own numbers." },
    { q: "6 minutes saved on 500 tasks a month is about…", opts: ["5 hours", "50 hours", "500 hours"], a: 1, why: "3,000 minutes is 50 hours a month." },
  ],
);

export const CheckChange = checkpoint(
  {
    title: "plan the first month",
    steps: ["Name the champions for one department.", "Book office hours for the first four weeks.", "Pick two teams to show one task, before and after."],
    prompt: "Help me plan the first month of our Claude rollout for [department]: champions and their time, an office-hours schedule, a show-and-tell agenda, and the one email IT sends each month.",
  },
  [
    { q: "How often should office hours run at first?", opts: ["Once a month", "Twice a week, then weekly", "Only on request"], a: 1, why: "Twice a week for the first 30 to 60 days, then weekly." },
    { q: "What recruits the most new users?", opts: ["A long policy email", "Two teams showing one task, before and after", "A usage leaderboard"], a: 1, why: "Colleagues showing real work convince people fastest." },
  ],
);
