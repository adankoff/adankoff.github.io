import { useState } from "react";
import { Head, TryIt } from "../components/Kit";
import t from "./t.module.css";
import c from "./Checks.module.css";

/* ================= End of every module: your turn, then a quick check ================= */

type CheckQ = { q: string; opts: string[]; a: number; why: string };

function CheckQuestion({ q }: { q: CheckQ }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className={c.cpQ}>
      <p>{q.q}</p>
      <div className={c.cpOpts}>
        {q.opts.map((o, j) => (
          <button key={o} type="button" disabled={pick !== null} data-res={pick === null ? undefined : j === q.a ? "ok" : j === pick ? "bad" : undefined} onClick={() => setPick(j)}>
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
            <span className={t.label}>Try it in Claude</span>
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
            <span className={t.label}>Quick check</span>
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

export const CheckSkills = checkpoint(
  {
    title: "write a Skill a colleague can run",
    steps: [
      "Pick a task you explain to colleagues more than once a month.",
      "Paste the prompt below and answer Claude's questions.",
      "Run the draft on its three test cases and fix what fails.",
    ],
    prompt:
      "Help me write a Skill for (task) that a colleague could run without asking me anything. First ask me what a good result looks like, what inputs it gets and when it should stop and ask. Then write the Skill and three test cases: a normal one, an unusual one and one it should refuse.",
  },
  [
    { q: "A colleague's run of your Skill came back in the wrong format. First move?", opts: ["Tell them to phrase it better", "Add their case to your tests and fix the Skill", "Stop sharing it"], a: 1, why: "A failure someone else hit is a test case you didn't have." },
    { q: "Which test case teaches you the most?", opts: ["An input it should refuse or flag", "The example you wrote it from", "A longer copy of the first one"], a: 0, why: "Odd inputs show where the instructions are vague." },
  ],
);

export const CheckProjects = checkpoint(
  {
    title: "set up a team Project",
    steps: [
      "Create a Project for one recurring team job.",
      "Write its instructions with the prompt below, and add only the files that job needs.",
      "Ask it three questions a newcomer would ask, and fix any wrong answer.",
    ],
    prompt:
      "I'm setting up a shared Project for my team's (job). Draft Project instructions that say who uses it, what it's for, which files to trust first, and what to do when the files don't answer a question.",
  },
  [
    { q: "Who should get Can edit on a team Project?", opts: ["Everyone on the team", "Nobody", "The one or two people who maintain it"], a: 2, why: "Everyone else gets Can view, so the instructions stay stable." },
    { q: "Last year's price list sits in the Project next to this year's. What happens?", opts: ["Claude always picks the newer one", "Claude may quote either", "Claude ignores both"], a: 1, why: "Take old files out. Claude can't tell which one the team trusts." },
  ],
);

export const CheckConnectors = checkpoint(
  {
    title: "check what a connector reaches",
    steps: [
      "Open your connectors list and note which ones are on.",
      "Turn off any that this job doesn't need.",
      "Run the prompt below and open every source it names.",
    ],
    prompt:
      "Using only my connected (tool), find the three most recent items about (topic). For each, give the source and date, and tell me if there was anything you couldn't open.",
  },
  [
    { q: "Two colleagues ask the same question through the same connector and get different answers. Why?", opts: ["Each one sees what their own account can open", "The connector is broken", "Claude guessed"], a: 0, why: "A connector uses the access of whoever is signed in." },
    { q: "Which setting fits a tool that sends email?", opts: ["Always allow", "Needs approval", "Blocked for everyone"], a: 1, why: "Anything that reaches other people should wait for a person to approve it." },
  ],
);

export const CheckTools = checkpoint(
  {
    title: "build a small team tool",
    steps: [
      "Pick a calculation or checklist your team redoes by hand.",
      "Ask for the Artifact with the prompt below.",
      "Try it on a real case, then share it with one colleague.",
    ],
    prompt:
      "Build an Artifact my team can use to (task). Inputs: (list them). Show the result and how it was worked out. Put the inputs on the left, the result on the right, and one line at the top on how to use it.",
  },
  [
    { q: "A tracker should show every teammate's entries. Which storage does it need?", opts: ["None", "Personal storage", "Shared storage"], a: 2, why: "Personal storage is separate for each user. Shared storage is the same for everyone." },
    { q: "Which role lets a colleague leave notes without changing the tool?", opts: ["Viewer", "Commenter", "Editor"], a: 1, why: "A Commenter uses it and leaves comments. Only an Editor changes the tool." },
  ],
);

export const CheckHandoff = checkpoint(
  {
    title: "hand off a task on files",
    steps: [
      "Pick a folder of files for a job you do every week.",
      "Paste the prompt below with the folder, goal and limits filled in.",
      "Read the plan before it starts, and change one step.",
    ],
    prompt:
      "Work in the folder (name). Goal: (what done looks like). Limits: don't delete or send anything, and ask me before changing a file outside this folder. Show me your plan before you start.",
  },
  [
    { q: "Where should a hand-off stop for a person?", opts: ["After every file", "Before anything that sends, deletes or spends", "Nowhere"], a: 1, why: "Stop where a mistake is hard to undo." },
    { q: "A weekly scheduled report runs while its owner is on leave. What should it do with doubts?", opts: ["List them in the report", "Guess and send", "Skip that week"], a: 0, why: "A scheduled run has nobody to ask, so it writes its doubts down." },
  ],
);

export const CheckSafe = checkpoint(
  {
    title: "audit one shared tool",
    steps: [
      "Pick one Skill, Project or Artifact your team shares.",
      "Run the prompt below with its details filled in.",
      "Name an owner and a review date, or mark it for retirement.",
    ],
    prompt:
      "My team shares this tool: (what it is, who uses it, when it last changed). Check it for a named owner, a version we can go back to, anything that should never be in it such as passwords or personal data, and signs that nobody uses it any more.",
  },
  [
    { q: "A new version of a shared Skill is ready. Who gets it first?", opts: ["The whole company", "A small group of testers", "Only the owner"], a: 1, why: "Roll out in rings so a mistake reaches a few people first." },
    { q: "Which of these never goes in a shared Project file?", opts: ["A price list", "A style guide", "A shared account password"], a: 2, why: "Passwords belong in a password manager, never in a file Claude reads." },
  ],
);
