import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, renderParts } from "../components/Kit";
import { Claude, MiniTable, Reply, Thread, You } from "../components/Chat";
import { Icon, type IconName } from "../components/Icon";
import u from "./slides.module.css";
import p from "./Prompts.module.css";

const FILE = "Brightline service agreement.pdf";

/* ---------------- shared: the five parts ---------------- */

type PartId = "ctx" | "task" | "src" | "out" | "chk";
const PARTS: { id: PartId; name: string; q: string; why: string; text: string }[] = [
  {
    id: "ctx",
    name: "Context",
    q: "Who you are and why you're asking",
    why: "Claude pitches the answer at the right level and picks what matters for your decision.",
    text: "I'm in operations at Lakeshore Supply, deciding by October 1 whether to renew our logistics contract with Brightline.",
  },
  {
    id: "task",
    name: "Task",
    q: "One clear job, starting with a verb",
    why: "Without a job, Claude guesses. One job per message keeps answers focused.",
    text: "List the terms that matter for renewal: dates, notice, price increases, service levels and how we can exit.",
  },
  {
    id: "src",
    name: "Sources",
    q: "Where to look, and only there",
    why: "“Only the attached agreement” stops Claude filling gaps from general knowledge.",
    text: "Use only the attached agreement.",
  },
  {
    id: "out",
    name: "Output",
    q: "Format, length and audience",
    why: "A table, an email, a one-pager: say which, how long, and who reads it.",
    text: "Give me a table with the term, what it says and the section. Under 150 words.",
  },
  {
    id: "chk",
    name: "Checks",
    q: "Ask it to show its work",
    why: "Flagged gaps and section numbers make your review fast.",
    text: "Flag anything unclear or missing instead of guessing.",
  },
];

const TERMS: { term: string; says: string; sec: string }[] = [
  { term: "Term ends", says: "Feb 28, 2028", sec: "§2.1" },
  { term: "Renewal", says: "Renews for 1 year unless we give notice 90 days before: by Nov 30, 2027", sec: "§2.3" },
  { term: "Price increases", says: "Up to 4% a year, with 60 days' written notice", sec: "§5.2" },
  { term: "Service level", says: "98% on-time delivery; 2% credit per missed point", sec: "§7.1" },
  { term: "Exit", says: "Any time with 60 days' notice, plus a fee of 2 months' charges", sec: "§11.4" },
];

/* ---------------- 2.1 Same request, two prompts ---------------- */

const STRONG_TEXT = PARTS.map((x) => `[[${x.id}:${x.text}]]`).join(" ");

