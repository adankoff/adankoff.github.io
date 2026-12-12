import { useState } from "react";
import { Head } from "../components/Kit";
import { Icon } from "../components/Icon";
import { sectionProgress, useDeck } from "../deck";
import u from "./slides.module.css";
import w from "./Wrap.module.css";

/* ---------------- 9.1 Quiz ---------------- */

const QUIZ: { q: string; opts: string[]; a: number; why: string }[] = [
  { q: "Which task should you pilot first?", opts: ["A yearly demand forecast", "Weekly customer replies a rep can check in a minute", "Hiring decisions"], a: 1, why: "Frequent and easy to check: wins come fast and mistakes are caught." },
  { q: "A pilot shows 60% faster answers, but 14% need correcting. What now?", opts: ["Scale it", "Fix the cause and re-run", "Stop it"], a: 1, why: "Speed with a quality problem means fix first. Often the cause is out-of-date source files." },
  { q: "Which of these is Enterprise only?", opts: ["Single sign-on", "Usage analytics", "Audit logs and custom retention"], a: 2, why: "SSO and analytics come with Team too. Audit logs, the Compliance API and custom retention are Enterprise." },
  { q: "What should you know about domain capture?", opts: ["It can't be undone", "It's on by default", "It works without SSO"], a: 0, why: "It's irreversible and needs enforced SSO first. Read the preview of affected accounts." },
  { q: "A new connector can read files and send email. First pilot setting?", opts: ["All tools on", "Read on, send off", "Let each person decide"], a: 1, why: "Least access that works. Send tools widen the damage a prompt injection can do." },
  { q: "Where does prompt injection come from?", opts: ["Only from the person typing", "Text inside content Claude reads, such as an email or web page", "Only from custom connectors"], a: 1, why: "Any content Claude reads can carry instructions. Layer settings, confirmations and training." },
  { q: "Which goal can someone check?", opts: ["Become AI-first", "70% of seats active weekly by day 90, from the admin report", "Get everyone excited about AI"], a: 1, why: "A number, a date and a source." },
  { q: "How many champions per department does Anthropic's admin guide suggest?", opts: ["One", "Two or three", "One per ten staff"], a: 1, why: "Two or three, so nobody carries it alone and holidays are covered." },
];

export function Quiz() {
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>(QUIZ.map(() => null));
  const q = QUIZ[cur];
  const a = ans[cur];
  const right = ans.filter((x, i) => x === QUIZ[i].a).length;
  const answered = ans.filter((x) => x !== null).length;
  return (
    <div>
      <Head title="Check yourself: eight questions" />
      <div className={w.quiz}>
        <div className={w.qCard}>
          <span className={w.qNum}>
            Question {cur + 1} of {QUIZ.length}
          </span>
          <h2 className={w.qText}>{q.q}</h2>
          <div className={w.qOpts}>
            {q.opts.map((o, k) => (
              <button
                key={o}
                type="button"
                className={w.qOpt}
                disabled={a !== null}
                data-r={a === null ? undefined : k === q.a ? "ok" : k === a ? "bad" : undefined}
                onClick={() => setAns((all) => all.map((v, i) => (i === cur ? k : v)))}
              >
                {o}
              </button>
            ))}
          </div>
          <p className={w.qWhy}>{a !== null && <><span className={a === q.a ? u.ok : u.bad}>{a === q.a ? "Right. " : "Not quite. "}</span>{q.why}</>}</p>
          <div className={w.qNav}>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setCur((c) => Math.max(0, c - 1))} disabled={cur === 0}>
              <Icon name="arrowLeft" /> Back
            </button>
            <button type="button" className={u.btn} onClick={() => setCur((c) => Math.min(QUIZ.length - 1, c + 1))} disabled={cur === QUIZ.length - 1}>
              Next <Icon name="arrowRight" />
            </button>
          </div>
        </div>
        <div>
          <span className={u.detailKicker}>Your answers</span>
          <div className={w.qGrid}>
            {QUIZ.map((x, i) => (
              <button key={x.q} type="button" className={w.qDot} aria-pressed={cur === i} data-r={ans[i] === null ? undefined : ans[i] === x.a ? "ok" : "bad"} onClick={() => setCur(i)}>
                {i + 1}
              </button>
            ))}
          </div>
          <div className={w.qScore}>
            {right} / {QUIZ.length}
          </div>
          <p className={u.disclaimer}>{answered === QUIZ.length ? (right >= 7 ? "Ready to lead a rollout." : "Revisit the slides for the ones you missed.") : `${QUIZ.length - answered} to go.`}</p>
          {answered > 0 && (
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => (setAns(QUIZ.map(() => null)), setCur(0))}>
              <Icon name="refresh" /> Start again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 9.2 Quick reference ---------------- */

const REF: { title: string; items: [string, string][] }[] = [
  {
    title: "Pick use cases",
    items: [
      ["Start here", "Frequent and easy to check."],
      ["Intake form", "Task, volume, time, check, data, owner."],
      ["Score", "Value, check, data, owner, risk. 20+ pilots."],
      ["Pilot", "One team, 4–6 weeks, baseline, stop rule."],
      ["Decide", "Scale, fix or stop. Write down why."],
    ],
  },
  {
    title: "Govern",
    items: [
      ["Policy", "One page, seven rules, an owner."],
      ["Data classes", "Public, Internal, Confidential, Restricted."],
      ["Review tiers", "Self-check, second reader, expert, person decides."],
      ["Approvals", "One person decides each item."],
      ["Incidents", "Contain, collect, assess, fix, tell."],
    ],
  },
  {
    title: "Set up",
    items: [
      ["Identity", "Verify domain, SSO, SCIM or JIT, groups to roles."],
      ["Roles", "Few Owners; Primary Owner a service account."],
      ["Features", "In stages: Projects and Artifacts first."],
      ["Connectors", "One at a time, write tools off."],
      ["Data", "Retention with legal; export audit logs."],
    ],
  },
  {
    title: "Measure and grow",
    items: [
      ["Baseline", "Before day one."],
      ["Ladder", "Adoption, engagement, time, quality."],
      ["Starting targets", "70% weekly active, 3+ hours a week."],
      ["Champions", "Two or three per department."],
      ["Rhythm", "Office hours, show-and-tell, quarterly review."],
    ],
  },
];

export function QuickRef() {
  return (
    <div>
      <Head title="Keep this: quick reference" />
      <div className={w.card} data-print>
        <div className={w.cardHead}>
          <strong>Claude 401 · Quick reference</strong>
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
      <p className={u.disclaimer}>Sources: Anthropic's help centre, Trust Center, pricing page and Claude Enterprise administrator guide, checked December 2026. Admin features change often; check before you rely on one.</p>
    </div>
  );
}

/* ---------------- 9.3 Done ---------------- */

export function Done() {
  const { sections, seen, goTo } = useDeck();
  const course = sections.filter((x) => x.num !== "0" && x.id !== "wrap");
  return (
    <div>
      <Head title="You've finished Claude 401" />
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
            <p>Name your sponsor and two champions, collect ten ideas with the intake form, and capture a baseline for the best two before anyone gets a seat.</p>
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
