import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Lane, Win } from "../components/Win";
import u from "./slides.module.css";
import t from "./t.module.css";
import c from "./Capstone.module.css";

/* The capstone: Dana Ruiz's Friday back-order update for key customers. */

const STEPS: { step: string; mins: number; lane: "claude" | "draft" | "people"; why: string }[] = [
  { step: "Export open back-orders from the order system", mins: 10, lane: "claude", why: "A fixed export. A connector or a saved file does it the same way every week." },
  { step: "Find each item's new ship date in vendor emails", mins: 45, lane: "claude", why: "Searching and reading: slow for a person, quick for Claude, easy to check." },
  { step: "Write one update per key customer", mins: 60, lane: "draft", why: "Claude drafts; Dana knows which customer is upset and adjusts the tone." },
  { step: "Decide whether to offer a substitute or discount", mins: 15, lane: "people", why: "A commercial call with a cost. It stays with Dana." },
  { step: "Send the updates", mins: 10, lane: "people", why: "Nothing reaches a customer without a person pressing send." },
];

export function MapProcess() {
  const [i, setI] = useState(2);
  const s = STEPS[i];
  const total = STEPS.reduce((a, b) => a + b.mins, 0);
  return (
    <div>
      <Head title="Capstone: map one process as it runs today" />
      <div className={`${u.split} ${t.fixed}`}>
        <div className={t.col}>
          <span className={t.label}>Dana's Friday back-order update · {total} minutes a week</span>
          {STEPS.map((x, j) => (
            <button key={x.step} type="button" className={t.opt} aria-pressed={i === j} onClick={() => setI(j)} style={{ alignItems: "center" }}>
              <span className={t.num}>{j + 1}</span>
              <span style={{ flex: 1 }}>{x.step}</span>
              <span className={t.small}>{x.mins} min</span>
              <Lane who={x.lane} />
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <Lane who={s.lane} />
            <h2 className={t.panelTitle}>{s.step}</h2>
            <p className={t.big}>{s.why}</p>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Three questions place each step: what happens if it's wrong, does it need judgment or a relationship, and can someone check the result quickly?
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <TryIt
        items={[
          {
            label: "Map your own process",
            text: "Here are the steps of a process my team runs every week, with who does each and how long it takes: [steps]. For each step, suggest whether Claude does it, Claude drafts and a person decides, or people only, with one reason each.",
          },
        ]}
      />
    </div>
  );
}

const ROUNDS: { v: string; prompt: string; fix: string }[] = [
  { v: "Week 1", prompt: "Write back-order updates for our key customers from the attached export.", fix: "Generic letters. No ship dates, because Claude didn't know where to find them." },
  {
    v: "Week 2",
    prompt: "Write back-order updates for the key customers in the attached export. Find each item's new ship date in the vendor emails from the last 14 days. One short email per customer.",
    fix: "Dates found, but two were guesses where the vendor hadn't replied.",
  },
  {
    v: "Week 3",
    prompt:
      "Write back-order updates for the key customers in the attached export. Find each item's new ship date in the vendor emails from the last 14 days; if there's no reply, write “date to follow” and list it for Dana. One short email per customer, friendly and direct. Don't offer substitutes or discounts.",
    fix: "Dana changed two words in nine emails. This is the prompt to keep.",
  },
];

export function StagePrompt() {
  const [r, setR] = useState(2);
  return (
    <div>
      <Head title="Stage 1: a prompt that works three weeks running" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        {ROUNDS.map((x, j) => (
          <button key={x.v} type="button" aria-pressed={r === j} onClick={() => setR(j)}>
            {x.v}
          </button>
        ))}
      </div>
      <div className={`${t.wideL} ${t.fixedS}`}>
        <div className={c.promptBox}>
          <Prompt text={ROUNDS[r].prompt} label={`Prompt · ${ROUNDS[r].v}`} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={r} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>What Dana found</span>
            <p className={t.big}>{ROUNDS[r].fix}</p>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Don't build anything until the plain prompt gives an answer you'd send. A Skill copies a weak method as faithfully as a strong one.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const CAP_TESTS = [
  { name: "Normal: 9 customers, all vendors replied", ok: true },
  { name: "Messy: a vendor email with two different dates", ok: true },
  { name: "Edge: a customer with no open orders this week", ok: true },
];

export function StageSkill() {
  const [ran, setRan] = useState(false);
  return (
    <div>
      <Head title="Stage 2: make it a Skill and test it" />
      <div className={`${t.cols2} ${t.fixedS}`}>
        <div className={t.file}>
          <div className={t.fileBar}>
            <Icon name="doc" size={14} /> backorder-update / SKILL.md · v1 · owner: Dana Ruiz
          </div>
          <div className={t.fileBody}>
            {[
              ["When", "description: Drafts the weekly back-order update for key customers. Use when someone asks for back-order emails or the Friday update."],
              ["Inputs", "- Open back-orders export (.xlsx)\n- Vendor emails, last 14 days"],
              ["Steps", "1. Ship date from the latest vendor email.\n2. No reply: “date to follow”, list for Dana.\n3. One email per customer."],
              ["Never", "- Offer substitutes or discounts.\n- Send. Drafts go to Dana."],
            ].map(([a, b]) => (
              <div key={a} className={t.block} style={{ cursor: "default" }}>
                <span className={t.blockTag}>{a}</span>
                <span className={t.code}>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <Win title="Test cases" icon="check">
          <ul className={t.flow}>
            {CAP_TESTS.map((x, i) => (
              <motion.li key={x.name} data-state={ran ? "done" : undefined} initial={false} animate={{ opacity: 1 }} transition={{ delay: ran ? i * 0.2 : 0 }}>
                <span className={t.num}>{ran ? <Icon name="check" size={12} stroke={2.4} /> : i + 1}</span>
                <span style={{ flex: 1 }}>{x.name}</span>
                {ran && (
                  <span className={t.tag} data-tone="ok">
                    pass
                  </span>
                )}
              </motion.li>
            ))}
          </ul>
          <button type="button" className={t.mbtn} data-primary aria-pressed={false} onClick={() => setRan(true)} style={{ marginTop: "var(--s-4)" }}>
            <Icon name="play" size={14} /> Run all three
          </button>
          <p className={t.small} style={{ marginTop: "var(--s-3)" }}>
            Then share it with one colleague in customer service for a two-week pilot.
          </p>
        </Win>
      </div>
      <TryIt
        items={[
          {
            label: "Turn the prompt into a Skill",
            text: "Turn the prompt we've refined into a Skill called backorder-update. Include when to use it, the inputs it needs, the steps and rules, and a rule that it never sends or offers discounts. Then suggest three test cases: normal, messy and edge.",
          },
        ]}
      />
    </div>
  );
}

const WEEK: { time: string; who: string; what: string; lane: "claude" | "draft" | "people" }[] = [
  { time: "Fri 7:00", who: "Scheduled task", what: "Runs backorder-update in the cloud. Reads the export and vendor emails, drafts nine emails, lists two “date to follow”.", lane: "claude" },
  { time: "Fri 9:00", who: "Dana", what: "Reads the drafts with the morning coffee. Changes the tone for one unhappy customer.", lane: "draft" },
  { time: "Fri 9:20", who: "Dana", what: "Decides on a substitute for Cedar's delayed pallets. Sends the nine emails herself.", lane: "people" },
  { time: "1st Monday", who: "Dana, owner", what: "Checks the last four runs, reads problem reports, updates the version note.", lane: "people" },
];

export function StageSchedule() {
  const [i, setI] = useState(0);
  const w = WEEK[i];
  return (
    <div>
      <Head title="Stage 3: schedule it, with a person at the end" />
      <div className={c.week}>
        {WEEK.map((x, j) => (
          <button key={x.time} type="button" className={c.slot} aria-pressed={i === j} onClick={() => setI(j)}>
            <span className={c.time}>{x.time}</span>
            <span className={t.optTitle}>{x.who}</span>
            <Lane who={x.lane} />
          </button>
        ))}
      </div>
      <div className={`${t.cols2}`} style={{ height: 230 }}>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>
              {w.time} · {w.who}
            </span>
            <p className={t.big}>{w.what}</p>
          </motion.div>
        </AnimatePresence>
        <div className={t.panel}>
          <span className={u.detailKicker}>Ready to launch</span>
          <ul className={t.ticks}>
            {["Prompt worked three weeks running", "Skill passes its three test cases", "Owner and backup named", "The run drafts; a person sends", "Version note: v1 · Dec 2026"].map((x) => (
              <li key={x}>
                <Icon name="check" size={16} /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Schedule the Skill",
            text: "Every Friday at 7:00 AM, run the backorder-update Skill on this week's open back-orders and the last 14 days of vendor emails. Leave the drafts for me to review. Don't send anything.",
          },
        ]}
      />
    </div>
  );
}
