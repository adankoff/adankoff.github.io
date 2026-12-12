import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Win } from "../components/Win";
import { Reply, Thread, You } from "../components/Chat";
import u from "./slides.module.css";
import t from "./t.module.css";
import h from "./Handoff.module.css";

const PLAN = ["Read the 40 invoices in the folder", "Match each one to its PO in po-export.xlsx", "Build the reconciliation sheet", "List the exceptions and stop for review", "Write the one-page exceptions memo"];

/* ---------------- 5.1 Ask, or hand over a task ---------------- */

export function AskOrHand() {
  const [mode, setMode] = useState<"ask" | "task">("task");
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (mode !== "task") return;
    setStep(0);
    const id = window.setInterval(() => setStep((s) => (s >= PLAN.length ? s : s + 1)), 650);
    return () => window.clearInterval(id);
  }, [mode]);
  return (
    <div>
      <Head title="Ask a question, or hand over a task" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={mode === "ask"} onClick={() => setMode("ask")}>
          <Icon name="chat" size={15} /> A question
        </button>
        <button type="button" aria-pressed={mode === "task"} onClick={() => setMode("task")}>
          <Icon name="folder" size={15} /> A task on files
        </button>
      </div>
      <div className={`${u.split} ${t.fixed}`}>
        {mode === "ask" ? (
          <Thread title="Same conversation">
            <You>Is Harbor Fleet allowed to bill a fuel surcharge?</You>
            <Reply version="ask">
              <p>Yes, up to 6% when diesel is above $4.50 a gallon (§5.4).</p>
            </Reply>
          </Thread>
        ) : (
          <Win title="Same conversation · Harbor Fleet / November" icon="folder">
            <p className={h.ask}>“Match November's Harbor Fleet invoices to our POs, build a reconciliation sheet and list the exceptions.”</p>
            <ol className={t.flow}>
              {PLAN.map((p, i) => (
                <li key={p} data-state={i < step ? "done" : i === step ? "now" : undefined}>
                  <span className={t.num}>{i < step ? <Icon name="check" size={12} stroke={2.4} /> : i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
            <div className={h.out} data-ready={step >= PLAN.length || undefined}>
              <Icon name="table" size={16} /> Harbor Fleet Nov reconciliation.xlsx
              <span>{step >= PLAN.length ? "Ready" : "Working…"}</span>
            </div>
          </Win>
        )}
        <div className={t.panel}>
          <span className={u.detailKicker}>{mode === "ask" ? "A question" : "A task"}</span>
          <p className={t.big}>
            {mode === "ask"
              ? "You ask, Claude answers, you steer each turn."
              : "Claude makes a plan, works through the files step by step, and hands back finished files."}
          </p>
          <p className={t.small} style={{ marginTop: "auto" }}>
            Both happen in the same conversation now. If your app still shows separate Chat and Cowork options, you're on the older layout; the task runs in Cowork.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5.2 Folder, goal, limits ---------------- */

const TASK_PROMPT =
  "[[src:In this folder are November's Harbor Fleet invoices and our PO export.]] [[task:Match each invoice to its PO and build a spreadsheet: invoice, PO, amount, difference, status.]] [[out:Then write a one-page exceptions memo.]] [[chk:Don't change or delete the original files. Stop and show me the exceptions before you write the memo.]]";

const BRIEF: { id: string; label: string; body: string }[] = [
  { id: "src", label: "The files", body: "Give it the one folder it needs. In the desktop app you choose which folders Claude may use." },
  { id: "task", label: "The goal", body: "What finished looks like: the columns, the file type." },
  { id: "out", label: "What comes back", body: "Name every file you expect at the end." },
  { id: "chk", label: "Limits and stops", body: "What it must not touch, and where it waits for you." },
];

export function FolderGoal() {
  const [on, setOn] = useState("chk");
  const b = BRIEF.find((x) => x.id === on)!;
  return (
    <div>
      <Head title="Give it a folder, a goal and limits" />
      <div className={`${u.split} ${t.fixedS}`}>
        <div className={t.col}>
          <div className={h.folderBar}>
            <Icon name="folder" size={16} /> Harbor Fleet / November
            <span className={t.small}>41 files · allowed for Claude</span>
          </div>
          <Prompt text={TASK_PROMPT} label="The task" />
          <div className={t.callout}>
            <Icon name="shield" size={16} />
            <span>By default Claude asks before permanently deleting anything in a folder you've connected.</span>
          </div>
        </div>
        <div className={t.col}>
          {BRIEF.map((x) => (
            <button key={x.id} type="button" className={`${t.opt} ${h.briefPart}`} data-part={x.id} aria-pressed={on === x.id} onClick={() => setOn(x.id)}>
              <span>
                <span className={t.optTitle}>{x.label}</span>
                {on === x.id && <span className={t.optBody}>{b.body}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <TryIt items={[{ label: "Hand over a file task", text: TASK_PROMPT.replace(/\[\[\w+:([^\]]*)\]\]/g, "$1") }]} />
    </div>
  );
}

/* ---------------- 5.3 Watch the plan, steer it ---------------- */

export function Steer() {
  const [steered, setSteered] = useState(false);
  const plan = steered ? [PLAN[0], PLAN[1], "Set credit notes aside in their own tab", PLAN[2], PLAN[3], PLAN[4]] : PLAN;
  return (
    <div>
      <Head title="Watch the plan, and steer it early" />
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="Claude's plan" icon="folder">
          <ol className={t.flow}>
            {plan.map((p, i) => (
              <motion.li key={p} layout data-state={i < 2 ? "done" : i === 2 ? "now" : undefined} data-changed={(steered && i === 2) || undefined}>
                <span className={t.num}>{i < 2 ? <Icon name="check" size={12} stroke={2.4} /> : i + 1}</span>
                {p}
                {steered && i === 2 && (
                  <span className={t.tag} data-tone="ok" style={{ marginLeft: "auto" }}>
                    your change
                  </span>
                )}
              </motion.li>
            ))}
          </ol>
        </Win>
        <div className={t.col}>
          <div className={t.panel}>
            <span className={u.detailKicker}>While it works</span>
            <p className={t.big}>Three of the invoices are credit notes. Matching them to POs would show false differences.</p>
          </div>
          <button type="button" className={t.opt} aria-pressed={steered} onClick={() => setSteered((s) => !s)}>
            <Icon name="chat" size={16} />
            <span>
              <span className={t.optTitle}>Send while it works</span>
              <span className={t.optBody}>“Skip the credit notes. List them in their own tab.”</span>
            </span>
          </button>
          <p className={t.small}>A one-line steer at step 3 saves re-running the whole task at step 5.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5.4 Review points ---------------- */

const ACTS: { act: string; risky: boolean }[] = [
  { act: "Read invoices in the folder", risky: false },
  { act: "Create the reconciliation sheet", risky: false },
  { act: "Overwrite last month's sheet", risky: true },
  { act: "Send the memo to Harbor Fleet", risky: true },
];

export function ReviewPoints() {
  const [mode, setMode] = useState<"auto" | "manual">("auto");
  return (
    <div>
      <Head title="Decide where it stops for a person" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={mode === "auto"} onClick={() => setMode("auto")}>
          Automatically approve
        </button>
        <button type="button" aria-pressed={mode === "manual"} onClick={() => setMode("manual")}>
          Manually approve
        </button>
      </div>
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="What happens at each action" icon="shield">
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Action</th>
                <th>Claude…</th>
              </tr>
            </thead>
            <tbody>
              {ACTS.map((a) => {
                const stops = mode === "manual" || a.risky;
                return (
                  <tr key={a.act} data-pick={stops || undefined}>
                    <td>{a.act}</td>
                    <td>
                      <span className={t.tag} data-tone={stops ? "accent" : "ok"}>
                        {stops ? (a.risky && mode === "auto" ? "stops: your instruction" : "asks you first") : "goes ahead"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={t.small} style={{ marginTop: "var(--s-3)" }}>
            {mode === "auto" ? "Routine steps run on their own. The two risky ones stop because the task says so." : "Every action waits for you. Safe, and slow for a 40-file job."}
          </p>
        </Win>
        <div className={t.panel}>
          <span className={u.detailKicker}>Review points</span>
          <p className={t.big}>Write the stops into the task itself: “Stop before you overwrite anything. Never send; give me the draft.”</p>
          <p className={t.small} style={{ marginTop: "auto" }}>
            The approval switch is at the bottom of the message box. Your admin decides whether Automatically approve is allowed.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5.5 Put it on a schedule ---------------- */

const FREQ = ["Hourly", "Daily", "Weekdays", "Weekly", "Manually"];

export function Schedule() {
  const [freq, setFreq] = useState("Weekly");
  const [local, setLocal] = useState(false);
  const [ran, setRan] = useState(false);
  return (
    <div>
      <Head title="Put it on a schedule" />
      <div className={`${u.split} ${t.fixed}`}>
        <Win title="Scheduled · New task" icon="clock" foot="Illustrative drawing. Scheduled tasks are on paid plans; an owner can turn them off.">
          <div className={h.form}>
            <label className={t.field}>
              <span>Name</span>
              <span className={t.input}>Monday late-delivery check</span>
            </label>
            <label className={t.field}>
              <span>Prompt</span>
              <span className={t.input} style={{ minHeight: 58 }}>
                List last week's loads that arrived 2+ hours late, per vendor, with the credit each is due. Draft the claims. Don't send anything.
              </span>
            </label>
            <div className={t.field}>
              <span>Frequency</span>
              <div className={h.freq}>
                {FREQ.map((f) => (
                  <button key={f} type="button" className={t.mbtn} aria-pressed={freq === f} onClick={() => setFreq(f)}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className={h.where}>
              <button type="button" className={t.mbtn} aria-pressed={!local} onClick={() => setLocal(false)}>
                <Icon name="globe" size={14} /> Runs in the cloud
              </button>
              <button type="button" className={t.mbtn} aria-pressed={local} onClick={() => setLocal(true)}>
                <Icon name="folder" size={14} /> Uses a folder on this computer
              </button>
            </div>
            <button type="button" className={t.mbtn} data-primary aria-pressed={false} onClick={() => setRan(true)} style={{ alignSelf: "flex-start" }}>
              <Icon name="play" size={14} /> Run now
            </button>
          </div>
        </Win>
        <div className={t.col}>
          <div className={t.panel}>
            <span className={u.detailKicker}>{freq} · {local ? "this computer" : "cloud"}</span>
            <p>
              {local
                ? "Choosing a local folder means it runs only while this computer is awake and the desktop app is open."
                : "It runs with your laptop closed, using your connectors and files in your account."}
            </p>
          </div>
          <div className={h.runs}>
            <span className={t.label}>Runs</span>
            <AnimatePresence>
              {ran && (
                <motion.div className={h.run} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <Icon name="check" size={14} /> Just now · 3 claims drafted, waiting for Tom
                </motion.div>
              )}
            </AnimatePresence>
            <div className={h.run}>
              <Icon name="check" size={14} /> Mon Nov 30, 7:00 · 2 claims drafted
            </div>
            <div className={h.run}>
              <Icon name="check" size={14} /> Mon Nov 23, 7:00 · no late loads
            </div>
          </div>
          <p className={t.small}>A scheduled run has nobody watching. Keep sending, paying and deleting out of it.</p>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Ask for a scheduled task",
            text: "Every Monday at 7:00 AM, list last week's loads that arrived 2+ hours late, per vendor, with the credit each is due. Draft the claims for Tom to review. Don't send anything.",
          },
        ]}
      />
    </div>
  );
}
