import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Head, TryIt, type TryItem } from "../../components/Kit";
import { Icon, type IconName } from "../../components/Icon";
import c from "./Course.module.css";

/* Shared layout: a list of choices on the left, the chosen one drawn on the right. */
function Pick<T extends { id: string; icon?: IconName; name: string; hint?: string }>({
  items,
  id,
  setId,
  children,
  label,
}: {
  items: T[];
  id: string;
  setId: (id: string) => void;
  children: ReactNode;
  label?: string;
}) {
  return (
    <div className={c.pick}>
      <div className={c.pickList}>
        {label && <span className={c.label}>{label}</span>}
        {items.map((x) => (
          <button key={x.id} type="button" className={c.pickBtn} aria-pressed={id === x.id} onClick={() => setId(x.id)}>
            {x.icon && (
              <span className={c.pickIcon}>
                <Icon name={x.icon} size={18} />
              </span>
            )}
            <span>
              <span className={c.pickName}>{x.name}</span>
              {x.hint && <span className={c.pickHint}>{x.hint}</span>}
            </span>
          </button>
        ))}
      </div>
      <motion.div key={id} className={c.stage} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    </div>
  );
}

function Bubble({ who, children, flag }: { who: "you" | "claude"; children: ReactNode; flag?: "bad" | "ok" }) {
  return (
    <div className={c.bubble} data-who={who} data-flag={flag}>
      <span className={c.who}>{who === "you" ? "You" : "Claude"}</span>
      <div>{children}</div>
    </div>
  );
}

/* ================= Meet Claude: strengths and limits ================= */

const GOOD = ["Drafting and rewriting", "Summarising long files", "Comparing versions", "Explaining a topic", "Analysing a spreadsheet", "Brainstorming options"];

const SLIPS: { id: string; icon: IconName; name: string; hint: string; ask: string; wrong: string; why: string; fix: string; right: string }[] = [
  {
    id: "facts",
    icon: "doc",
    name: "Facts it was never given",
    hint: "It fills gaps with something plausible",
    ask: "What's the notice period in our cleaning contract?",
    wrong: "The notice period is 60 days, as is standard for service contracts.",
    why: "No contract was attached. Claude guessed from what is typical.",
    fix: "Attach the contract and ask it to quote the clause.",
    right: "Section 11.2: either party may end the contract with 90 days' written notice.",
  },
  {
    id: "recent",
    icon: "globe",
    name: "Recent events",
    hint: "Its training stops at a date",
    ask: "What did the central bank decide at this week's meeting?",
    wrong: "Rates were held steady at the last meeting.",
    why: "That answer describes an older meeting. The model's knowledge has a cut-off.",
    fix: "Turn on web search, or paste the announcement.",
    right: "From the bank's statement (published Wednesday): the rate was cut by 0.25 points. Source linked.",
  },
  {
    id: "sums",
    icon: "gauge",
    name: "Long arithmetic in its head",
    hint: "It can slip on big totals",
    ask: "Add up these 140 invoice lines.",
    wrong: "The total is $48,215.",
    why: "Adding long lists in plain text is where slips happen.",
    fix: "Ask it to calculate with code or build a spreadsheet you can check.",
    right: "I ran the sum in a script: $48,512.40 across 140 lines. The working file is attached.",
  },
  {
    id: "you",
    icon: "user",
    name: "Your company's way of doing things",
    hint: "It knows the world, not your office",
    ask: "Write the approval request for this purchase.",
    wrong: "A generic letter, addressed to “the procurement team”.",
    why: "It has never seen your approval form or who signs off.",
    fix: "Give it the template and the rules, or keep them in a Project.",
    right: "Filled in on your approval form: amount, budget line, and the two sign-offs your policy needs over $10,000.",
  },
  {
    id: "agree",
    icon: "chat",
    name: "Agreeing too easily",
    hint: "Push back, and it may cave",
    ask: "Are you sure? I think the deadline is in March.",
    wrong: "You're right, the deadline is in March.",
    why: "It changed its answer to match yours without new evidence.",
    fix: "Ask it to show where the date comes from before it changes anything.",
    right: "The file says February 14 (page 6). If you have a newer version with March, please attach it.",
  },
];

export function Strengths() {
  const [id, setId] = useState("facts");
  const s = SLIPS.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="What Claude is good at, and where it slips" />
      <div className={c.goodRow}>
        <span className={c.goodLabel}>
          <Icon name="check" size={14} /> Strong at
        </span>
        {GOOD.map((g) => (
          <span key={g} className={c.goodChip}>
            {g}
          </span>
        ))}
      </div>
      <Pick items={SLIPS} id={id} setId={setId} label="Where it slips">
        <div className={c.chatCol}>
          <Bubble who="you">{s.ask}</Bubble>
          <Bubble who="claude" flag="bad">
            {s.wrong}
          </Bubble>
          <p className={c.why}>
            <Icon name="x" size={14} /> {s.why}
          </p>
          <p className={c.fix}>
            <Icon name="sliders" size={14} /> <strong>Fix:</strong> {s.fix}
          </p>
          <Bubble who="claude" flag="ok">
            {s.right}
          </Bubble>
        </div>
      </Pick>
      <TryIt items={[{ label: "Before you rely on an answer", text: "Which parts of your answer come from my files, which from general knowledge, and which are you unsure about?" }]} />
    </div>
  );
}

/* ================= Shared: sort each row, then see the answer ================= */

type Row<V extends string> = { name: string; v: V; why: string };

