import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Win, T, Bubble, Steps, Tabs, Pill, Panel, Disclaimer } from "../components/Mock";
import x from "./x.module.css";
import a from "./Agent.module.css";

/* ---------- 1. Answer or act ---------- */

export function AnswerAct() {
  const [mode, setMode] = useState<"chat" | "agent">("chat");
  return (
    <div>
      <Head title="A chat answers, an agent acts" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs
            items={[
              { id: "chat", label: "Chat", icon: "chat" },
              { id: "agent", label: "Agent", icon: "loop" },
            ]}
            value={mode}
            onChange={setMode}
          />
          <Win title={mode === "chat" ? "New chat" : "Task: November invoice check"} height={400}>
            {mode === "chat" ? (
              <div className={a.chatPad}>
                <Bubble who="you">Which of November's Harbor Fleet invoices don't match a purchase order?</Bubble>
                <Bubble who="claude">
                  I can't see your invoices yet. Paste them here with your purchase order list and I'll compare them line by line.
                </Bubble>
                <Bubble who="you">
                  <span className={x.muted}>[pastes 12 of 40 invoices, the rest won't fit]</span>
                </Bubble>
                <Bubble who="claude">Of these 12, two don't match: INV-2291 is $340 over PO-7710, and INV-2304 has no PO.</Bubble>
              </div>
            ) : (
              <div className={a.agentPad}>
                <div className={a.goal}>
                  <Icon name="folder" size={16} /> Harbor Fleet / November · 40 invoices, PO export.csv
                </div>
                {[
                  ["Read 40 invoice PDFs", "ok"],
                  ["Read PO export.csv (1,212 rows)", "ok"],
                  ["Match each invoice to a PO by number and amount", "ok"],
                  ["Re-check the 5 mismatches against the PDFs", "ok"],
                  ["Write invoice-check.xlsx (40 rows, 5 flagged)", "ok"],
                  ["Waiting for you: approve the exceptions memo", "ask"],
                ].map(([t, s], i) => (
                  <motion.div key={t} className={a.taskRow} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}>
                    <span className={a.taskDot} data-s={s}>
                      {s === "ok" ? <Icon name="check" size={12} stroke={2.4} /> : <Icon name="hand" size={12} />}
                    </span>
                    {t}
                  </motion.div>
                ))}
              </div>
            )}
          </Win>
          <Disclaimer />
        </div>
        <Panel title={mode === "chat" ? "You do the legwork" : "Claude does the legwork"} height={456}>
          {mode === "chat" ? (
            <>
              <p>You find the files, paste them in, carry the answer somewhere else and ask again for the rest.</p>
              <p>Claude sees only what you paste, so it checked 12 invoices out of 40.</p>
              <p>Use a chat when the job is one question with the material at hand.</p>
            </>
          ) : (
            <>
              <p>You give a goal, the files and the limits. Claude plans the steps, uses tools to read and write, checks its own results and stops where you asked it to.</p>
              <p>It checked all 40 invoices and saved the result as a file.</p>
              <p>Use an agent when the job has many steps, many files or a system to act on. The rest of this course is about doing that safely.</p>
            </>
          )}
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Ask Claude to plan first", text: "Before you do anything, list the steps you would take to finish this task, the files or tools each step needs, and where you would stop to check with me." },
          { label: "Find agent-sized jobs", text: "Here is a list of my weekly tasks. Mark which ones are one question (chat) and which have many steps on files or systems (agent), and say why." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. The loop ---------- */

const LOOP = [
  { node: 0, title: "Gather context", body: "Reads the stock report and last month's reorder sheet.", log: ["⏺ Read stock-report-dec.xlsx", "  412 SKUs, 18 below reorder point"] },
  { node: 1, title: "Take action", body: "Drafts a reorder line for each SKU below its reorder point.", log: ["⏺ Write reorder-draft.xlsx", "  18 lines, 3 suppliers"] },
  { node: 2, title: "Check the work", body: "Compares the draft to the report. Two SKUs were discontinued last month.", log: ["⏺ Read discontinued.csv", "  SKU 4471 and 5520 are discontinued"] },
  { node: 1, title: "Go round again", body: "Removes the two lines and re-checks the totals.", log: ["⏺ Edit reorder-draft.xlsx", "  16 lines, total $48,210"] },
  { node: 3, title: "Stop and report", body: "The goal is met, so it stops and hands you the draft with what it changed.", log: ["Done. 16 reorder lines ready for your review.", "Removed 2 discontinued SKUs."] },
];

export function Loop() {
  const [i, setI] = useState(0);
  const step = LOOP[i];
  const nodes = [
    { label: "Gather|context", x: 200, y: 62 },
    { label: "Take|action", x: 335, y: 245 },
    { label: "Check|the work", x: 65, y: 245 },
  ];
  return (
    <div>
      <Head title="Every agent runs the same loop" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={a.loopBox}>
            <svg viewBox="0 0 400 305" className={a.loopSvg} aria-hidden="true">
              <path d="M200 62 L335 245 L65 245 Z" className={a.loopPath} />
              <path d="M200 62 L335 245 L65 245 Z" className={a.loopFlow} data-on={i < 4 || undefined} />
              {nodes.map((n, k) => (
                <g key={n.label} className={a.node} data-on={step.node === k || undefined}>
                  <circle cx={n.x} cy={n.y} r={54} />
                  <text x={n.x} y={n.y + 4} textAnchor="middle">
                    {n.label.split("|").map((w, j, arr) => (
                      <tspan key={j} x={n.x} dy={j === 0 ? -(arr.length - 1) * 8 : 17}>
                        {w}
                      </tspan>
                    ))}
                  </text>
                </g>
              ))}
              <g className={a.node} data-on={step.node === 3 || undefined} data-done>
                <rect x={155} y={150} width={90} height={46} rx={23} />
                <text x={200} y={178} textAnchor="middle">
                  Done
                </text>
              </g>
            </svg>
            <Win kind="terminal" title="run log" height={150}>
              {LOOP.slice(0, i + 1).flatMap((s, k) =>
                s.log.map((l, j) => (
                  <T key={`${k}-${j}`} kind={l.startsWith("⏺") ? "tool" : k === 4 ? "ok" : "dim"}>
                    {l.replace("⏺ ", "")}
                  </T>
                )),
              ).slice(-5)}
            </Win>
          </div>
        </div>
        <Steps items={LOOP} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Make the loop visible", text: "As you work, after each step tell me what you did, what you found, and what you'll do next. If a check fails, say so before you fix it." },
          { label: "Define when to stop", text: "You're done when every row in the sheet has a status and the totals match the source report. If you can't get there in 10 steps, stop and tell me why." },
        ]}
      />
    </div>
  );
}

/* ---------- 3. Tools ---------- */

const TOOLS: { id: string; name: string; desc: string; call: string; result: string; risk: "read" | "write" | "send"; icon: IconName }[] = [
  {
    id: "read",
    name: "read_file",
    desc: "Read a file in the folder you shared.",
    call: '{ "path": "November/INV-2291.pdf" }',
    result: "Invoice INV-2291 · Harbor Fleet · $4,140.00 · PO-7710",
    risk: "read",
    icon: "doc",
  },
  {
    id: "search",
    name: "search_orders",
    desc: "Find purchase orders by number or supplier in the order system.",
    call: '{ "po": "PO-7710" }',
    result: "PO-7710 · Harbor Fleet · approved $3,800.00",
    risk: "read",
    icon: "search",
  },
  {
    id: "write",
    name: "update_sheet",
    desc: "Write rows to a spreadsheet.",
    call: '{ "file": "invoice-check.xlsx", "row": ["INV-2291", "PO-7710", 340, "Over"] }',
    result: "1 row written",
    risk: "write",
    icon: "list",
  },
  {
    id: "send",
    name: "send_email",
    desc: "Send an email from your account.",
    call: '{ "to": "ap@harborfleet.example", "subject": "INV-2291" }',
    result: "Paused: waiting for your approval",
    risk: "send",
    icon: "mail",
  },
];

const RISK = {
  read: { tone: "ok" as const, label: "Reads", note: "Looks things up. It can still read something sensitive, so share only the folders and systems the task needs." },
  write: { tone: "warn" as const, label: "Changes data", note: "Changes your files or records. Work on a copy, or make sure you can undo it." },
  send: { tone: "bad" as const, label: "Leaves your hands", note: "Sends, posts, pays or deletes. Once done it can't be taken back, so a person approves each one." },
};

export function Tools() {
  const [id, setId] = useState("read");
  const t = TOOLS.find((z) => z.id === id)!;
  const r = RISK[t.risk];
  return (
    <div>
      <Head title="Tools are how an agent touches the world" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={a.toolPick}>
            {TOOLS.map((z) => (
              <button key={z.id} type="button" className={x.option} aria-pressed={z.id === id} onClick={() => setId(z.id)}>
                <Icon name={z.icon} />
                <span className={x.mono}>{z.name}</span>
              </button>
            ))}
          </div>
          <div className={a.flow}>
            <div className={a.flowBox}>
              <span className={x.label}>Claude asks</span>
              <code className={a.flowCode}>
                {t.name}
                {"\n"}
                {t.call}
              </code>
            </div>
            <Icon name="arrowRight" size={22} />
            <div className={a.flowBox} data-sys>
              <span className={x.label}>Your system runs it</span>
              <span className={a.sys}>
                <Icon name="server" size={28} />
              </span>
            </div>
            <Icon name="arrowRight" size={22} />
            <div className={a.flowBox}>
              <span className={x.label}>Claude reads the result</span>
              <code className={a.flowCode}>{t.result}</code>
            </div>
          </div>
          <div className={a.toolDef}>
            <span className={x.label}>What Claude is told about the tool</span>
            <div>
              <b className={x.mono}>{t.name}</b> · {t.desc}
            </div>
          </div>
        </div>
        <Panel title={<>This tool <Pill tone={r.tone}>{r.label}</Pill></>} height={384}>
          <p>{r.note}</p>
          <p className={x.muted}>
            Claude never touches a system directly. It asks for a tool by name with some inputs; the app or server runs it and hands back the result. What an agent can do is exactly the list of tools you give it.
          </p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "List the tools you have", text: "List every tool and connector you can use in this chat. For each, say whether it only reads, changes data, or sends something outside." },
          { label: "Plan with the fewest tools", text: "For this task, which tools do you actually need? Name any you have access to that you will not use." },
        ]}
      />
    </div>
  );
}