export function TwoPrompts() {
  const [run, setRun] = useState(0);
  return (
    <div>
      <Head
        kicker="Good prompts, bad prompts"
        title="Same file, same model, two prompts"
        lede="Both chats attach the same vendor contract. The only difference is what was typed."
      />
      <div className={p.versus}>
        <div>
          <div className={p.verdict} data-kind="bad">
            <Icon name="x" size={16} stroke={2.2} /> Vague
          </div>
          <Thread>
            <You file={FILE} key={`w${run}`}>
              Summarize this.
            </You>
            <Reply version={`w${run}`} delay={900}>
              <div className={p.wall}>
                <p>
                  This Logistics Services Agreement is entered into between Brightline Logistics Inc. (“Provider”) and Lakeshore Supply Co. (“Customer”). It sets out the terms under which the Provider will
                  deliver freight, warehousing and last-mile services to the Customer's distribution centres across the region.
                </p>
                <p>
                  Section 1 defines key terms, including “Services”, “Delivery Window” and “Charges”. Section 2 describes the term of the agreement and how it may be renewed. Section 3 sets out the
                  Provider's obligations, including staffing, equipment and insurance. Section 4 covers the Customer's obligations, such as providing accurate shipment data…
                </p>
                <p>Section 5 explains the pricing model, invoicing and payment. Section 6 deals with…</p>
              </div>
              <p className={p.more}>…and nine more paragraphs.</p>
            </Reply>
          </Thread>
          <p className={p.caption}>A tour of the document. You still have to find the dates yourself.</p>
        </div>
        <div>
          <div className={p.verdict} data-kind="good">
            <Icon name="check" size={16} stroke={2.2} /> Specific
          </div>
          <Thread>
            <You file={FILE} key={`s${run}`}>
              {renderParts(STRONG_TEXT)}
            </You>
            <Reply version={`s${run}`} delay={1300}>
              <MiniTable head={["Term", "What it says", "Section"]} rows={TERMS.map((t) => [t.term, t.says, t.sec])} />
              <p className={p.flagLine}>⚑ §5.4 mentions a fuel surcharge but never defines the rate. Confirm it with Brightline.</p>
            </Reply>
          </Thread>
          <p className={p.caption}>The five terms you need, where to check each one, and the one gap.</p>
        </div>
      </div>
      <div className={p.actions}>
        <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setRun((r) => r + 1)}>
          <Icon name="refresh" /> Replay both
        </button>
        <span className={p.legend}>
          {PARTS.map((x) => (
            <mark key={x.id} className={p.legendItem} data-part={x.id}>
              {x.name}
            </mark>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ---------------- 2.2 Anatomy ---------------- */

const LEVELS = ["Nothing to go on", "Vague", "Vague", "Getting there", "Strong", "Excellent"];

export function Anatomy() {
  const [on, setOn] = useState<Record<PartId, boolean>>({ ctx: true, task: true, src: true, out: true, chk: true });
  const [focus, setFocus] = useState<PartId>("ctx");
  const count = Object.values(on).filter(Boolean).length;
  const text = PARTS.filter((x) => on[x.id])
    .map((x) => `[[${x.id}:${x.text}]]`)
    .join(" ");
  const version = PARTS.map((x) => (on[x.id] ? 1 : 0)).join("");
  return (
    <div>
      <Head
        kicker="Good prompts, bad prompts"
        title="Anatomy of a strong prompt"
        lede="Five parts. Switch any of them off and watch what happens to the answer."
      />
      <div className={p.anatomy}>
        <div className={u.stack}>
          {PARTS.map((x) => (
            <div key={x.id} className={p.partRow} data-part={x.id} data-off={!on[x.id] || undefined} data-focus={focus === x.id || undefined}>
              <button type="button" className={p.partMain} onClick={() => setFocus(x.id)} aria-expanded={focus === x.id}>
                <span className={p.partSwatch} />
                <span>
                  <span className={p.partName}>{x.name}</span>
                  <span className={p.partQ}>{x.q}</span>
                </span>
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={on[x.id]}
                aria-label={`Include ${x.name}`}
                className={p.switch}
                onClick={() => {
                  setOn((o) => ({ ...o, [x.id]: !o[x.id] }));
                  setFocus(x.id);
                }}
              >
                <span />
              </button>
              {focus === x.id && <p className={p.partWhy}>{x.why}</p>}
            </div>
          ))}
          <div className={p.meter}>
            <div className={p.meterBar}>
              {PARTS.map((x, i) => (
                <span key={x.id} data-on={i < count || undefined} />
              ))}
            </div>
            <span className={p.meterLabel}>{LEVELS[count]}</span>
          </div>
        </div>
        <div className={u.stack}>
          <Thread title="Your chat">
            <You file={FILE}>{text ? renderParts(text) : <span className={p.dim}>(nothing typed)</span>}</You>
            <Reply version={version} delay={600}>
              <AnatomyAnswer on={on} />
            </Reply>
          </Thread>
        </div>
      </div>
    </div>
  );
}

function AnatomyAnswer({ on }: { on: Record<PartId, boolean> }) {
  if (!on.task)
    return (
      <p>
        {on.ctx ? "Good luck with the renewal decision. " : ""}I've read the agreement. What would you like me to do with it: summarize it, find specific terms, or draft something?
      </p>
    );
  const guess = { term: "Payment terms", says: "Usually net 30 for agreements like this", sec: "—" };
  const flag = { term: "Fuel surcharge", says: "Mentioned, but the rate is never defined. Confirm with Brightline.", sec: "§5.4" };
  const rows = [...TERMS, ...(on.src ? [] : [guess]), ...(on.chk ? [flag] : [])];
  const intro = on.ctx ? (
    <p>
      For an October 1 decision, the date that matters most is the <strong>notice deadline: Nov 30, 2027</strong>.
    </p>
  ) : (
    <p>Here are the main terms of the agreement.</p>
  );
  return (
    <div>
      {intro}
      {on.out ? (
        <MiniTable
          head={["Term", "What it says", "Section"]}
          rows={rows.map((r) => [r.term, r === guess ? <GuessCell text={r.says} /> : r.says, r.sec])}
          flag={on.chk ? [rows.length - 1] : undefined}
        />
      ) : (
        <ul className={p.bullets}>
          {rows.map((r) => (
            <li key={r.term}>
              <strong>{r.term}:</strong> {r === guess ? <GuessCell text={r.says} /> : r.says}
              {on.chk && r !== guess ? ` (${r.sec})` : ""}. {r === flag ? "" : "This is a standard provision and is broadly in line with what you'd expect in a logistics agreement of this kind."}
            </li>
          ))}
        </ul>
      )}
      <div className={p.notes}>
        {!on.ctx && <Tag>No context: no idea which term matters to you.</Tag>}
        {!on.src && <Tag>No sources: one row came from general knowledge, not your contract.</Tag>}
        {!on.out && <Tag>No format: long bullets, no sections to check against.</Tag>}
        {!on.chk && <Tag>No checks: the undefined fuel surcharge went unmentioned.</Tag>}
      </div>
    </div>
  );
}

function GuessCell({ text }: { text: string }) {
  return <em className={p.guess}>{text}</em>;
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className={p.tag}>
      <Icon name="x" size={12} stroke={2.4} /> {children}
    </span>
  );
}

/* ---------------- 2.3 Spot what's missing ---------------- */

const MISSING: { prompt: string; answer: PartId; why: string }[] = [
  {
    prompt: "From the attached Q3 sales report, list the five products with the biggest drop, as a table with the percent change and the page it's on. Flag any numbers you couldn't read.",
    answer: "ctx",
    why: "Who is this for, and why? A buyer planning reorders and a manager writing a board update need different products highlighted.",
  },
  {
    prompt: "I'm preparing for Thursday's budget meeting with our finance director. Use the attached budget file, and flag anything you're unsure about.",
    answer: "task",
    why: "Everything is set up except the job. Summarize? Find risks? Draft talking points?",
  },
  {
    prompt: "I'm the office manager, and our team of 12 moves to a new expense tool on June 1. Write the announcement email: friendly, under 150 words, with the three setup steps people need to take.",
    answer: "src",
    why: "Which three steps? Without the setup guide attached, Claude will invent plausible ones.",
  },
  {
    prompt: "I'm a team lead hiring a warehouse supervisor. Using only the attached job description, write interview questions and note which requirement each one tests.",
    answer: "out",
    why: "How many questions, in what form, for whom? Say “eight questions as a numbered list I can print”.",
  },
  {
    prompt: "I'm in finance closing the month. From the attached vendor invoices, list every invoice over $5,000 in a table with the vendor, amount and due date.",
    answer: "chk",
    why: "Money is involved. Ask it to cite the invoice number and flag duplicates or anything it couldn't read.",
  },
];

export function Missing() {
  const [answers, setAnswers] = useState<Record<number, PartId>>({});
  const right = MISSING.filter((m, i) => answers[i] === m.answer).length;
  return (
    <div>
      <Head kicker="Check yourself" title="Spot what's missing" lede="Each prompt is good except for one part. Which one?" />
      <div className={p.missing}>
        {MISSING.map((m, i) => {
          const a = answers[i];
          return (
            <div key={i} className={p.missCard}>
              <p className={p.missPrompt}>“{m.prompt}”</p>
              <div className={u.chips} role="group" aria-label="What's missing?">
                {PARTS.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    className={u.chip}
                    aria-pressed={a === x.id}
                    data-result={a === x.id ? (x.id === m.answer ? "ok" : "bad") : undefined}
                    onClick={() => setAnswers((o) => ({ ...o, [i]: x.id }))}
                  >
                    {x.name}
                  </button>
                ))}
              </div>
              <p className={u.feedback} aria-live="polite">
                {a && (a === m.answer ? <span className={u.ok}>Yes. </span> : <span className={u.bad}>Look again. </span>)}
                {a === m.answer && m.why}
              </p>
            </div>
          );
        })}
      </div>
      <p className={p.score}>
        {right} of {MISSING.length} found
      </p>
    </div>
  );
}

/* ---------------- 2.4 Steer the answer ---------------- */

const ITEMS = [
  { what: "Send the updated pallet counts", who: "Priya", when: "Fri, Mar 14" },
  { what: "Book the forklift inspection", who: "—", when: "Mon, Mar 10" },
  { what: "Confirm the new loading-dock hours", who: "Marcus", when: "Wed, Mar 12" },
  { what: "Draft the holiday shipping notice", who: "—", when: "Not set" },
];

const FOLLOWUPS: { id: string; text: string; good: boolean; verdict: string }[] = [
  { id: "again", text: "Try again.", good: false, verdict: "Claude can't tell what was wrong, so you get the same list in different words." },
  { id: "wrong", text: "That's not what I wanted.", good: false, verdict: "Better than nothing, but Claude has to ask what you meant. One more round trip." },
  {
    id: "specific",
    text: "Make this a table with the owner and due date, sorted by date. Mark anything with no owner.",
    good: true,
    verdict: "Say exactly what to change, and you get it in one step.",
  },
];

const MOVES: { icon: IconName; title: string; when: string; prompt?: string }[] = [
  { icon: "sparkle", title: "Say what to change", when: "The answer is close. Name the column, the length, the tone." },
  { icon: "refresh", title: "Edit your own message", when: "Your first prompt was the problem. Fix it and resend, instead of piling corrections on top." },
  { icon: "newChat", title: "Start fresh", when: "The chat has drifted or Claude keeps repeating a mistake. Open a new chat and paste your improved prompt." },
  { icon: "search", title: "Ask it to show its work", when: "You need to trust the answer.", prompt: "Which part of the document is that from? What are you least sure about?" },
  {
    icon: "chat",
    title: "Ask Claude how to ask",
    when: "You're not sure how to phrase the request.",
    prompt: "I want to [goal]. Before you start, ask me the questions you need answered to do this well. Then write the prompt you'd want me to send.",
  },
];

export function Steer() {
  const [pick, setPick] = useState<string | null>(null);
  const f = FOLLOWUPS.find((x) => x.id === pick);
  return (
    <div>
      <Head kicker="Good prompts, bad prompts" title="The answer isn't right yet: steer it" lede="You asked for the action items from a meeting's notes. The list is fine but not usable. Pick a follow-up." />
      <div className={u.split}>
        <Thread title="Meeting notes: warehouse weekly">
          <You file="Warehouse weekly, notes.docx">List the action items from these notes.</You>
          <Claude>
            <ul className={p.bullets}>
              {ITEMS.map((it) => (
                <li key={it.what}>{it.what}</li>
              ))}
            </ul>
          </Claude>
          {f && (
            <>
              <You key={f.id}>{f.text}</You>
              <Reply version={f.id}>
                {f.id === "specific" ? (
                  <MiniTable
                    head={["Action", "Owner", "Due"]}
                    rows={[ITEMS[1], ITEMS[2], ITEMS[0], ITEMS[3]].map((it) => [it.what, it.who === "—" ? "⚑ No owner" : it.who, it.when])}
                    flag={[0, 3]}
                  />
                ) : f.id === "again" ? (
                  <ul className={p.bullets}>
                    <li>Pallet counts need to be sent</li>
                    <li>Forklift inspection to be booked</li>
                    <li>Loading-dock hours to be confirmed</li>
                    <li>Holiday shipping notice to be drafted</li>
                  </ul>
                ) : (
                  <p>Sorry about that! What would you like me to change: the format, the level of detail, or which items are included?</p>
                )}
              </Reply>
            </>
          )}
        </Thread>
        <div className={u.stack}>
          <span className={u.detailKicker}>Your follow-up</span>
          {FOLLOWUPS.map((x) => (
            <button key={x.id} type="button" className={p.option} aria-pressed={pick === x.id} data-good={pick === x.id ? String(x.good) : undefined} onClick={() => setPick(x.id)}>
              “{x.text}”
            </button>
          ))}
          <p className={u.feedback} aria-live="polite">
            {f && (f.good ? <span className={u.ok}>Best choice. </span> : <span className={u.bad}>Weak. </span>)}
            {f?.verdict}
          </p>
        </div>
      </div>

      <h2 className={p.subhead}>Five ways to steer</h2>
      <div className={p.moves}>
        {MOVES.map((m) => (
          <div key={m.title} className={p.move}>
            <span className={p.moveIcon}>
              <Icon name={m.icon} size={20} />
            </span>
            <span className={p.moveTitle}>{m.title}</span>
            <span className={p.moveWhen}>{m.when}</span>
            {m.prompt && <Prompt text={m.prompt} compact label="Try" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 2.5 Working with documents ---------------- */

const DOC_MOVES: { id: string; icon: IconName; title: string; body: string; prompt: string; tip: string }[] = [
  {
    id: "bring",
    icon: "clip",
    title: "Bring them in",
    body: "Attach with the + button, drag files into the message box, or pull them in through a connector. Tell Claude what each file is.",
    prompt: "I've attached our current travel policy (v3) and last year's (v2). Read both before answering. I'll ask questions next.",
    tip: "Files you use every week belong in a Project, so you attach them once.",
  },
  {
    id: "long",
    icon: "book",
    title: "Long documents",
    body: "Ask about one topic at a time, and ask where each answer comes from. Narrow questions get precise answers.",
    prompt: "In the attached agreement, what are our obligations if a delivery is late? Quote the section numbers.",
    tip: "If an answer has no section number, ask for one before you rely on it.",
  },
  {
    id: "compare",
    icon: "artifacts",
    title: "Compare two",
    body: "Say which is the old version and which is the new, and ask for real changes only, not rewording.",
    prompt: "Compare travel policy v3 with v2. Table: topic, v2, v3, what changes for employees. List only real changes, not rewording.",
    tip: "Ask “Did anything get removed?” Missing clauses are easy to overlook.",
  },
  {
    id: "thread",
    icon: "chat",
    title: "Sum up a thread",
    body: "Paste or attach a long email thread and ask for decisions, owners and dates, not a retelling.",
    prompt: "From this email thread, list who needs to do what and by when. Table, sorted by date. Flag questions that were asked but never answered.",
    tip: "Save the thread as a file first if it has attachments you want Claude to read too.",
  },
];

export function Documents() {
  const [id, setId] = useState("bring");
  const m = DOC_MOVES.find((x) => x.id === id)!;
  return (
    <div>
      <Head kicker="Good prompts, bad prompts" title="Working with documents" lede="Four moves cover most document work. Pick one to see a prompt you can copy." live />
      <div className={p.docTabs} role="tablist">
        {DOC_MOVES.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={id === x.id} className={p.docTab} onClick={() => setId(x.id)}>
            <Icon name={x.icon} size={20} />
            {x.title}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={id} className={p.docPanel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div>
            <h2 className={u.detailTitle}>{m.title}</h2>
            <p>{m.body}</p>
            <div className={u.tip}>
              <Icon name="sparkle" /> {m.tip}
            </div>
          </div>
          <Prompt text={m.prompt} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- 2.6 The four checks ---------------- */

const CHECKS: { id: string; glyph: string; name: string; q: string; ex: string }[] = [
  { id: "risk", glyph: "!", name: "Risk", q: "What happens if this is wrong?", ex: "Miss the Nov 30 notice date and the contract renews for another year." },
  { id: "reason", glyph: "?", name: "Reason", q: "Ask for the source or the reasoning.", ex: "“Which section sets the notice period?” Then open §2.3 and read it." },
  { id: "challenge", glyph: "⚖", name: "Challenge", q: "Test the assumptions.", ex: "“Does an amendment change the term? What if the start date was later?”" },
  { id: "review", glyph: "✓", name: "Review", q: "A person checks it before it's shared or used.", ex: "Your manager confirms the deadline before it goes in the calendar." },
];

const STAKES: { label: string; example: string; checks: string[] }[] = [
  { label: "Low", example: "Rewording an invitation to the team lunch.", checks: ["review"] },
  { label: "Medium", example: "A contract summary for your manager.", checks: ["reason", "review"] },
  { label: "High", example: "A date, a figure or a payment that leaves your team: a renewal deadline, a budget number, a client email.", checks: ["risk", "reason", "challenge", "review"] },
];

export function Checks() {
  const [level, setLevel] = useState(2);
  const s = STAKES[level];
  return (
    <div>
      <Head kicker="Good prompts, bad prompts" title="Check Claude's work: the four checks" lede="Claude can be confidently wrong. Check more as the stakes rise. Move the slider." />
      <div className={p.stakes}>
        <label htmlFor="stakes" className={p.stakesLabel}>
          Stakes: <strong>{s.label}</strong>
        </label>
        <input id="stakes" type="range" min={0} max={2} step={1} value={level} onChange={(e) => setLevel(Number(e.target.value))} className={p.range} />
        <p className={p.stakesEx}>{s.example}</p>
      </div>
      <div className={p.checks}>
        {CHECKS.map((c) => {
          const active = s.checks.includes(c.id);
          return (
            <motion.div key={c.id} className={p.check} data-on={active || undefined} animate={{ opacity: active ? 1 : 0.4, scale: active ? 1 : 0.98 }} transition={{ duration: 0.2 }}>
              <span className={p.glyph}>{c.glyph}</span>
              <span className={p.checkName}>{c.name}</span>
              <span className={p.checkQ}>{c.q}</span>
              <span className={p.checkEx}>{c.ex}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 2.7 Your turn ---------------- */

const DETECT: { id: PartId; test: RegExp }[] = [
  { id: "ctx", test: /\b(i'?m|i am|i work|we'?re|we are|our (team|company|staff|employees)|my (team|role|manager|boss)|for (my|our|the) (team|manager|staff|employees|meeting|board)|audience)\b/i },
  { id: "task", test: /\b(write|draft|summari[sz]e|list|compare|create|explain|rewrite|find|extract|outline|prepare|turn|make|give)\b/i },
  { id: "src", test: /\b(attached|attachment|this (document|file|policy|pdf|email)|the policy (document|file)|only (use|from)|use only|based on|according to|from the)\b/i },
  { id: "out", test: /\b(table|bullets?|email|memo|one[- ]pager|paragraphs?|sentences?|words|page|slides?|faq|list of|format|tone|friendly|formal|plain (english|language)|under \d+|\d+ (words|bullets|points|questions|items))\b/i },
  { id: "chk", test: /\b(cite|citations?|sources?|sections?|flag|unsure|unclear|missing|assumptions?|verify|don'?t guess|not sure)\b/i },
];

const STRONG_EXAMPLE =
  "[[ctx:I'm an HR coordinator. Our 60 staff get the new travel policy next week, and most only travel twice a year.]] [[task:Write a short FAQ about what changes for them.]] [[src:Use only the attached policy (v3) and last year's version (v2).]] [[out:Six questions and answers, plain English, under 300 words.]] [[chk:Give the section number for each answer and flag anything the policy doesn't settle.]]";

export function YourTurn() {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);
  const found = new Set(DETECT.filter((d) => d.test.test(text)).map((d) => d.id));
  return (
    <div>
      <Head
        kicker="Your turn"
        title="Rewrite a weak prompt"
        lede={
          <>
            The prompt: <em>“Write something about the new travel policy.”</em> Rewrite it below. The checklist updates as you type. It looks for the five parts by keyword; it doesn't judge quality.
          </>
        }
      />
      <div className={u.split}>
        <div className={u.stack}>
          <label htmlFor="rewrite" className="visually-hidden">
            Your rewritten prompt
          </label>
          <textarea
            id="rewrite"
            className={p.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="I'm… (who you are and why). Write… (the job). Use… (the sources). As a… (format, length, audience). Flag… (checks)."
            rows={8}
          />
          <div className={p.actions}>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setShow((v) => !v)}>
              {show ? "Hide the example" : "Show a strong example"}
            </button>
            {text && (
              <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setText("")}>
                Clear
              </button>
            )}
          </div>
          <AnimatePresence>
            {show && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <Prompt text={STRONG_EXAMPLE} label="One strong version" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className={u.detail}>
          <span className={u.detailKicker}>Checklist</span>
          <ul className={p.checklist}>
            {PARTS.map((x) => (
              <li key={x.id} data-on={found.has(x.id) || undefined} data-part={x.id}>
                <span className={p.tick}>{found.has(x.id) && <Icon name="check" size={12} stroke={2.6} />}</span>
                <span>
                  <strong>{x.name}</strong>
                  <span className={p.partQ}>{x.q}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className={p.score}>{found.size === 5 ? "All five parts. Now try it in Claude with a real file." : `${found.size} of 5 parts`}</p>
        </div>
      </div>
    </div>
  );
}