function SortRows<V extends string>({ label, rows, choices, aside }: { label: string; rows: Row<V>[]; choices: { v: V; label: string }[]; aside: ReactNode }) {
  const [guess, setGuess] = useState<Record<number, V>>({});
  const right = rows.filter((it, i) => guess[i] === it.v).length;
  const done = Object.keys(guess).length;
  return (
    <div className={c.safe}>
      <div className={c.sortCol}>
        <div className={c.sortHead}>
          <span className={c.label}>{label}</span>
          <span className={c.sortScore}>{done === 0 ? `${rows.length} to sort` : `${right} of ${done} right`}</span>
        </div>
        <ul className={c.sortList}>
          {rows.map((it, i) => {
            const g = guess[i];
            const tone = g ? choices.findIndex((x) => x.v === it.v) : -1;
            return (
              <li key={it.name} className={c.sortRow} data-tone={tone >= 0 ? tone : undefined}>
                <span className={c.sortName}>{it.name}</span>
                {g ? (
                  <motion.span className={c.sortResult} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                    <span className={c.verdict}>
                      <Icon name={g === it.v ? "check" : "x"} size={12} />
                      {g === it.v ? "" : "Answer: "}
                      {choices[tone].label}
                    </span>
                    <span className={c.sortWhy}>{it.why}</span>
                  </motion.span>
                ) : (
                  <span className={c.sortChoices}>
                    {choices.map((ch) => (
                      <button key={ch.v} type="button" aria-pressed={false} onClick={() => setGuess((o) => ({ ...o, [i]: ch.v }))}>
                        {ch.label}
                      </button>
                    ))}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {aside}
    </div>
  );
}

function Rules({ rules, note }: { rules: { icon: IconName; title: string; body: string }[]; note?: string }) {
  return (
    <ol className={c.rules}>
      {rules.map((r) => (
        <li key={r.title}>
          <span className={c.pickIcon}>
            <Icon name={r.icon} size={18} />
          </span>
          <span>
            <strong>{r.title}</strong>
            <span>{r.body}</span>
          </span>
        </li>
      ))}
      {note && <li className={c.policy}>{note}</li>}
    </ol>
  );
}

/* ================= Module 1: hand it off or not ================= */

type Hand = "hand" | "together" | "keep";
const TASKS: Row<Hand>[] = [
  { name: "First draft of a supplier email", v: "hand", why: "Low risk, and you read it before it goes." },
  { name: "Summary of a 40-page report", v: "hand", why: "Fast to check against the headings." },
  { name: "This year's budget forecast", v: "together", why: "Claude does the sums, you own the assumptions." },
  { name: "Reply to an upset customer", v: "together", why: "Claude drafts, you set the tone and the promise." },
  { name: "Approving a payment", v: "keep", why: "A decision with your name on it." },
  { name: "Telling a colleague bad news", v: "keep", why: "Needs a person, not a draft." },
  { name: "Ideas for a team offsite", v: "hand", why: "Nothing breaks if an idea is weak." },
  { name: "Reviewing a contract to sign", v: "together", why: "Claude finds the clauses, you read them." },
];

export function Delegate() {
  return (
    <div>
      <Head title="Hand it to Claude, or keep it?" />
      <SortRows
        label="Pick one for each task."
        rows={TASKS}
        choices={[
          { v: "hand", label: "Hand it off" },
          { v: "together", label: "Work on it together" },
          { v: "keep", label: "Keep it yours" },
        ]}
        aside={
          <Rules
            rules={[
              { icon: "gauge", title: "What if it's wrong?", body: "The higher the cost of a mistake, the more of the work stays with you." },
              { icon: "check", title: "Can you check it quickly?", body: "Hand off work you can verify in less time than doing it." },
              { icon: "user", title: "Does it need you?", body: "Judgement, relationships and sign-offs stay with people." },
            ]}
          />
        }
      />
    </div>
  );
}

/* ================= Module 3: what to share ================= */

type Verdict = "ok" | "work" | "never";
const ITEMS: Row<Verdict>[] = [
  { name: "A public press release", v: "ok", why: "Already public." },
  { name: "Your own meeting notes", v: "ok", why: "Fine in any account you use for work." },
  { name: "A customer contract", v: "work", why: "Confidential to you and the customer." },
  { name: "This quarter's budget draft", v: "work", why: "Share only the parts the task needs." },
  { name: "A colleague's medical note", v: "never", why: "Sensitive personal data." },
  { name: "A password or access key", v: "never", why: "Never paste credentials anywhere." },
  { name: "Customer card numbers", v: "never", why: "Payment data stays in the payment system." },
  { name: "Staff salaries", v: "work", why: "Need-to-know. Check your policy first." },
];

export function SafeUse() {
  return (
    <div>
      <Head title="What to share, and what to keep out" />
      <SortRows
        label="Would you paste this in? Pick one for each."
        rows={ITEMS}
        choices={[
          { v: "ok", label: "Fine" },
          { v: "work", label: "Company account" },
          { v: "never", label: "Keep out" },
        ]}
        aside={
          <Rules
            note="Your company's AI policy wins over anything on this slide."
            rules={[
              { icon: "lock", title: "Use the account your company approves", body: "Business plans don't train models on your chats by default. Personal accounts may differ." },
              { icon: "newChat", title: "Incognito for one-off sensitive questions", body: "Not saved to your history or used for memory." },
              { icon: "plug", title: "Connectors keep your access", body: "Claude only sees what you can already open." },
            ]}
          />
        }
      />
    </div>
  );
}

/* ================= Module 3: spot the unsupported claim ================= */

const CLAIMS: { id: string; text: string; found: string | null; note: string }[] = [
  { id: "a", text: "The agreement runs for three years from March 1", found: "§2.1 The term of this Agreement is three (3) years, commencing March 1.", note: "Matches §2.1." },
  { id: "b", text: "prices can rise by up to 4% each year", found: "§5.2 Supplier may adjust prices annually by no more than four percent (4%).", note: "Matches §5.2." },
  { id: "c", text: "either side can cancel with 30 days' notice", found: null, note: "Not in the file. §11 only allows cancellation for breach. Claude filled the gap with something typical." },
  { id: "d", text: "late deliveries earn a 2% credit", found: "§7.1 For each late delivery, Customer receives a credit of two percent (2%) of the order value.", note: "Matches §7.1." },
];

export function SpotClaim() {
  const [id, setId] = useState<string | null>(null);
  const cl = CLAIMS.find((x) => x.id === id);
  const parts: ReactNode[] = [];
  CLAIMS.forEach((x, i) => {
    parts.push(
      <button key={x.id} type="button" className={c.claim} aria-pressed={id === x.id} data-bad={id === x.id && !x.found ? "" : undefined} onClick={() => setId(x.id)}>
        {x.text}
      </button>,
    );
    parts.push(i === CLAIMS.length - 1 ? "." : i === CLAIMS.length - 2 ? ", and " : ", ");
  });
  return (
    <div>
      <Head title="Spot the claim that isn't in the file" />
      <div className={c.spot}>
        <div className={c.stage}>
          <Bubble who="you">Summarise the key terms of the attached supply agreement.</Bubble>
          <div className={c.spotAnswer}>
            <span className={c.who}>Claude</span>
            <p>Here are the key terms: {parts}</p>
          </div>
          <p className={c.fix}>
            <Icon name="search" size={14} /> Click each claim to check it against the file.
          </p>
        </div>
        <div className={c.stage}>
          <span className={c.label}>Supply agreement.pdf</span>
          {cl ? (
            <motion.div key={cl.id} className={c.source} data-bad={!cl.found || undefined} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              {cl.found ? <q>{cl.found}</q> : <strong>No matching clause found.</strong>}
              <p>
                <Icon name={cl.found ? "check" : "x"} size={14} /> {cl.note}
              </p>
            </motion.div>
          ) : (
            <p className={c.sourceEmpty}>Pick a claim on the left.</p>
          )}
        </div>
      </div>
      <TryIt items={[{ label: "After any summary", text: "For each point in your summary, quote the sentence in the file it comes from. Mark any point you can't find a sentence for." }]} />
    </div>
  );
}

/* ================= Meet Claude: Chat, Cowork, Code ================= */

const SURFACES: { id: string; icon: IconName; name: string; hint: string; for: string; ex: string; you: string; steps: string[] }[] = [
  {
    id: "chat",
    icon: "chat",
    name: "Chat",
    hint: "Ask, draft, refine",
    for: "Questions, drafts and analysis you shape back and forth.",
    ex: "Summarise this report for the leadership meeting, in five bullets.",
    you: "You read every answer and steer the next one.",
    steps: ["You ask", "Claude answers", "You refine"],
  },
  {
    id: "cowork",
    icon: "sparkle",
    name: "Cowork",
    hint: "Hand off a whole task",
    for: "Multi-step work on files in a folder you choose, in the desktop app.",
    ex: "Go through the 30 receipts in this folder, build an expense report, and flag anything over policy.",
    you: "You approve the plan, check in while it works, and review the finished file.",
    steps: ["You describe the outcome", "Claude plans the steps", "It works through your files", "You review the result"],
  },
  {
    id: "code",
    icon: "code",
    name: "Claude Code",
    hint: "For software work",
    for: "Reading, writing and testing code in a project, for developers and technical teams.",
    ex: "Find why the export button fails on large files, fix it, and run the tests.",
    you: "A developer reviews each change before it ships.",
    steps: ["Reads the codebase", "Makes the change", "Runs the tests", "A developer reviews"],
  },
];

export function Surfaces() {
  const [id, setId] = useState("chat");
  const s = SURFACES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="Chat, Cowork or Code: three ways to work with Claude" />
      <Pick items={SURFACES} id={id} setId={setId}>
        <div className={c.surface}>
          <div className={c.kv}>
            <span>Use it for</span>
            <p>{s.for}</p>
          </div>
          <div className={c.kv}>
            <span>Example</span>
            <p className={c.quote}>“{s.ex}”</p>
          </div>
          <ol className={c.flowRow}>
            {s.steps.map((st, i) => (
              <motion.li key={st} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.12 }}>
                <span>{i + 1}</span>
                {st}
              </motion.li>
            ))}
          </ol>
          <div className={c.kv}>
            <span>Your part</span>
            <p>{s.you}</p>
          </div>
        </div>
      </Pick>
      <TryIt items={[{ label: "Not sure which one?", text: "Here's a task I want done: [task]. Should I do it in a chat, hand it to Cowork, or neither? Explain in two lines." }]} />
    </div>
  );
}

/* ================= Reach your data: search, thinking, Research ================= */

const MODES: { id: string; icon: IconName; name: string; hint: string; time: string; sources: string; out: string[]; when: string; try: string }[] = [
  {
    id: "plain",
    icon: "chat",
    name: "Plain chat",
    hint: "What it already knows",
    time: "Seconds",
    sources: "No sources",
    out: ["Freight costs usually follow fuel prices, port congestion and the number of ships in service.", "No current figures: my knowledge has a cut-off date."],
    when: "Explaining, drafting, ideas. Not for anything recent.",
    try: "Explain what drives freight costs for a distributor, in plain language.",
  },
  {
    id: "search",
    icon: "globe",
    name: "Web search",
    hint: "A few current pages",
    time: "Under a minute",
    sources: "3–8 pages",
    out: ["The main container freight index rose about 8% this month.", "Two of the sources are from this week; one is a shipping company's own report."],
    when: "One current fact or a quick check.",
    try: "Search the web: what did container freight rates do this month? Give each source and its date.",
  },
  {
    id: "think",
    icon: "brain",
    name: "Extended thinking",
    hint: "Reasons longer, same sources",
    time: "A minute or two",
    sources: "Your files only",
    out: ["If rates stay 8% higher, moving two suppliers to quarterly orders saves more than it costs in storage.", "Assumption to check: warehouse space stays at today's price."],
    when: "Hard reasoning on what you gave it: plans, trade-offs, numbers.",
    try: "Think this through carefully: using the attached order history, should we order less often in larger loads? Show your assumptions.",
  },
  {
    id: "research",
    icon: "search",
    name: "Research",
    hint: "Dozens of sources, a cited report",
    time: "Several minutes",
    sources: "Dozens of sources",
    out: ["A cited report: rate trends by route, what's driving them, what other distributors are doing, and open questions.", "Every claim links to its source; conflicting sources are noted."],
    when: "A question you'd give an analyst for an afternoon.",
    try: "Research how freight costs have changed for mid-size distributors over the last two years and what they did about it. Cite every source.",
  },
];

export function SearchModes() {
  const [id, setId] = useState("search");
  const s = MODES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="Plain chat, web search, thinking or Research" />
      <Pick items={MODES} id={id} setId={setId}>
        <div className={c.mode}>
          <p className={c.modeAsk}>
            <Icon name="user" size={14} /> How are freight costs changing for distributors like us?
          </p>
          <div className={c.meters}>
            <span>
              <Icon name="clock" size={14} /> {s.time}
            </span>
            <span>
              <Icon name="doc" size={14} /> {s.sources}
            </span>
          </div>
          <ul className={c.modeOut}>
            {s.out.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <p className={c.fix}>
            <Icon name="check" size={14} /> <strong>Use it for:</strong> {s.when}
          </p>
        </div>
      </Pick>
      <TryIt items={MODES.map((m) => ({ label: m.name, text: m.try }))} />
    </div>
  );
}

/* ================= Reach your data: files Claude creates ================= */

const FILES: { id: string; icon: IconName; name: string; hint: string; ask: string }[] = [
  { id: "doc", icon: "doc", name: "Word document", hint: ".docx", ask: "Turn my meeting notes into a one-page project brief, as a Word document." },
  { id: "xls", icon: "gauge", name: "Excel workbook", hint: ".xlsx, with formulas", ask: "Build a workbook from these 12 supplier quotes: one row each, totals by month, and a chart." },
  { id: "ppt", icon: "artifacts", name: "PowerPoint deck", hint: ".pptx", ask: "Make a five-slide deck from this report for Monday's team meeting." },
  { id: "pdf", icon: "book", name: "PDF", hint: "ready to send", ask: "Fill in this order form from the email thread and save it as a PDF." },
];

function FilePreview({ id }: { id: string }) {
  if (id === "doc")
    return (
      <div className={c.page}>
        <strong className={c.pageTitle}>Project brief: new warehouse scanner rollout</strong>
        <span className={c.pageH}>Goal</span>
        <span className={c.lineFull} />
        <span className={c.lineMid} />
        <span className={c.pageH}>Timeline</span>
        <span className={c.lineFull} />
        <span className={c.lineShort} />
        <span className={c.pageH}>Owners and next steps</span>
        <span className={c.lineFull} />
        <span className={c.lineMid} />
      </div>
    );
  if (id === "xls")
    return (
      <div className={c.sheet}>
        <table>
          <thead>
            <tr>
              <th />
              <th>Supplier</th>
              <th>Jan</th>
              <th>Feb</th>
              <th>Mar</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Cedar Pallet", "4,100", "3,900", "4,250"],
              ["Harbor Fleet", "2,200", "2,350", "2,100"],
              ["Brightline", "5,600", "5,400", "5,900"],
            ].map((r, i) => (
              <tr key={r[0]}>
                <th>{i + 2}</th>
                {r.map((x) => (
                  <td key={x}>{x}</td>
                ))}
              </tr>
            ))}
            <tr className={c.total}>
              <th>5</th>
              <td>Total</td>
              <td>=SUM(B2:B4)</td>
              <td>11,650</td>
              <td>12,250</td>
            </tr>
          </tbody>
        </table>
        <div className={c.bars}>
          {[60, 55, 64, 48, 70, 66].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  if (id === "ppt")
    return (
      <div className={c.deck}>
        {["Q3 in one page", "Sales by region", "What changed", "Risks", "Next steps"].map((t, i) => (
          <motion.span key={t} className={c.slideThumb} data-first={i === 0 || undefined} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <em>{i + 1}</em>
            {t}
          </motion.span>
        ))}
      </div>
    );
  return (
    <div className={c.page}>
      <strong className={c.pageTitle}>Purchase order form</strong>
      {[
        ["Supplier", "Cedar Pallet Co."],
        ["Item", "Standard pallets × 400"],
        ["Deliver by", "March 3"],
        ["Approved by", "Ops manager"],
      ].map(([a, b]) => (
        <span key={a} className={c.formRow}>
          <span>{a}</span>
          <strong>{b}</strong>
        </span>
      ))}
      <span className={c.sign}>Signature: ____________</span>
    </div>
  );
}

export function Files() {
  const [id, setId] = useState("xls");
  const f = FILES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="Files Claude makes for you" />
      <Pick items={FILES} id={id} setId={setId}>
        <div className={c.fileStage}>
          <p className={c.modeAsk}>
            <Icon name="user" size={14} /> {f.ask}
          </p>
          <FilePreview id={id} />
          <p className={c.fix}>
            <Icon name="check" size={14} /> Open it, check the figures, then share. Ask for changes in the same chat.
          </p>
        </div>
      </Pick>
      <TryIt items={FILES.map((x) => ({ label: x.name, text: x.ask }))} />
    </div>
  );
}

/* ================= Put it to work: use cases by role ================= */

const ROLES: { id: string; icon: IconName; name: string; tasks: TryItem[] }[] = [
  {
    id: "sales",
    icon: "chat",
    name: "Sales",
    tasks: [
      { label: "Call prep", text: "Using our notes and their website, give me a one-page brief on [customer] before tomorrow's call: what they buy, open issues, three questions to ask." },
      { label: "Follow-up email", text: "Turn these call notes into a follow-up email: what we agreed, next steps with dates, under 150 words." },
      { label: "Objection answers", text: "List the five objections we hear most on [product] and a short, honest answer to each." },
    ],
  },
  {
    id: "finance",
    icon: "gauge",
    name: "Finance",
    tasks: [
      { label: "Variance notes", text: "Compare this month's actuals with budget in the attached file. Explain the five biggest variances in plain language, with the cell for each." },
      { label: "Invoice check", text: "Check these invoices against the contract rates and list any overcharge with the invoice number and clause." },
      { label: "Board summary", text: "Write a one-page summary of the quarter for the board: results, risks, and what we're asking for." },
    ],
  },
  {
    id: "ops",
    icon: "refresh",
    name: "Operations",
    tasks: [
      { label: "Process write-up", text: "Turn this voice note into a step-by-step procedure with owners, tools and a checklist at the end." },
      { label: "Supplier comparison", text: "Compare these three supplier quotes in a table: price, lead time, terms, risks. Recommend one and say why." },
      { label: "Incident summary", text: "Summarise this incident thread: what happened, impact, cause, actions and owners." },
    ],
  },
  {
    id: "hr",
    icon: "user",
    name: "People and HR",
    tasks: [
      { label: "Job posting", text: "Write a job posting for [role] from these notes: plain language, the must-haves only, and our benefits section." },
      { label: "Policy question", text: "Using our handbook, answer: how much parental leave do we offer? Quote the section." },
      { label: "Onboarding plan", text: "Make a first-two-weeks onboarding plan for a new [role], day by day." },
    ],
  },
  {
    id: "marketing",
    icon: "sparkle",
    name: "Marketing",
    tasks: [
      { label: "Campaign ideas", text: "Give me ten campaign ideas for [product] aimed at [audience], each with a one-line hook." },
      { label: "Repurpose", text: "Turn this article into a LinkedIn post, a short email and three social posts, keeping our tone." },
      { label: "Feedback themes", text: "Group these 200 survey comments into themes, with a count and a quote for each." },
    ],
  },
  {
    id: "support",
    icon: "mic",
    name: "Customer service",
    tasks: [
      { label: "Reply draft", text: "Draft a reply to this complaint: acknowledge the problem, explain what we'll do, and give a date. Warm, not wordy." },
      { label: "Help article", text: "Write a help article from these five tickets about the same problem: steps, screenshots to add, and when to contact us." },
      { label: "Weekly trends", text: "Summarise this week's tickets: top five issues, how many of each, and anything new." },
    ],
  },
];

export function Roles() {
  const [id, setId] = useState("sales");
  const r = ROLES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="What people in your role ask Claude" />
      <div className={c.roleTabs} role="tablist">
        {ROLES.map((x) => (
          <button key={x.id} type="button" role="tab" aria-pressed={id === x.id} aria-selected={id === x.id} onClick={() => setId(x.id)}>
            <Icon name={x.icon} size={16} /> {x.name}
          </button>
        ))}
      </div>
      <motion.ul key={id} className={c.roleCards} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {r.tasks.map((t, i) => (
          <li key={t.label}>
            <span className={c.roleNum}>{i + 1}</span>
            <strong>{t.label}</strong>
            <span>“{t.text}”</span>
          </li>
        ))}
      </motion.ul>
      <TryIt items={r.tasks} />
    </div>
  );
}

/* ================= Put it to work: other places Claude works ================= */

const PLACES: { id: string; icon: IconName; name: string; hint: string; good: string; ex: string }[] = [
  { id: "mobile", icon: "mic", name: "Phone app and voice", hint: "iOS and Android", good: "Talking a problem through on the move, photographing a whiteboard or a receipt, quick questions away from your desk.", ex: "Here's a photo of the whiteboard from our planning session. Turn it into a list of actions with owners." },
  { id: "chrome", icon: "globe", name: "Claude in Chrome", hint: "Browser extension", good: "Working across web pages: reading, comparing, filling in forms you approve.", ex: "Compare the three supplier pages open in my tabs and put price, delivery time and returns in a table." },
  { id: "excel", icon: "gauge", name: "Claude in Excel", hint: "Inside the workbook", good: "Explaining formulas, fixing errors and building new sheets without leaving the file.", ex: "Explain how the total in F12 is calculated, and check the range it sums." },
  { id: "ppt", icon: "artifacts", name: "Claude in PowerPoint", hint: "Inside the deck", good: "Drafting and tidying slides in your template.", ex: "Turn slide 4 into two slides and match the layout of slide 2." },
  { id: "slack", icon: "chat", name: "Claude in Slack", hint: "Where your team talks", good: "Catching up on a long thread, drafting a reply, answering from connected files.", ex: "Summarise this thread: decisions, open questions, who owns what." },
  { id: "desktop", icon: "keyboard", name: "Desktop app", hint: "Mac and Windows", good: "Everything in this course, plus Cowork, quick access from a keyboard shortcut, and files on your computer.", ex: "Read the files in my Downloads folder from this week and tell me which ones I still need to act on." },
];

export function Places() {
  const [id, setId] = useState("mobile");
  const p = PLACES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="Other places Claude works" />
      <Pick items={PLACES} id={id} setId={setId}>
        <div className={c.surface}>
          <div className={c.kv}>
            <span>Good for</span>
            <p>{p.good}</p>
          </div>
          <div className={c.kv}>
            <span>Try</span>
            <p className={c.quote}>“{p.ex}”</p>
          </div>
          <p className={c.foot}>Your admin decides which of these are turned on for you.</p>
        </div>
      </Pick>
      <TryIt items={[{ label: p.name, text: p.ex }]} />
    </div>
  );
}