/* ---------- 4. Permissions ---------- */

const ACTIONS: { label: string; risk: 0 | 1 | 2 }[] = [
  { label: "Read files in the connected folder", risk: 0 },
  { label: "Search the web", risk: 0 },
  { label: "Create a new file", risk: 1 },
  { label: "Edit an existing spreadsheet", risk: 1 },
  { label: "Delete a file", risk: 2 },
  { label: "Send an email to a supplier", risk: 2 },
  { label: "Submit a form on a website", risk: 2 },
];

const LEVELS = [
  { id: "manual", label: "Manually approve", note: "Claude asks before it acts. Anthropic's advice: use this for sensitive accounts, new tools and anything you can't undo." },
  { id: "auto", label: "Automatically approve", note: "A safety check screens each action and blocks the unsafe ones; the rest run. Faster, but the check can miss a risky action." },
  { id: "skip", label: "Skip all approvals", note: "No checks. Only for a sandbox: a copy of the files and no connectors that send. Some actions, such as permanent deletion, still ask." },
] as const;

export function Permissions() {
  const [lvl, setLvl] = useState<(typeof LEVELS)[number]["id"]>("manual");
  const outcome = (ac: (typeof ACTIONS)[number]) => {
    if (ac.label.startsWith("Delete")) return "ask";
    if (lvl === "manual") return ac.risk === 0 ? "run" : "ask";
    if (lvl === "auto") return ac.risk === 0 ? "run" : "check";
    return "run";
  };
  const L = LEVELS.find((z) => z.id === lvl)!;
  return (
    <div>
      <Head title="Decide what it may do without asking" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs items={LEVELS.map((z) => ({ id: z.id, label: z.label }))} value={lvl} onChange={setLvl} />
          <div className={a.permList}>
            {ACTIONS.map((ac) => {
              const o = outcome(ac);
              return (
                <div key={ac.label} className={a.permRow}>
                  <span>{ac.label}</span>
                  <motion.span key={o + lvl} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                    {o === "run" ? (
                      <Pill tone="ok">
                        <Icon name="play" size={11} /> Runs
                      </Pill>
                    ) : o === "check" ? (
                      <Pill tone="accent">
                        <Icon name="shield" size={11} /> Checked, then runs
                      </Pill>
                    ) : (
                      <Pill tone="warn">
                        <Icon name="hand" size={11} /> Asks you
                      </Pill>
                    )}
                  </motion.span>
                </div>
              );
            })}
          </div>
        </div>
        <Panel title={L.label} height={420}>
          <p>{L.note}</p>
          <p className={x.muted}>
            Cowork and Claude in Chrome use these three modes. Connectors add a setting per tool (Always allow, Always ask, Blocked), and Claude Code has its own permission modes. Deleting files asks in every mode.
          </p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Set the stop points", text: "Read and draft freely. Ask me before you edit an existing file, delete anything, or send or submit anything outside this folder." },
          { label: "Ask what it will touch", text: "Before you start, list every file you plan to change and every message you plan to send. Don't do any of it until I reply 'go'." },
        ]}
      />
    </div>
  );
}

