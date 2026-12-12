import { useState } from "react";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Pill, Panel } from "../components/Mock";
import { sectionProgress, useDeck } from "../deck";
import u from "./slides.module.css";
import x from "./x.module.css";
import w from "./Wrap.module.css";

/* ---------- 1. Which would you use? ---------- */

const TOOLS = ["Chat", "Cowork", "Claude in Chrome", "Claude Code", "API or Agent SDK"] as const;
type Tool = (typeof TOOLS)[number];

const CASES: { q: string; a: Tool; why: string }[] = [
  { q: "Reconcile 60 invoice PDFs in a folder against a PO export, every month", a: "Cowork", why: "Many files, several steps, a person checks the result. Schedule it once it's reliable." },
  { q: "Pull order statuses from a carrier portal that has no connector", a: "Claude in Chrome", why: "A website with no connector, read-only. Allow just that site." },
  { q: "Rewrite one paragraph of a supplier letter", a: "Chat", why: "One question with the material at hand. No agent needed." },
  { q: "A script that cleans the stock export, kept in the team's repository", a: "Claude Code", why: "Files and code, reviewed as a diff, rerun anytime." },
  { q: "Every new web order gets checked for fraud signals inside your order system", a: "API or Agent SDK", why: "An event starts it, it runs inside your own system, at volume, with no person starting it." },
  { q: "A weekly summary of three supplier inboxes for the purchasing manager", a: "Cowork", why: "A scheduled task with mail connectors, drafting only." },
];

export function WhichTool() {
  const [ans, setAns] = useState<Record<number, Tool>>({});
  const [sel, setSel] = useState(0);
  const c = CASES[sel];
  const got = ans[sel];
  return (
    <div>
      <Head title="Which would you use?" />
      <div className={x.two}>
        <div className={w.cases}>
          {CASES.map((z, k) => (
            <button key={z.q} type="button" className={w.case} aria-pressed={k === sel} onClick={() => setSel(k)}>
              <span className={w.caseNum}>{ans[k] ? <Icon name={ans[k] === z.a ? "check" : "x"} size={13} stroke={2.4} /> : k + 1}</span>
              {z.q}
            </button>
          ))}
        </div>
        <Panel title={`Case ${sel + 1}`} height={460}>
          <p>{c.q}</p>
          <div className={w.choices}>
            {TOOLS.map((t) => (
              <button
                key={t}
                type="button"
                className={u.chip}
                aria-pressed={got === t}
                data-result={got === t ? (t === c.a ? "ok" : "bad") : got && t === c.a ? "ok" : undefined}
                onClick={() => setAns((o) => ({ ...o, [sel]: t }))}
              >
                {t}
              </button>
            ))}
          </div>
          <p className={x.small} style={{ minHeight: 60 }}>
            {got ? (
              <>
                <Pill tone={got === c.a ? "ok" : "warn"}>{got === c.a ? "Yes" : `Better: ${c.a}`}</Pill> {c.why}
              </>
            ) : (
              <span className={x.muted}>Pick one.</span>
            )}
          </p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Sort your own list", text: "Here are ten things I'd like Claude to do. For each, say whether it fits a chat, Cowork, Claude in Chrome, Claude Code, or a custom agent built with the API, and why." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. Quick reference ---------- */

const REF: { title: string; items: [string, string][] }[] = [
  {
    title: "Brief an agent",
    items: [
      ["Goal", "One outcome."],
      ["Done when", "A check anyone could run."],
      ["Inputs", "Exact files, folders, systems."],
      ["Limits", "What not to touch, change or send."],
      ["Stop points", "Where it asks a person."],
    ],
  },
  {
    title: "Approval modes",
    items: [
      ["Manually approve", "Asks before acting. New tasks, sensitive work."],
      ["Automatically approve", "A check screens each action."],
      ["Skip all approvals", "Sandbox only."],
      ["Per tool", "Always allow, Always ask, Blocked."],
    ],
  },
  {
    title: "Pick the surface",
    items: [
      ["Cowork", "Files and apps, many steps, schedules."],
      ["Claude in Chrome", "Websites with no connector."],
      ["Connectors", "Your systems, scoped per tool."],
      ["Claude Code", "Scripts and code, reviewed as diffs."],
      ["API / Agent SDK", "Inside your product, on events."],
    ],
  },
  {
    title: "Before it runs alone",
    items: [
      ["Test cases", "Known answers, rerun on every change."],
      ["Counts", "In, done, skipped."],
      ["Sources", "A link for every figure."],
      ["Alerts", "On failure or odd results."],
      ["Owner", "One person, plus a backup."],
    ],
  },
  {
    title: "Injection habits",
    items: [
      ["Content is data", "Pages, mail, files never give orders."],
      ["Fewest tools", "No send tool if it needn't send."],
      ["Approve sends", "Anything that leaves, a person OKs."],
      ["Stop on detours", "Unexpected sites or requests."],
    ],
  },
];

export function QuickRef() {
  return (
    <div>
      <Head title="Keep this: quick reference" />
      <div className={w.card} data-print>
        <div className={w.cardHead}>
          <strong>Claude 301 · Quick reference</strong>
          <button type="button" className={`${u.btn} ${u.btnGhost} ${w.noPrint}`} onClick={() => window.print()}>
            <Icon name="doc" /> Print or save as PDF
          </button>
        </div>
        <div className={w.refGrid}>
          {REF.map((g) => (
            <section key={g.title} className={w.refCol}>
              <h2 className={w.refTitle}>{g.title}</h2>
              <dl className={w.refList}>
                {g.items.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Done ---------- */

export function Done() {
  const { sections, seen, goTo } = useDeck();
  const course = sections.filter((s) => s.num !== "0" && s.id !== "wrap");
  return (
    <div>
      <Head title="You've finished Claude 301" />
      <div className={u.split}>
        <ul className={w.doneList}>
          {course.map((sec) => {
            const p = sectionProgress(sec, seen);
            return (
              <li key={sec.id}>
                <button type="button" onClick={() => goTo(`${sec.id}/${sec.slides[0].id}`)} data-complete={p.complete || undefined}>
                  <span className={w.doneTick}>{p.complete ? <Icon name="check" size={14} stroke={2.6} /> : sec.num}</span>
                  <span className={w.doneTitle}>{sec.title}</span>
                  <span className={w.doneCount}>
                    {p.done} / {p.total}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className={u.stack}>
          <div className={u.detail}>
            <h2 className={u.detailTitle}>This week</h2>
            <p>Pick one task you repeat every week. Write its brief with a done-when, run it in Cowork on Manually approve, and keep five past examples as test cases.</p>
            <p>When it has run cleanly three times, put it on a schedule.</p>
          </div>
          <div className={w.doneActions}>
            <button type="button" className={u.btn} onClick={() => goTo("wrap/reference")}>
              <Icon name="doc" /> Quick reference
            </button>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => goTo("start/welcome")}>
              <Icon name="arrowLeft" /> Back to the start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
