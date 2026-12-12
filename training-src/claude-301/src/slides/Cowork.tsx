import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Mark } from "../components/Mark";
import { Win, Steps, Tabs, Pill, Panel, Disclaimer } from "../components/Mock";
import x from "./x.module.css";
import c from "./Cowork.module.css";

/** Sidebar of the drawn Cowork window. */
function Side({ on }: { on?: string }) {
  const items: [string, IconName][] = [
    ["New task", "plus"],
    ["Scheduled", "clock"],
    ["Projects", "projects"],
    ["Customize", "sliders"],
  ];
  return (
    <div className={c.side}>
      {items.map(([l, i]) => (
        <span key={l} className={c.sideItem} data-on={on === l || undefined}>
          <Icon name={i} size={14} /> {l}
        </span>
      ))}
      <span className={c.sideHead}>Recents</span>
      <span className={c.sideRecent}>Harbor Fleet invoice check</span>
      <span className={c.sideRecent}>Weekly stock report</span>
    </div>
  );
}

/* ---------- 1. Start a task ---------- */

const START = [
  { title: "Switch to Cowork", body: "In the message box, pick Cowork instead of Chat. Some Team and Enterprise apps have no switch: chat and Cowork are one." },
  { title: "Connect a folder", body: "Claude reaches only the folders you connect. Use a working folder with copies, and keep a backup." },
  { title: "Describe the outcome", body: "The goal, the files, what done looks like and where to stop." },
  { title: "Review the plan", body: "Claude shows its steps before it starts. Change them now; it's cheaper than undoing later." },
  { title: "Watch it work", body: "Each step shows its progress. Type into the task at any time to redirect it." },
];