/* ================= Wrap-up: quiz ================= */

const QUIZ: { q: string; opts: string[]; a: number; why: string }[] = [
  {
    q: "Claude gives you a contract date with no source. What do you do?",
    opts: ["Use it: Claude is usually right", "Ask which section it comes from, and check it", "Ask the same question in a new chat"],
    a: 1,
    why: "A date without a source can be made up. Ask for the section and look at it.",
  },
  {
    q: "You need this week's news on a supplier. What do you turn on?",
    opts: ["Extended thinking", "Web search", "A Project"],
    a: 1,
    why: "Claude's knowledge stops at a date. Web search brings in current pages.",
  },
  {
    q: "You write the same monthly report with the same template and files. Where should they live?",
    opts: ["Pasted into each new chat", "In a Project", "In memory"],
    a: 1,
    why: "A Project keeps the instructions and files for every chat inside it.",
  },
  {
    q: "Five people should run a review the same way every time. What do you make?",
    opts: ["A Skill", "A long prompt in an email", "An Artifact"],
    a: 0,
    why: "A Skill is a saved method anyone can run.",
  },
  {
    q: "Which is fine to paste into a personal, unapproved account?",
    opts: ["A customer contract", "A public press release", "Staff salaries"],
    a: 1,
    why: "Only public material. Confidential files go in your company's approved account.",
  },
  {
    q: "You want 30 receipts turned into an expense report while you do other work. Which fits?",
    opts: ["A chat, one receipt at a time", "Cowork", "Research"],
    a: 1,
    why: "Cowork handles multi-step work on your files and hands you the result to review.",
  },
];

