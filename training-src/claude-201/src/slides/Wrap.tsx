import { useState } from "react";
import { Head } from "../components/Kit";
import { Icon } from "../components/Icon";
import { sectionProgress, useDeck } from "../deck";
import u from "./slides.module.css";
import w from "./Wrap.module.css";
import t from "./t.module.css";

/* ---------------- 8.1 Which would you build? ---------------- */

const CASES: { need: string; build: string; why: string }[] = [
  { need: "New buyers keep asking the same questions about vendor contracts.", build: "Shared Project", why: "The contracts plus instructions written for strangers, shared as Can view." },
  { need: "Four people work out late-delivery credits, each a little differently.", build: "Skill", why: "One written method with test cases, shared with the people who run it." },
  { need: "Dispatchers ask for freight quotes forty times a day.", build: "Artifact tool", why: "A calculator they open from a link, with the rates' date on screen." },
  { need: "Someone rebuilds the same Monday list from three sources every week.", build: "Scheduled task", why: "Runs before anyone is in; a person reviews the draft." },
  { need: "Month-end means matching 40 invoices to purchase orders.", build: "A task on a folder", why: "Claude works through the files and stops before the memo." },
  { need: "A buyer wants Claude to read the team's shared drive.", build: "Connector", why: "Signs in as the buyer, so Claude sees only what they can see." },
];

export function WhichOne() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <div>
      <Head title="Which would you build?" />
      <div className={w.cases}>
        {CASES.map((c, i) => {
          const on = open.includes(i);
          return (
            <button key={c.need} type="button" className={w.case} aria-pressed={on} onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}>
              <span className={w.need}>{c.need}</span>
              {on ? (
                <span className={w.answer}>
                  <span className={t.tag} data-tone="accent">
                    {c.build}
                  </span>
                  <span className={t.small}>{c.why}</span>
                </span>
              ) : (
                <span className={t.small}>Think, then click</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 8.2 Quick reference ---------------- */

const REF: { title: string; items: [string, string][] }[] = [
  {
    title: "Before you build",
    items: [
      ["Claude does it", "Low stakes, easy to check."],
      ["Claude drafts", "A person decides and sends."],
      ["People only", "Judgment, money, relationships."],
      ["Prompt first", "Three good weeks before you build."],
    ],
  },
  {
    title: "A Skill others run",
    items: [
      ["Description", "The words teammates type."],
      ["Inputs", "Name the file; ask if missing."],
      ["Rules", "What's in your head, written down."],
      ["Never", "Send, guess, skip the review."],
      ["Tests", "Normal, messy, edge."],
    ],
  },
  {
    title: "A team Project",
    items: [
      ["Instructions", "Who, sources, format, hand-back."],
      ["Files", "Signed, current, fit for everyone."],
      ["Sharing", "Most people Can view."],
      ["Test", "A newcomer's five questions."],
    ],
  },
  {
    title: "Connectors and tools",
    items: [
      ["Connectors", "Only what the job needs."],
      ["Acting", "Sending needs approval."],
      ["Storage", "Personal or shared, on purpose."],
      ["Roles", "Viewer, Contributor, Editor."],
      ["Footer", "Version, date, owner."],
    ],
  },
  {
    title: "Hand-offs and upkeep",
    items: [
      ["A task", "Folder, goal, limits, stops."],
      ["Schedule", "Drafts only; a person sends."],
      ["Owner", "Plus a backup, monthly check."],
      ["Rings", "You, a pilot of three, the team."],
      ["Retire", "No runs in 30 days."],
    ],
  },
];

export function QuickRef() {
  return (
    <div>
      <Head title="Keep this: quick reference" />
      <div className={w.card} data-print>
        <div className={w.cardHead}>
          <strong>Claude 201 · Quick reference</strong>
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

/* ---------------- 8.3 Glossary ---------------- */

const GLOSSARY: [string, string][] = [
  ["AI-powered Artifact", "An Artifact that asks Claude from inside it. Each person's use counts against their own limits."],
  ["Approval mode", "Whether Claude asks before each action (Manually approve) or only where told to (Automatically approve)."],
  ["Connector", "A link to another tool that signs in as you. Claude sees only what your account sees."],
  ["Contributor", "An Artifact role that can change the shared data but not the tool."],
  ["Hand-back", "A rule that makes Claude stop and pass the work to a person."],
  ["Organization skills", "Skills published to, or provisioned for, everyone in the organization."],
  ["Owner (of a piece)", "The person who keeps a shared Project, Skill or tool working, with a named backup."],
  ["Owner (role)", "An organization role that controls features like Skills, connectors and sharing."],
  ["Plugin", "A bundle of Skills, connectors and commands that installs as one."],
  ["Project knowledge", "The files in a Project that every chat in it can use."],
  ["Scheduled task", "A prompt that runs on its own at a set time, in the cloud or on your computer."],
  ["Shared storage", "Data an Artifact keeps that everyone with access sees."],
  ["SKILL.md", "The file that holds a Skill: name, description, then the steps and rules."],
  ["Test case", "A sample input with the expected result, run before every release."],
  ["Version note", "One line: version, month, what changed."],
];

export function Glossary() {
  return (
    <div>
      <Head title="Glossary" />
      <dl className={w.glossary}>
        {GLOSSARY.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- 8.4 Done ---------------- */

export function Done() {
  const { sections, seen, goTo } = useDeck();
  const course = sections.filter((x) => x.num !== "0" && x.id !== "wrap");
  return (
    <div>
      <Head title="You've finished Claude 201" />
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
            <h2 className={u.detailTitle}>This month</h2>
            <p>Pick one process your team runs every week. Map its steps, get the prompt right for three weeks, then build the Skill, test it, and pilot it with three people.</p>
          </div>
          <div className={u.detail}>
            <h2 className={u.detailTitle}>Further reading</h2>
            <p>Anthropic Academy (academy.claude.com) has free courses on Cowork and agent skills. Feature names here were checked in December 2026; they change often.</p>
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