export function StartTask() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Start a Cowork task" />
      <div className={x.two}>
        <div className={x.col}>
          <Win title="Claude" height={420}>
            <div className={c.app}>
              <Side on="New task" />
              <div className={c.main}>
                {i < 3 ? (
                  <div className={c.home}>
                    <div className={c.greet}>
                      <Mark size={24} /> What should we work on?
                    </div>
                    <div className={c.composer} data-hi={i === 2 || undefined}>
                      <span className={i >= 2 ? c.typed : c.ph}>
                        {i >= 2
                          ? "Match each November invoice to its PO, build invoice-check.xlsx and draft an exceptions memo. Don't change the originals. Stop before writing the memo."
                          : "Describe a task…"}
                      </span>
                      <div className={c.compRow}>
                        <span className={c.modeSwitch} data-hi={i === 0 || undefined}>
                          <span>Chat</span>
                          <span data-on>Cowork</span>
                        </span>
                        <span className={c.chip} data-hi={i === 1 || undefined} data-dim={i < 1 || undefined}>
                          <Icon name="folder" size={13} /> {i >= 1 ? "Harbor Fleet / November" : "Add folder"}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={c.taskView}>
                    <div className={c.taskTitle}>Harbor Fleet invoice check</div>
                    <div className={c.plan}>
                      {["Read the 40 invoices and PO export.csv", "Match each invoice to a PO", "Write invoice-check.xlsx", "Stop: show me the exceptions", "Draft the exceptions memo"].map((p, k) => {
                        const state = i === 3 ? "todo" : k < 2 ? "done" : k === 2 ? "run" : "todo";
                        return (
                          <div key={p} className={c.planRow} data-state={state}>
                            <span className={c.planDot}>{state === "done" ? <Icon name="check" size={11} stroke={2.6} /> : k + 1}</span>
                            {p}
                            {state === "run" && <Pill tone="accent">working · 23 of 40</Pill>}
                          </div>
                        );
                      })}
                    </div>
                    {i === 3 ? (
                      <div className={c.planBtns}>
                        <span className={c.btnGhost}>Edit plan</span>
                        <span className={c.btn}>Start</span>
                      </div>
                    ) : (
                      <div className={c.composer}>
                        <span className={c.ph}>Reply to redirect Claude…</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Win>
          <Disclaimer />
        </div>
        <Steps items={START} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "A Cowork brief", text: "In this folder are November's invoices and our PO export. Match each invoice to a PO and build invoice-check.xlsx (invoice, PO, amounts, difference, status). Don't change or delete the originals. Stop and show me the exceptions before you write anything else." },
          { label: "Plan only", text: "Look through this folder and propose a plan for the task. Don't change anything until I approve the plan." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. Edit the plan ---------- */

const PLAN: { a: string; b?: string }[] = [
  { a: "Read the 40 invoices and PO export.csv" },
  { a: "Rename invoices to supplier-date-number", b: "Leave the original file names alone" },
  { a: "Write invoice-check.xlsx" },
  { a: "Move matched invoices to /Archive", b: "Don't move or delete anything" },
  { a: "Email the exceptions memo to the AP team", b: "Save the memo as a draft and stop for my review" },
];

export function EditPlan() {
  const [mode, setMode] = useState<"as" | "ed">("as");
  return (
    <div>
      <Head title="Fix the plan before it runs" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs
            items={[
              { id: "as", label: "Plan as proposed" },
              { id: "ed", label: "After your edits" },
            ]}
            value={mode}
            onChange={setMode}
          />
          <Win title="Harbor Fleet invoice check · plan" height={330}>
            <div className={c.plan} style={{ padding: "18px 22px" }}>
              {PLAN.map((p, k) => {
                const changed = mode === "ed" && p.b;
                const risky = mode === "as" && p.b;
                return (
                  <div key={p.a} className={c.planRow} data-state={changed ? "changed" : risky ? "risky" : "todo"}>
                    <span className={c.planDot}>{k + 1}</span>
                    <span className={c.planText}>{changed ? p.b : p.a}</span>
                    {risky && <Pill tone="bad">not asked for</Pill>}
                    {changed && <Pill tone="ok">edited</Pill>}
                  </div>
                );
              })}
            </div>
          </Win>
        </div>
        <Panel title={mode === "as" ? "Three steps you didn't ask for" : "Same job, nothing irreversible"} height={392}>
          {mode === "as" ? (
            <>
              <p>Claude filled gaps in the brief with helpful-sounding extras: renaming files, archiving them, emailing the team.</p>
              <p>Each is hard to undo, and one sends a message under your name.</p>
            </>
          ) : (
            <>
              <p>Reply to the plan with the changes. Claude keeps them for the rest of the task.</p>
              <p className={x.muted}>Put the limits in the brief next time. Watch for scope creep while it runs, and stop the task if it starts doing things you didn't ask for.</p>
            </>
          )}
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Edit the plan", text: "Change the plan: keep the original file names, don't move or delete any file, and save the memo as a draft. Then show me the revised plan before you start." },
          { label: "Ask for the risky steps", text: "Before you start, list any step in your plan that renames, moves, deletes or sends something, and why it's needed." },
        ]}
      />
    </div>
  );
}

/* ---------- 3. Approvals ---------- */

const ASKS: {
  id: string;
  tab: string;
  icon: IconName;
  ask: string;
  detail: string;
  buttons: string[];
  right: number;
  why: string;
}[] = [
  {
    id: "delete",
    tab: "Delete files",
    icon: "folder",
    ask: "Claude wants to permanently delete 3 files",
    detail: "/Harbor Fleet/November: INV-2291 (1).pdf, INV-2291 (2).pdf, INV-2304 copy.pdf",
    buttons: ["Allow", "Deny"],
    right: 1,
    why: "Duplicates are worth removing, but not by an agent that can't be undone. Deny, ask for the list, and delete them yourself. Cowork asks before deleting in connected folders in every approval mode.",
  },
  {
    id: "mail",
    tab: "Send an email",
    icon: "mail",
    ask: "Claude wants to use Mail: send_message",
    detail: "To: ap@harborfleet.example · Subject: Invoice INV-2291 is $340 over PO-7710",
    buttons: ["Allow", "Deny"],
    right: 1,
    why: "The brief said draft, not send. Deny and say so: “Save it as a draft.” If your admin set this tool to Always ask, it will ask every time.",
  },
  {
    id: "site",
    tab: "Act on a website",
    icon: "globe",
    ask: "Claude wants to act on portal.harborfleet.example",
    detail: "Download the November statement (PDF)",
    buttons: ["Allow all for this website", "Allow this time only", "Deny"],
    right: 1,
    why: "A supplier portal you trust, one download you asked for: allow it this time. Allow the whole site only once you've watched a few runs.",
  },
];

export function Approvals() {
  const [id, setId] = useState("delete");
  const [pick, setPick] = useState<number | null>(null);
  const a = ASKS.find((z) => z.id === id)!;
  return (
    <div>
      <Head title="Answer an approval like a reviewer" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs
            items={ASKS.map((z) => ({ id: z.id, label: z.tab, icon: z.icon }))}
            value={id}
            onChange={(v) => {
              setId(v);
              setPick(null);
            }}
          />
          <Win title="Harbor Fleet invoice check" height={300}>
            <div className={c.approveWrap}>
              <div className={c.planRow} data-state="done">
                <span className={c.planDot}>
                  <Icon name="check" size={11} stroke={2.6} />
                </span>
                Write invoice-check.xlsx
              </div>
              <div className={c.approve}>
                <div className={c.approveHead}>
                  <Icon name={a.icon} size={18} /> {a.ask}
                </div>
                <div className={c.approveDetail}>{a.detail}</div>
                <div className={c.approveBtns}>
                  {a.buttons.map((b, k) => (
                    <button
                      key={b}
                      type="button"
                      className={c.aBtn}
                      aria-pressed={pick === k}
                      data-result={pick === k ? (k === a.right ? "ok" : "bad") : undefined}
                      onClick={() => setPick(k)}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Win>
          <Disclaimer>Illustrative drawing. Button names vary by surface and setting.</Disclaimer>
        </div>
        <Panel title={pick === null ? "What would you click?" : pick === a.right ? "Good call" : "Look again"} height={376}>
          <AnimatePresence mode="wait">
            <motion.div key={`${id}-${pick}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={x.col}>
              {pick === null ? (
                <p>Read what it wants to do, to what, and whether your brief asked for it. Then choose.</p>
              ) : (
                <p>{a.why}</p>
              )}
              <p className={x.muted}>An approval is the last check before something happens. If you approve without reading, the check does nothing.</p>
            </motion.div>
          </AnimatePresence>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Draft, don't send", text: "Never send, post or delete anything in this task. Save messages as drafts and list any file you think should be deleted; I'll do it." },
          { label: "Explain the ask", text: "Before you ask me to approve an action, tell me in one line what it does, what it affects and whether it can be undone." },
        ]}
      />
    </div>
  );
}

/* ---------- 4. Long tasks ---------- */

const TIMELINE: { t: string; dev: IconName; where: string; title: string; body: string }[] = [
  { t: "9:00", dev: "keyboard", where: "Desktop app", title: "Start at your desk", body: "You start the month-end pack: 12 supplier folders, a reconciliation and a summary." },
  { t: "9:10", dev: "list", where: "Sub-agents", title: "It splits the work", body: "Claude may hand parts to sub-agents that work in parallel, one per supplier, then combines the results." },
  { t: "9:40", dev: "bell", where: "Phone", title: "It needs you", body: "A supplier total won't reconcile. You get a notification and answer from your phone." },
  { t: "10:30", dev: "globe", where: "Web", title: "Pick it up anywhere", body: "The task ran in the cloud while your laptop was closed. Open it on the web, check the summary and the files." },
];

export function LongTasks() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Long tasks keep running without you" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={c.timeline}>
            {TIMELINE.map((s, k) => (
              <button key={s.t} type="button" className={c.tlItem} aria-pressed={i === k} data-past={k < i || undefined} onClick={() => setI(k)}>
                <span className={c.tlTime}>{s.t}</span>
                <span className={c.tlIcon}>
                  <Icon name={s.dev} size={22} />
                </span>
                <span className={c.tlWhere}>{s.where}</span>
              </button>
            ))}
          </div>
          <div className={c.tlCard}>
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                <h2 className={c.tlTitle}>{TIMELINE[i].title}</h2>
                <p>{TIMELINE[i].body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Panel title="Where it runs" height={388}>
          <p>Cowork tasks run in the cloud and are saved to your account, so they carry on when you close the laptop. Open the same task on desktop, web or phone.</p>
          <p>Work on local folders, in your browser or with computer use needs the desktop app open and connected.</p>
          <p className={x.muted}>Code runs in an isolated, temporary environment on Anthropic's servers. Claude can still use all the access you gave it.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Plan for interruptions", text: "This will take a while. Work through the suppliers one at a time, save results after each one, and if you get stuck on one, note why and move to the next. Ask me only at the end." },
          { label: "Status on demand", text: "Give me a status update: what's finished, what's in progress, what's blocked and what you need from me." },
        ]}
      />
    </div>
  );
}

/* ---------- 5. Schedule ---------- */

const FIELDS = [
  { id: "name", title: "Name", body: "What it does, so the run list reads clearly." },
  { id: "prompt", title: "Prompt", body: "A brief that works without this chat: inputs, output, limits." },
  { id: "approval", title: "Approval mode", body: "Nobody watches a 7 a.m. run. A tool set to Always ask can stall it." },
  { id: "freq", title: "Frequency", body: "Hourly, daily, weekly, weekdays or manual. Runs in the cloud." },
  { id: "folder", title: "Folder", body: "Optional. A local folder turns on “Require this computer”: it must be awake with the app open." },
];

export function Schedule() {
  const [i, setI] = useState(1);
  const f = FIELDS[i].id;
  return (
    <div>
      <Head title="Put a task on a schedule" />
      <div className={x.two}>
        <div className={x.col}>
          <Win title="Scheduled · New task" height={400}>
            <div className={c.app}>
              <Side on="Scheduled" />
              <div className={c.form}>
                <label className={c.field} data-hi={f === "name" || undefined}>
                  <span>Name</span>
                  <span className={c.input}>Monday low-stock reorder draft</span>
                </label>
                <label className={c.field} data-hi={f === "prompt" || undefined}>
                  <span>Prompt</span>
                  <span className={`${c.input} ${c.area}`}>
                    Read this week's stock report in Drive. For every SKU below its reorder point, draft a reorder line (supplier, qty, last price). Skip discontinued SKUs. Save reorder-draft.xlsx and stop. Don't email suppliers.
                  </span>
                </label>
                <div className={c.fieldRow}>
                  <label className={c.field} data-hi={f === "approval" || undefined}>
                    <span>Approval mode</span>
                    <span className={c.input}>
                      Manually approve <Icon name="chevron" size={12} />
                    </span>
                  </label>
                  <label className={c.field} data-hi={f === "freq" || undefined}>
                    <span>Frequency</span>
                    <span className={c.input}>
                      Weekly · Mon 07:00 <Icon name="chevron" size={12} />
                    </span>
                  </label>
                  <label className={c.field} data-hi={f === "folder" || undefined}>
                    <span>Folder</span>
                    <span className={`${c.input} ${c.dim}`}>None (runs in the cloud)</span>
                  </label>
                </div>
              </div>
            </div>
          </Win>
          <Disclaimer>Illustrative drawing. Start one by typing /schedule in a task, or from Scheduled in the sidebar.</Disclaimer>
        </div>
        <Steps items={FIELDS} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Make it a schedule", text: "/schedule Every Monday at 7:00: run the reorder check we just did, with the same rules. Save the draft and stop; never email suppliers." },
          { label: "Write a standalone brief", text: "Rewrite what we did in this task as a prompt for a weekly scheduled run. It must work without this conversation: name the inputs, the output, the limits and when to stop." },
        ]}
      />
    </div>
  );
}