export function Quiz() {
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(QUIZ.map(() => null));
  const q = QUIZ[i];
  const pick = picks[i];
  const score = picks.filter((p, j) => p === QUIZ[j].a).length;
  const answered = picks.filter((p) => p !== null).length;
  const choose = (o: number) => setPicks((ps) => ps.map((p, j) => (j === i && p === null ? o : p)));
  return (
    <div>
      <Head title="Check yourself: six questions" />
      <div className={c.quiz}>
        <ol className={c.quizNav}>
          {QUIZ.map((x, j) => (
            <li key={x.q}>
              <button type="button" aria-pressed={j === i} data-res={picks[j] === null ? undefined : picks[j] === x.a ? "ok" : "bad"} onClick={() => setI(j)}>
                {j + 1}
              </button>
            </li>
          ))}
          <li className={c.score}>
            {answered === 0 ? "6 to go" : `${score} of ${answered} right`}
          </li>
        </ol>
        <motion.div key={i} className={c.quizCard} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <p className={c.quizQ}>{q.q}</p>
          <div className={c.opts}>
            {q.opts.map((o, j) => (
              <button
                key={o}
                type="button"
                className={c.opt}
                disabled={pick !== null}
                data-res={pick === null ? undefined : j === q.a ? "ok" : j === pick ? "bad" : undefined}
                onClick={() => choose(j)}
              >
                <span>{String.fromCharCode(65 + j)}</span>
                {o}
              </button>
            ))}
          </div>
          <div className={c.quizFoot}>
            {pick !== null && (
              <p className={c.fix}>
                <Icon name={pick === q.a ? "check" : "x"} size={14} /> {q.why}
              </p>
            )}
            {pick !== null && i < QUIZ.length - 1 && (
              <button type="button" className={c.next} onClick={() => setI(i + 1)}>
                Next question <Icon name="arrowRight" size={14} />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ================= Every module: your turn, then a quick check ================= */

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
            <span className={c.label}>Try it in Claude</span>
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

export const CheckMeet = checkpoint(
  {
    title: "what Claude is for",
    steps: ["Open Claude and paste the prompt below.", "Pick one task from its list that you'd hand off.", "Ask it to do that task, then read the answer as its reviewer."],
    prompt: "I work as [your role]. List ten tasks from a typical week of mine that you could help with, and for each say whether I should hand it off, work on it with you, or keep it.",
  },
  [
    { q: "Which task should stay yours?", opts: ["Drafting a newsletter", "Approving a refund outside policy", "Summarising a long report"], a: 1, why: "A decision with your name on it stays with you." },
    { q: "Which job fits Cowork better than a chat?", opts: ["Rewording a paragraph", "Turning a folder of receipts into a report", "Explaining a term"], a: 1, why: "Multi-step work on files is what Cowork is for." },
  ],
);

export const CheckPrompts = checkpoint(
  {
    title: "rewrite one of your prompts",
    steps: ["Find a prompt you sent this week.", "Rewrite it with context, task, sources, output and checks.", "Run both and compare the answers."],
    prompt: "Here is a prompt I used: [paste]. Rewrite it so it states my context, the task, which sources to use, the output I want and how to flag anything unsure. Then ask me anything you still need.",
  },
  [
    { q: "The answer is close but too long. Best next move?", opts: ["Start a new chat", "Say exactly what to cut", "Regenerate it"], a: 1, why: "Specific feedback in the same chat keeps everything that already works." },
    { q: "Why paste an example of what you want?", opts: ["It shows the format and tone", "It makes Claude check facts", "It saves usage"], a: 0, why: "Claude copies the shape of a good example." },
  ],
);

export const CheckOutput = checkpoint(
  {
    title: "check an answer",
    steps: ["Attach a file you know well.", "Ask for a summary.", "Check two claims against the file yourself."],
    prompt: "Summarise the attached file in five points. After each point, quote the sentence it comes from, and mark any point you can't support with a quote.",
  },
  [
    { q: "Claude quotes a clause you can't find in the file. Most likely?", opts: ["It's on a page you skipped", "It filled a gap with something plausible", "The file is damaged"], a: 1, why: "Ask where it came from, and treat it as unsupported until you see it." },
    { q: "Where does a customer contract belong?", opts: ["Any account, incognito", "Your company's approved account", "Nowhere near Claude"], a: 1, why: "Confidential, so it goes in the account your company approves." },
  ],
);

export const CheckData = checkpoint(
  {
    title: "use a file and the web",
    steps: ["Attach a document and ask about one section of it.", "Turn on web search and ask about something from this week.", "Check the date and publisher of each source."],
    prompt: "Search the web: what changed this month in [topic I follow]? List each change with the source, publisher and date.",
  },
  [
    { q: "You need a cited overview built from dozens of sources.", opts: ["Web search", "Research", "Extended thinking"], a: 1, why: "Research reads widely and cites every claim." },
    { q: "Claude made you a spreadsheet. Before you share it?", opts: ["Send it as is", "Open it and check the figures", "Ask Claude whether it's right"], a: 1, why: "A file Claude made gets the same checks as an answer." },
  ],
);

export const CheckArtifacts = checkpoint(
  {
    title: "make a small tool",
    steps: ["Ask for a tracker for something you follow.", "Change one column by asking.", "Add a filter or a chart the same way."],
    prompt: "Make me a simple tracker for [things I follow, such as open orders], with columns for item, owner, next date and status, and a filter by status.",
  },
  [
    { q: "How do you change an Artifact?", opts: ["Edit its code", "Ask for the change in the same chat", "Start a new chat"], a: 1, why: "Say what to change and Claude updates it in place." },
    { q: "Before you share an Artifact outside your team, check that…", opts: ["the colours match", "it holds no confidential data", "it's under 1 MB"], a: 1, why: "Whatever it shows, everyone with the link sees." },
  ],
);

export const CheckSaved = checkpoint(
  {
    title: "save repeat work",
    steps: ["Pick a task you do every week or month.", "Make a Project with its template and instructions.", "Run the task in it with a one-line prompt."],
    prompt: "Help me set up a Project for [weekly task]. Write the instructions it should hold, and list the files I should add.",
  },
  [
    { q: "Same files and instructions every month: where do they go?", opts: ["A Project", "A Skill", "A new chat each time"], a: 0, why: "A Project keeps them for every chat inside it." },
    { q: "Five people should run a review the same way.", opts: ["A Project", "A Skill", "Memory"], a: 1, why: "A Skill is a method anyone can run." },
  ],
);

export const CheckReach = checkpoint(
  {
    title: "reach your own tools",
    steps: ["Turn on one connector you're allowed to use, such as your calendar.", "Ask a question only that tool can answer.", "Check the answer against the tool itself."],
    prompt: "Using my calendar, what's on this week that I should prepare for? For each item, say what to prepare and by when.",
  },
  [
    { q: "A connector gives Claude…", opts: ["Access to everything in the company", "The access you already have", "Admin rights"], a: 1, why: "It can only see what you can open." },
    { q: "You want three web pages compared in your browser.", opts: ["Claude in Chrome", "Claude in Excel", "The phone app"], a: 0, why: "Chrome reads the pages you have open." },
  ],
);

/* ================= Capstone: your own task, end to end ================= */

const CAP_TASKS: { name: string; ctx: string; task: string; src: string; out: string }[] = [
  { name: "Weekly status update", ctx: "I lead a team of six and report to my manager every Friday.", task: "Draft this week's status update.", src: "My notes and the project tracker attached.", out: "Under 150 words: wins, risks, next week." },
  { name: "Meeting follow-up", ctx: "I ran a planning meeting with two suppliers today.", task: "Write the follow-up email.", src: "My meeting notes below.", out: "Decisions, actions with owners and dates, under 200 words." },
  { name: "Monthly numbers", ctx: "I prepare the monthly sales summary for leadership.", task: "Explain what changed this month.", src: "This month's and last month's spreadsheets.", out: "Five bullets, biggest change first, each with its cell." },
  { name: "Customer reply", ctx: "I handle escalated customer complaints.", task: "Draft a reply to this complaint.", src: "The email thread and our refund policy.", out: "Warm, plain, a clear next step and date." },
];

const CAP_STEPS = ["Pick a task", "Write the prompt", "Check the result", "Save it for next time"];
const FOUR = ["Stakes: who is affected if this is wrong?", "Source: where in the file does it say that?", "Assumptions: what did it take for granted?", "Sign-off: who confirms it before it's sent?"];

export function Capstone() {
  const [step, setStep] = useState(0);
  const [t, setT] = useState(0);
  const [f, setF] = useState({ ...CAP_TASKS[0] });
  const [checked, setChecked] = useState<number[]>([]);
  const [again, setAgain] = useState<boolean | null>(null);
  const [others, setOthers] = useState<boolean | null>(null);
  const pickTask = (i: number) => {
    setT(i);
    setF({ ...CAP_TASKS[i] });
  };
  const prompt = `${f.ctx} ${f.task} Use only ${f.src.replace(/\.$/, "").toLowerCase()}. Output: ${f.out} Flag anything you're unsure of.`;
  const save = again === false ? "Keep the prompt in your notes. No setup needed." : others ? "Turn it into a Skill so everyone runs it the same way." : again ? "Put it in a Project with the files and instructions." : null;
  return (
    <div>
      <Head title="Capstone: one task of yours, end to end" />
      <div className={c.cap}>
        <div className={c.pickList}>
          {CAP_STEPS.map((s, i) => (
            <button key={s} type="button" className={c.pickBtn} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span className={c.pickIcon}>{i + 1}</span>
              <span className={c.pickName}>{s}</span>
            </button>
          ))}
        </div>
        <motion.div key={step} className={c.capStage} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          {step === 0 && (
            <>
              <h2>Pick something you do every week. Start from one of these, or edit it in the next step.</h2>
              <div className={c.capTasks}>
                {CAP_TASKS.map((x, i) => (
                  <button key={x.name} type="button" data-on={t === i || undefined} onClick={() => pickTask(i)}>
                    <strong>{x.name}</strong>
                    <br />
                    {x.task}
                  </button>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2>Make it yours. The prompt updates as you type.</h2>
              {(["ctx", "task", "src", "out"] as const).map((k) => (
                <label key={k} className={c.capField}>
                  <span>{{ ctx: "Context", task: "Task", src: "Sources", out: "Output" }[k]}</span>
                  <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
                </label>
              ))}
              <p className={c.capOut}>{prompt}</p>
            </>
          )}
          {step === 2 && (
            <>
              <h2>Run it in Claude, then go through the four checks.</h2>
              <ul className={c.capChecks}>
                {FOUR.map((x, i) => (
                  <li key={x}>
                    <label>
                      <input type="checkbox" checked={checked.includes(i)} onChange={() => setChecked((d) => (d.includes(i) ? d.filter((y) => y !== i) : [...d, i]))} />
                      {x}
                    </label>
                  </li>
                ))}
              </ul>
              <p className={c.capVerdict}>{checked.length === 4 ? "Ready to use." : `${4 - checked.length} check${4 - checked.length === 1 ? "" : "s"} to go.`}</p>
            </>
          )}
          {step === 3 && (
            <>
              <h2>Will you do this again?</h2>
              <div className={c.cpOpts}>
                <button type="button" data-res={again === true ? "ok" : undefined} onClick={() => setAgain(true)}>
                  Yes, regularly
                </button>
                <button type="button" data-res={again === false ? "ok" : undefined} onClick={() => setAgain(false)}>
                  Probably not
                </button>
              </div>
              {again && (
                <>
                  <h2>Should other people run it the same way?</h2>
                  <div className={c.cpOpts}>
                    <button type="button" data-res={others === true ? "ok" : undefined} onClick={() => setOthers(true)}>
                      Yes
                    </button>
                    <button type="button" data-res={others === false ? "ok" : undefined} onClick={() => setOthers(false)}>
                      Just me
                    </button>
                  </div>
                </>
              )}
              {save && <p className={c.capVerdict}>{save}</p>}
            </>
          )}
        </motion.div>
      </div>
      <TryIt items={[{ label: "Your prompt", text: prompt }]} />
    </div>
  );
}

/* ================= Wrap-up: where to go next ================= */

const COURSES: { n: string; title: string; who: string; learn: string[]; href: string }[] = [
  { n: "201", title: "Build for your team", who: "For people who want others to reuse their work", learn: ["Skills others can run", "Shared Projects and connectors", "Artifacts as team tools", "Hand-offs and schedules"], href: "../claude-201/" },
  { n: "301", title: "Agents and automation", who: "For people who want Claude to act, not only answer", learn: ["How agents work", "Cowork and Claude in Chrome in depth", "Connectors, MCP and Claude Code", "Testing and watching automations"], href: "../claude-301/" },
  { n: "401", title: "Lead AI adoption", who: "For managers, admins and AI champions", learn: ["Choosing use cases", "Policy, admin and security", "Measuring value", "Rolling out training"], href: "../claude-401/" },
];

export function NextCourses() {
  return (
    <div>
      <Head title="Where to go after 101" />
      <ol className={c.ladder}>
        {COURSES.map((x, i) => (
          <li key={x.n}>
            <a className={c.rung} data-step={i + 1} href={x.href}>
              <span className={c.rungNum}>Claude {x.n}</span>
              <strong>{x.title}</strong>
              <em>{x.who}</em>
              <ul>
                {x.learn.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ol>
      <TryIt items={[{ label: "This week", text: "Here's a task I do every week: [task]. Help me turn it into a Project I can reuse, and tell me what to check each time." }]} />
    </div>
  );
}