/* ---------- 5. When to trust it ---------- */

const JOBS: { id: string; label: string; q: 0 | 1 | 2 | 3; rule: string }[] = [
  { id: "rename", label: "Rename 300 scanned files by date", q: 0, rule: "Low stakes and easy to undo: let it run, spot-check a few." },
  { id: "draft", label: "Draft replies to 20 supplier emails", q: 0, rule: "Drafts are easy to fix before sending: let it run, read before you send." },
  { id: "prices", label: "Update 800 prices in the web store", q: 1, rule: "Reversible but costly if wrong: approve a small batch, check it, then the rest." },
  { id: "delete", label: "Clear out last year's shared drive", q: 2, rule: "Cheap mistakes but hard to undo: have it list what it would delete, and you delete." },
  { id: "pay", label: "Pay this week's approved invoices", q: 3, rule: "Costly and final: Claude prepares the batch, a person pays." },
  { id: "post", label: "Post the monthly update to customers", q: 3, rule: "Public and permanent: Claude drafts, a person publishes." },
];

const QUADS = [
  { title: "Let it run", sub: "low stakes · undo is easy" },
  { title: "Approve in batches", sub: "high stakes · undo is easy" },
  { title: "It proposes, you act", sub: "low stakes · hard to undo" },
  { title: "A person does it", sub: "high stakes · hard to undo" },
];

