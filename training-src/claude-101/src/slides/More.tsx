import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Thread, You, Reply, MiniTable } from "../components/Chat";
import u from "./slides.module.css";
import m from "./More.module.css";

/* ================= Section 1 additions: the right tool ================= */

const TOOLS: { icon: IconName; name: string; use: string; ex: string }[] = [
  {
    icon: "chat",
    name: "The assistant you already have",
    use: "Quick email, calendar and meeting triage, small edits inside your office apps.",
    ex: "Sort this morning's inbox.",
  },
  {
    icon: "sparkle",
    name: "Claude",
    use: "Work that needs your company's documents, a Skill, a connector, or several steps.",
    ex: "Which contracts renew in the next 90 days?",
  },
  {
    icon: "artifacts",
    name: "Claude in Excel or PowerPoint",
    use: "Keep working on a file once the first draft exists.",
    ex: "How is the total in F12 calculated?",
  },
  {
    icon: "doc",
    name: "Your existing reports",
    use: "Still the source for the figures they already provide. Use Claude to analyse their output.",
    ex: "Explain the three biggest changes in this month's report.",
  },
];

export function RightTool() {
  return (
    <div>
      <Head title="One rule for choosing a tool" />
      <p className={m.rule}>
        If the task doesn't need your company's documents, a Skill or several steps, start with the tool you already have.
      </p>
      <div className={m.tools}>
        {TOOLS.map((t) => (
          <div key={t.name} className={m.tool}>
            <span className={m.toolIcon}>
              <Icon name={t.icon} size={20} />
            </span>
            <span className={m.toolName}>{t.name}</span>
            <span className={m.toolUse}>{t.use}</span>
            <span className={m.toolEx}>“{t.ex}”</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type Answer = { ask: string; lines?: string[]; table?: { head: string[]; rows: string[][] }; from: string[]; check: string };

const SOURCES: { id: string; icon: IconName; name: string; reads: string; ans: Answer }[] = [
  {
    id: "files",
    icon: "clip",
    name: "Files you attach",
    reads: "files in this chat",
    ans: {
      ask: "What changed between the old supplier agreement and this new draft?",
      lines: ["Payment terms move from 30 to 45 days (section 4.2).", "Late-delivery credit drops from 5% to 2% (section 7.1).", "Renewal is now automatic unless cancelled 90 days ahead (section 12)."],
      from: ["Supplier agreement v3.docx", "Supplier agreement v4.docx"],
      check: "Are these the latest versions?",
    },
  },
  {
    id: "project",
    icon: "projects",
    name: "Project files",
    reads: "the Project's files",
    ans: {
      ask: "Draft a quote for 200 units of the standard shelving kit.",
      lines: ["200 × $84.50 list price = $16,900.", "Volume discount (150+ units): 8%, so $15,548.", "Freight to Zone 2: $420. Quote total: $15,968, valid 30 days."],
      from: ["Price list 2026.pdf", "Discount policy.docx", "Freight zones.xlsx"],
      check: "Did someone replace last month's price list?",
    },
  },
  {
    id: "connectors",
    icon: "plug",
    name: "Connectors",
    reads: "your connected apps",
    ans: {
      ask: "What did I promise customers this week, and what's still open?",
      table: {
        head: ["Customer", "Promise", "Status"],
        rows: [
          ["Harbor Foods", "Revised quote by Friday", "Open"],
          ["Pine Ridge Co.", "Delivery date confirmed", "Done"],
          ["Mill Street Cafe", "Sample kit shipped", "Open"],
          ["Westgate Retail", "Call back about returns", "Overdue"],
        ],
      },
      from: ["Email · 14 threads", "Calendar · 6 meetings", "Drive · 2 files"],
      check: "When did each system last update?",
    },
  },
  {
    id: "web",
    icon: "globe",
    name: "Web search",
    reads: "public web pages",
    ans: {
      ask: "What do the new packaging labelling rules mean for our products?",
      lines: ["Recycling symbols become required on retail packaging from July 2027.", "Our shelving kits are affected; bulk pallets are exempt.", "Suppliers must show compliance by the first renewal after that date."],
      from: ["Government guidance page · updated Oct 2026", "Industry association summary"],
      check: "Who published it, and when?",
    },
  },
  {
    id: "memory",
    icon: "brain",
    name: "Memory and instructions",
    reads: "what you've told it",
    ans: {
      ask: "Draft my weekly update.",
      lines: ["Sales: 42 orders, up 6% on last week.", "Risk: two late deliveries from one supplier; follow-up booked Tuesday.", "Next week: finish the Harbor Foods quote and the Q1 price review."],
      from: ["Memory · your weekly update format", "Instructions · numbers first, under 150 words"],
      check: "Is anything Claude remembers out of date?",
    },
  },
];

export function Sources() {
  const [id, setId] = useState("connectors");
  const idx = SOURCES.findIndex((x) => x.id === id);
  const s = SOURCES[idx];
  const n = SOURCES.length;
  return (
    <div>
      <Head title="Where Claude's answers come from" />
      <div className={m.ragWrap}>
        <div className={m.ragCol}>
          <span className={m.ragLabel}>Your sources</span>
          <div className={m.sourceList} role="tablist" aria-orientation="vertical">
            {SOURCES.map((x) => (
              <div key={x.id} className={m.sourceCell}>
                <button type="button" role="tab" aria-selected={id === x.id} className={m.source} onClick={() => setId(x.id)}>
                  <Icon name={x.icon} size={18} />
                  {x.name}
                </button>
              </div>
            ))}
          </div>
        </div>
        <svg className={m.ragLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {SOURCES.map((x, i) => {
            const y = ((i + 0.5) / n) * 100;
            const on = i === idx;
            return <path key={x.id} d={`M0 ${y} C 55 ${y}, 45 50, 100 50`} className={on ? m.lineOn : m.lineOff} vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        <div className={m.ragMid}>
          <div className={m.sourceHub}>
            <span className={m.hubMark}>
              <Icon name="sparkle" size={28} />
            </span>
            <strong>Claude</strong>
            <span>Reads {s.reads}</span>
          </div>
          <span className={m.hubNote}>Only what you can already access</span>
        </div>
        <svg className={m.ragOut} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 L 100 50" className={m.lineOn} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className={m.ragCol}>
          <span className={m.ragLabel}>What you get back</span>
          <motion.div key={id} className={m.answer} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            <div className={m.ansAsk}>
              <Icon name="user" size={14} />
              {s.ans.ask}
            </div>
            <div className={m.ansBody}>
              {s.ans.lines && (
                <ul className={m.ansLines}>
                  {s.ans.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
              {s.ans.table && (
                <table className={m.ansTable}>
                  <thead>
                    <tr>
                      {s.ans.table.head.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.ans.table.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, j) => (
                          <td key={j} data-status={j === 2 ? c : undefined}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className={m.ansFrom}>
              <span>Pulled from</span>
              {s.ans.from.map((f) => (
                <span key={f} className={m.chip}>
                  <Icon name={s.icon} size={12} />
                  {f}
                </span>
              ))}
            </div>
            <div className={m.ansCheck}>
              <Icon name="check" size={14} />
              Before you use it: {s.ans.check}
            </div>
          </motion.div>
        </div>
      </div>
      <TryIt items={[{ label: "After any answer", text: "Where did each part of that answer come from? List the file, system or page, and how current it is." }]} />
    </div>
  );
}

/* ================= Automate and review ================= */

const PLAN = ["Read the agreement", "Find the setup fields", "Find every key date", "Build the workbook", "Check each date against its section"];

export function HandOff() {
  const [mode, setMode] = useState<"ask" | "hand">("hand");
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (mode !== "hand") return;
    setStep(0);
    const t = window.setInterval(() => setStep((s) => (s >= PLAN.length ? s : s + 1)), 700);
    return () => window.clearInterval(t);
  }, [mode]);
  return (
    <div>
      <Head title="Ask, or hand it off" />
      <div className={u.split}>
        <div className={m.modePanel}>
          <div className={m.modeTabs} role="tablist">
            <button type="button" role="tab" aria-selected={mode === "ask"} onClick={() => setMode("ask")}>
              <Icon name="chat" size={16} /> Ask
            </button>
            <button type="button" role="tab" aria-selected={mode === "hand"} onClick={() => setMode("hand")}>
              <Icon name="arrowRight" size={16} /> Hand off
            </button>
          </div>
          {mode === "ask" ? (
            <Thread>
              <You>What's the notice period in the Brightline agreement?</You>
              <Reply version="ask">
                <p>90 days before the term ends: by Nov 30, 2027 (§2.3).</p>
              </Reply>
              <You>And can we exit early?</You>
              <Reply version="ask2" delay={1400}>
                <p>Yes, with 60 days' notice and a fee of two months' charges (§11.4).</p>
              </Reply>
            </Thread>
          ) : (
            <div className={m.task}>
              <p className={m.taskAsk}>“Build a two-tab workbook from the Brightline agreement: Setup (parties, term, rates) and Key dates, each with its section.”</p>
              <span className={m.taskLabel}>Claude's plan</span>
              <ol className={m.plan}>
                {PLAN.map((p, i) => (
                  <li key={p} data-state={i < step ? "done" : i === step ? "now" : undefined}>
                    <span>{i < step ? <Icon name="check" size={13} stroke={2.4} /> : i + 1}</span>
                    {p}
                  </li>
                ))}
              </ol>
              <div className={m.file} data-ready={step >= PLAN.length || undefined}>
                <Icon name="doc" size={18} /> Brightline key dates.xlsx
                <span>{step >= PLAN.length ? "Ready" : "Building…"}</span>
              </div>
            </div>
          )}
        </div>
        <div className={u.stack}>
          <div className={u.detail}>
            <span className={u.detailKicker}>{mode === "ask" ? "Ask (chat)" : "Hand off"}</span>
            <h2 className={u.detailTitle}>{mode === "ask" ? "Think with Claude" : "A task that ends in a file"}</h2>
            <p>
              {mode === "ask"
                ? "Questions, drafts and analysis. You steer every step."
                : "A multi-step task that ends in a finished file. Claude shows its plan and each step."}
            </p>
          </div>
          <ul className={m.control}>
            <li>
              <Icon name="search" size={16} /> See the plan before it starts
            </li>
            <li>
              <Icon name="refresh" size={16} /> Watch each step
            </li>
            <li>
              <Icon name="x" size={16} /> Stop or redirect at any point
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const SCHEDULE_PROMPT =
  "Every Monday at 8:00 AM, list our vendor contracts that renew in the next 90 days. Add each one's notice deadline, this year's spend and any late deliveries, and flag the ones we should review before the deadline.";

export function Schedule() {
  const [ran, setRan] = useState(false);
  return (
    <div>
      <Head title="Put it on a schedule" />
      <div className={m.schedule}>
        <div className={m.today}>
          <span className={u.detailKicker}>Today</span>
          <div className={m.exports}>
            <span>Contract list</span>
            <span>Spend report</span>
            <span>Delivery log</span>
          </div>
          <p>Three exports, one spreadsheet, rebuilt every week.</p>
        </div>
        <div className={m.ask}>
          <span className={u.detailKicker}>What you'd ask Claude</span>
          <p>“{SCHEDULE_PROMPT}”</p>
          <button type="button" className={u.btn} onClick={() => setRan(true)} disabled={ran}>
            <Icon name="clock" /> {ran ? "Monday, 8:00 AM" : "Run it Monday"}
          </button>
        </div>
        <div className={m.brief} data-on={ran || undefined}>
          {ran ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className={m.briefHead}>
                <Icon name="bell" size={16} /> Renewals to review · Mon · 8:00 AM
              </div>
              <MiniTable
                head={["Contract", "Notice by", "Note"]}
                rows={[
                  ["Brightline logistics", "Nov 30", "3 late deliveries this quarter"],
                  ["Cedar Pallet", "Dec 12", "Spend up 18%"],
                  ["Harbor Fleet", "Jan 9", "On track"],
                ]}
                flag={[0]}
              />
              <p className={m.briefFoot}>Arrives on its own, with the source for each line to check.</p>
            </motion.div>
          ) : (
            <p className={m.briefEmpty}>The list will arrive here.</p>
          )}
        </div>
      </div>
      <p className={u.disclaimer}>Scheduled tasks are under Scheduled in the sidebar and run in the cloud, even with your laptop asleep. Paid plans; your admin may need to turn them on.</p>
      <TryIt items={[{ label: "Ask for a scheduled task", text: SCHEDULE_PROMPT }]} />
    </div>
  );
}

const WB_SETUP: [string, string, string][] = [
  ["Supplier", "Brightline Logistics", "§1.1"],
  ["Term", "Mar 1, 2025 – Feb 28, 2028", "§2.1"],
  ["Base rate", "$4,200 / month", "§5.1"],
  ["Price increases", "Up to 4% a year", "§5.2"],
];
const WB_DATES: [string, string, string][] = [
  ["Notice deadline", "Nov 30, 2027", "§2.3"],
  ["Price review", "Jan 15 each year", "§5.2"],
  ["Service review", "Quarterly", "§7.3"],
  ["Term ends", "Feb 28, 2028", "§2.1"],
];

export function Workbook() {
  const [tab, setTab] = useState<"setup" | "dates">("dates");
  const rows = tab === "setup" ? WB_SETUP : WB_DATES;
  return (
    <div>
      <Head title="From a contract to a finished workbook" />
      <div className={u.split}>
        <div className={m.sheet}>
          <div className={m.sheetBar}>
            <Icon name="doc" size={16} /> Brightline key dates.xlsx
          </div>
          <table className={m.grid}>
            <thead>
              <tr>
                <th />
                <th>A</th>
                <th>B</th>
                <th>C</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td className={m.hcell}>{tab === "setup" ? "Field" : "Date"}</td>
                <td className={m.hcell}>Value</td>
                <td className={m.hcell}>Section</td>
              </tr>
              {rows.map((r, i) => (
                <tr key={r[0]}>
                  <td>{i + 2}</td>
                  <td>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={m.sheetTabs} role="tablist">
            <button type="button" role="tab" aria-selected={tab === "setup"} onClick={() => setTab("setup")}>
              Setup
            </button>
            <button type="button" role="tab" aria-selected={tab === "dates"} onClick={() => setTab("dates")}>
              Key dates
            </button>
          </div>
        </div>
        <div className={u.stack}>
          <div className={u.detail}>
            <span className={u.detailKicker}>The request</span>
            <p>A two-tab workbook with the setup fields and key dates, each with its section.</p>
          </div>
          <ul className={m.control}>
            <li>
              <Icon name="check" size={16} /> Every value carries its section, so you can check it
            </li>
            <li>
              <Icon name="doc" size={16} /> A real .xlsx you download and keep
            </li>
            <li>
              <Icon name="artifacts" size={16} /> Open it in Excel and keep asking
            </li>
          </ul>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Attach a contract, send",
            text: "Build an Excel workbook from the attached contract. Tab 1 Setup: parties, term, rates. Tab 2 Key dates: every date or deadline. Add the section number for each value. Flag anything unclear.",
          },
        ]}
      />
    </div>
  );
}

const XL_QS: { id: string; q: string; cells: string[]; a: string }[] = [
  { id: "total", q: "How is the total in D7 calculated? Which cells feed it?", cells: ["D3", "D4", "D5", "D6", "D7"], a: "D7 is =SUM(D3:D6): the four monthly charges above it." },
  { id: "high", q: "The fuel line looks high. Show me the formula and its inputs.", cells: ["B5", "C5", "D5"], a: "D5 is =B5*C5: 1,400 litres at $2.10. B5 is double last month's, so check the delivery log." },
  { id: "odd", q: "Is any formula in column D different from the others?", cells: ["D6"], a: "D6 is a typed number (600), not =B6*C6 like the rows above it." },
];
const XL_ROWS: [string, string, string, string][] = [
  ["Base rate", "1", "4,200", "4,200"],
  ["Handling", "320", "1.50", "480"],
  ["Fuel", "1,400", "2.10", "2,940"],
  ["Storage", "12", "50", "600"],
];

export function ExcelCheck() {
  const [id, setId] = useState("total");
  const q = XL_QS.find((x) => x.id === id)!;
  const on = (c: string) => q.cells.includes(c) || undefined;
  return (
    <div>
      <Head title="Check a figure with Claude in Excel" />
      <div className={u.split}>
        <div className={m.sheet}>
          <div className={m.sheetBar}>
            <Icon name="doc" size={16} /> Brightline invoice check.xlsx
          </div>
          <table className={m.grid}>
            <thead>
              <tr>
                <th />
                <th>A</th>
                <th>B</th>
                <th>C</th>
                <th>D</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2</td>
                <td className={m.hcell}>Charge</td>
                <td className={m.hcell}>Qty</td>
                <td className={m.hcell}>Rate</td>
                <td className={m.hcell}>Amount</td>
              </tr>
              {XL_ROWS.map((r, i) => (
                <tr key={r[0]}>
                  <td>{i + 3}</td>
                  <td>{r[0]}</td>
                  <td data-on={on(`B${i + 3}`)}>{r[1]}</td>
                  <td data-on={on(`C${i + 3}`)}>{r[2]}</td>
                  <td data-on={on(`D${i + 3}`)}>{r[3]}</td>
                </tr>
              ))}
              <tr>
                <td>7</td>
                <td className={m.hcell}>Total</td>
                <td />
                <td />
                <td className={m.hcell} data-on={on("D7")}>
                  8,220
                </td>
              </tr>
            </tbody>
          </table>
          <div className={m.addin}>
            <span className={m.addinHead}>
              <Icon name="sparkle" size={14} /> Claude
            </span>
            <motion.p key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {q.a}
            </motion.p>
          </div>
        </div>
        <div className={u.stack}>
          <span className={u.detailKicker}>Ask the add-in</span>
          {XL_QS.map((x) => (
            <button key={x.id} type="button" className={m.askBtn} aria-pressed={id === x.id} onClick={() => setId(x.id)}>
              “{x.q}”
            </button>
          ))}
          <div className={u.tip}>
            <Icon name="check" /> Claude points to the cells it used. You check those inputs against the source. The number is still yours.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= Art of the possible ================= */

const FURTHER: { title: string; ask: string; tag: string }[] = [
  { title: "Spot", ask: "Which vendor contracts renew in the next 90 days? Pull each notice date and this year's spend.", tag: "Chat" },
  { title: "Share", ask: "Make a team dashboard of those contracts, with a link to each one.", tag: "Artifact" },
  { title: "Repeat", ask: "Every Monday at 7:00 AM, refresh it and tell me what changed.", tag: "Scheduled task" },
  { title: "Act", ask: "Draft a notice letter in our letter style for anything due within 30 days.", tag: "Skill" },
];

export function Further() {
  const [n, setN] = useState(0);
  return (
    <div>
      <Head title="One step further: four requests, one conversation" />
      <ol className={m.further}>
        {FURTHER.map((f, i) => (
          <li key={f.title}>
            <button type="button" className={m.furtherStep} aria-pressed={i <= n} onClick={() => setN(i)}>
              <span className={m.furtherNum}>{i + 1}</span>
              <span className={m.furtherTitle}>{f.title}</span>
              <span className={m.furtherAsk}>“{f.ask}”</span>
              <span className={m.tag}>{f.tag}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className={m.furtherOut}>
        <motion.div key={n} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          {n === 0 && (
            <MiniTable
              head={["Contract", "Notice by", "Spend this year"]}
              rows={[
                ["Brightline logistics", "Nov 30", "$50,400"],
                ["Cedar Pallet", "Dec 12", "$38,900"],
                ["Harbor Fleet", "Jan 9", "$22,100"],
              ]}
            />
          )}
          {n === 1 && (
            <div className={m.dash}>
              {[
                ["Brightline", "Nov 30", "Review"],
                ["Cedar Pallet", "Dec 12", "Review"],
                ["Harbor Fleet", "Jan 9", "On track"],
              ].map(([a, b, c]) => (
                <div key={a} data-warn={c === "Review" || undefined}>
                  <strong>{a}</strong>
                  <span>Notice by {b}</span>
                  <em>{c}</em>
                </div>
              ))}
            </div>
          )}
          {n === 2 && (
            <div className={m.note}>
              <Icon name="bell" size={16} /> <strong>Mon · 7:00 AM.</strong> One change since last week: Cedar Pallet's spend passed $40,000.
            </div>
          )}
          {n === 3 && (
            <div className={m.letter}>
              <p>
                <strong>To:</strong> Brightline Logistics · <strong>Re:</strong> Notice under §2.3
              </p>
              <p>We're writing to let you know that Lakeshore Supply Co. will review the agreement before renewal…</p>
            </div>
          )}
        </motion.div>
        <p className={m.furtherFoot}>Each step still gets the four checks.</p>
      </div>
    </div>
  );
}

const FIVE: { icon: IconName; title: string; body: string; tag: string; prompt: string }[] = [
  { icon: "sun", title: "A brief every morning", body: "This week's deadlines, waiting for you at 7:00 AM.", tag: "Scheduled task", prompt: "Every weekday at 7:00 AM, list this week's contract and invoice deadlines from my files, most urgent first." },
  { icon: "clock", title: "Checklist to calendar", body: "Every date in a contract becomes a reminder.", tag: "Calendar connector", prompt: "Turn every key date in the attached contract into a calendar reminder two weeks ahead, with the section in the note." },
  { icon: "check", title: "Today's to-do list", body: "One list from your email, calendar and open items.", tag: "Email and calendar connectors", prompt: "Make me today's to-do list from my inbox, my calendar and the open items in this tracker, most urgent first." },
  { icon: "artifacts", title: "A status dashboard", body: "One page showing where every order or project stands.", tag: "Works in chat", prompt: "Make a dashboard from this tracker: each item's stage, next date, owner and what's late." },
  { icon: "copy", title: "The same job, fifty times", body: "Summarise every file in a batch into one template.", tag: "Works in chat, in batches", prompt: "Summarise each attached contract in the same table: supplier, term, notice period, price increases, exit terms, with sections." },
];

export function FiveThings() {
  return (
    <div>
      <Head title="Five things to try once you're comfortable" />
      <ul className={m.five}>
        {FIVE.map((f) => (
          <li key={f.title} className={m.fiveCard}>
            <span className={m.toolIcon}>
              <Icon name={f.icon} size={20} />
            </span>
            <span className={m.toolName}>{f.title}</span>
            <span className={m.toolUse}>{f.body}</span>
            <span className={m.tag}>{f.tag}</span>
          </li>
        ))}
      </ul>
      <p className={u.disclaimer}>Ask your admin which features are on for you. Everything here still gets the four checks.</p>
      <TryIt items={FIVE.map((f) => ({ label: f.title, text: f.prompt }))} />
    </div>
  );
}

const DATES: [string, string, string][] = [
  ["Price review", "Jan 15", "§5.2"],
  ["Service review", "Apr 1", "§7.3"],
  ["Notice deadline", "Nov 30", "§2.3"],
];

export function YourDay() {
  const [view, setView] = useState<"cal" | "todo">("cal");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDone(false);
    const t = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(t);
  }, [view]);
  return (
    <div>
      <Head title="From a list to your calendar and your day" />
      <div className={m.modeTabs} role="tablist">
        <button type="button" role="tab" aria-selected={view === "cal"} onClick={() => setView("cal")}>
          <Icon name="clock" size={16} /> Dates to reminders
        </button>
        <button type="button" role="tab" aria-selected={view === "todo"} onClick={() => setView("todo")}>
          <Icon name="check" size={16} /> Today's to-do list
        </button>
      </div>
      <div className={m.flow}>
        <div className={m.flowIn}>
          {view === "cal" ? (
            DATES.map(([a, b]) => (
              <span key={a}>
                ☐ {a} · {b}
              </span>
            ))
          ) : (
            <>
              <span>✉ 23 unread</span>
              <span>📅 4 meetings</span>
              <span>▦ 11 open items</span>
            </>
          )}
        </div>
        <Icon name="arrowRight" size={28} className={m.flowArrow} />
        <div className={m.flowOut} data-on={done || undefined}>
          {done &&
            (view === "cal"
              ? DATES.map(([a, b, c]) => (
                  <motion.span key={a} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                    <Icon name="bell" size={14} /> Two weeks before {b} · {a} · {c}
                  </motion.span>
                ))
              : ["Reply to Brightline about the late delivery", "Send Cedar Pallet the PO before the 2 PM call", "Review the Harbor Fleet invoice"].map((t, i) => (
                  <motion.span key={t} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}>
                    {i + 1}. {t}
                  </motion.span>
                )))}
        </div>
      </div>
      <p className={u.disclaimer}>{view === "cal" ? "Needs the calendar connector." : "Needs the email and calendar connectors."}</p>
      <TryIt
        items={[
          { label: "Dates to reminders", text: FIVE[1].prompt },
          { label: "Today's to-do list", text: FIVE[2].prompt },
        ]}
      />
    </div>
  );
}

const IDEAS: { icon: IconName; title: string; body: string; tag: string }[] = [
  { icon: "book", title: "Your checklist, as a Skill", body: "A team checklist run the same way by everyone.", tag: "Build with your team" },
  { icon: "search", title: "Invoice check", body: "Compare invoices with each contract's rates and flag overcharges.", tag: "Needs your data" },
  { icon: "doc", title: "Approval pack", body: "The summary a manager signs off, each figure with its source.", tag: "Works in chat" },
  { icon: "projects", title: "A Project per client or site", body: "Every contract, amendment and note in one place, ready for any question.", tag: "Works in chat" },
  { icon: "chat", title: "Meeting to action", body: "A call becomes next steps, owners and calendar holds.", tag: "Needs connectors" },
  { icon: "globe", title: "Ask your organization", body: "Company know-how in one question: policies, contacts, how things are done.", tag: "Set up by your admin" },
];

export function BiggerIdeas() {
  return (
    <div>
      <Head title="Bigger ideas, a few steps further" />
      <ul className={m.ideas}>
        {IDEAS.map((f) => (
          <li key={f.title} className={m.fiveCard}>
            <span className={m.toolIcon}>
              <Icon name={f.icon} size={20} />
            </span>
            <span className={m.toolName}>{f.title}</span>
            <span className={m.toolUse}>{f.body}</span>
            <span className={m.tag}>{f.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