export function Trust() {
  const [id, setId] = useState("draft");
  const j = JOBS.find((z) => z.id === id)!;
  return (
    <div>
      <Head title="Trust depends on the cost of a mistake" />
      <div className={x.two}>
        <div className={a.grid}>
          <span className={a.axisY}>← Harder to undo</span>
          <span className={a.axisX}>Costlier if wrong →</span>
          {[0, 1, 2, 3].map((q) => (
            <div key={q} className={a.quad} data-on={j.q === q || undefined}>
              <span className={a.quadTitle}>{QUADS[q].title}</span>
              <span className={a.quadSub}>{QUADS[q].sub}</span>
              <div className={a.quadJobs}>
                {JOBS.filter((z) => z.q === q).map((z) => (
                  <button key={z.id} type="button" className={a.job} aria-pressed={z.id === id} onClick={() => setId(z.id)}>
                    {z.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Panel title={QUADS[j.q].title} height={430}>
          <p className={x.rule}>{j.label}</p>
          <p>{j.rule}</p>
          <p className={x.muted}>Trust grows with evidence. Start a new automation one box to the right of where you think it belongs, and move it left once the run logs show it behaves.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Sort your own jobs", text: "Here are tasks I'd like to automate. For each, rate how costly a mistake would be and how hard it is to undo, then suggest how much I should check each run." },
          { label: "Make it reversible", text: "Before changing anything, save a copy of each file you will edit in a folder called 'before', so I can undo your changes." },
        ]}
      />
    </div>
  );
}
