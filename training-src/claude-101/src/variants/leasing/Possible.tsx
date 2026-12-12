// Art of the possible (leasing variant): five examples, each a four-step walk-through
// beside a working mockup. Fictional center, tenants and data.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../../components/Kit";
import { Icon, type IconName } from "../../components/Icon";
import u from "../../slides/slides.module.css";
import m from "../../slides/More.module.css";
import p from "./Possible.module.css";

type Step = { label: string; text: string; said?: boolean; chip: string };

function Wow({
  title,
  steps,
  n,
  setN,
  why,
  tag,
  tries,
  children,
}: {
  title: string;
  steps: Step[];
  n: number;
  setN: (i: number) => void;
  why: string;
  tag?: string;
  tries: { label: string; text: string }[];
  children: ReactNode;
}) {
  return (
    <div>
      <Head title={title} />
      <div className={p.wow}>
        <ol className={p.steps}>
          {steps.map((s, i) => (
            <li key={s.label}>
              <button type="button" className={p.step} aria-pressed={i === n} data-done={i < n || undefined} onClick={() => setN(i)}>
                <span className={p.num}>{i + 1}</span>
                <span className={p.stepBody}>
                  <span className={p.stepLabel}>{s.label}</span>
                  <span className={p.stepText}>{s.said ? `“${s.text}”` : s.text}</span>
                </span>
                <span className={p.chip}>{s.chip}</span>
              </button>
            </li>
          ))}
          <li className={p.why}>
            {tag && <span className={p.whyTag}>{tag}</span>}
            <strong>Why it helps:</strong> {why}
          </li>
        </ol>
        <div className={p.stage}>
          {children}
          <span className={p.sample}>Mockup with sample data</span>
        </div>
      </div>
      <TryIt items={tries} />
    </div>
  );
}

const Sec = ({ children }: { children: ReactNode }) => <span className={p.sec}>{children} §</span>;

/* ============ 1. Heat map of risky clauses ============ */

const CLAUSES = ["Exclusive", "Co-tenancy", "Radius", "Kick-out", "Relocation"];
const CO = 1; // the co-tenancy column, the one that stands out
const HEAT: [string, number[]][] = [
  ["Grocery anchor", [2, 0, 1, 0, 0]],
  ["Juniper Pilates", [1, 3, 1, 0, 2]],
  ["Daybreak Bagels", [2, 3, 0, 1, 1]],
  ["Brook Family Dental", [0, 1, 1, 0, 1]],
  ["Sightline Eyecare", [1, 3, 2, 2, 0]],
  ["Polish & Co.", [1, 3, 0, 1, 2]],
  ["Chapter Books", [0, 3, 1, 1, 1]],
  ["Trailhead Outdoor", [2, 1, 2, 0, 1]],
  ["Fresh Press Cleaners", [0, 3, 0, 2, 2]],
  ["Harvest Table", [2, 3, 1, 1, 0]],
];
const CLAUSE_NOTE: Record<string, string> = {
  "Co-tenancy": "If the grocer closes, the tenant may pay a reduced alternative rent until the space is re-let.",
  "Kick-out": "Either side may end the lease early if sales miss the agreed level for a set period.",
  Exclusive: "The landlord agrees not to lease space at the center to a competing use.",
  Radius: "The tenant agrees not to open a competing store within a set distance.",
  Relocation: "The landlord can move the tenant to comparable space, at the landlord's cost.",
};
const LEVEL = ["None", "Low", "Watch", "High risk"];

export function HeatMap() {
  const [n, setN] = useState(0);
  const [cell, setCell] = useState<[number, number]>([1, CO]);
  const pick = (r: number, c: number) => {
    setCell([r, c]);
    setN(3);
  };
  const [row, col] = cell;
  const lvl = HEAT[row][1][col];
  return (
    <Wow
      title="Map lease risk across a center in one view"
      n={n}
      setN={setN}
      tag="Prepared ahead"
      why="a stack of leases you would read for weeks becomes a grid you can click."
      steps={[
        { label: "Read", text: "Go through each Maple Grove lease and note the exclusive, co-tenancy, radius, kick-out and relocation terms.", said: true, chip: "Documents" },
        { label: "Lay out", text: "Put that in a grid: one row per tenant, one column per clause, shaded by risk.", said: true, chip: "Artifact" },
        { label: "Spot", text: "One column stands out: most of the center leans on the grocer.", chip: "Insight" },
        { label: "Open", text: "Open any dark cell to see the wording and the effect if the grocer closes.", said: true, chip: "Source shown" },
      ]}
      tries={[
        { label: "Read", text: "Go through each lease at [center] and note the exclusive, co-tenancy, radius, kick-out and relocation terms, with the section for each." },
        { label: "Lay out", text: "Put the results in a grid: one row per tenant, one column per clause, shaded from no risk to high. Let me click any cell." },
        { label: "Open", text: "For each high-risk cell, quote the clause and explain what changes for us if the grocer closes." },
      ]}
    >
      <div className={p.heatWrap}>
        <div className={p.heatHead}>
          <strong>Maple Grove · risky clauses</strong>
          <span>{n === 0 ? "Reading 10 leases…" : "All 10 leases, read by Claude"}</span>
        </div>
        <div className={p.heat} data-reading={n === 0 || undefined}>
          <span />
          {CLAUSES.map((c, j) => (
            <span key={c} className={p.heatCol} data-on={n >= 2 && j === CO || undefined}>
              {c}
            </span>
          ))}
          {HEAT.map(([t, v], r) => (
            <div key={t} className={p.heatRow}>
              <span className={p.heatName}>{t}</span>
              {v.map((x, c) => (
                <button
                  key={c}
                  type="button"
                  className={p.heatCell}
                  data-l={n === 0 ? undefined : x}
                  data-sel={n === 3 && r === row && c === col || undefined}
                  data-dim={n === 2 && c !== CO || undefined}
                  style={{ animationDelay: `${(r * 5 + c) * 30}ms` }}
                  aria-label={`${t}, ${CLAUSES[c]}: ${LEVEL[x]}`}
                  onClick={() => pick(r, c)}
                />
              ))}
            </div>
          ))}
        </div>
        <div className={p.heatSide}>
          {n >= 2 && (
            <motion.div className={p.bigCallout} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
              <span className={p.bigNum}>7 of 10</span>
              tenants have co-tenancy tied to the grocer
            </motion.div>
          )}
          {n === 3 && (
            <motion.div key={`${row}-${col}`} className={p.pop} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <span className={p.popKick}>
                Clicked · {HEAT[row][0]} · {CLAUSES[col]}
              </span>
              {lvl === 0 ? <p>No {CLAUSES[col].toLowerCase()} clause in this lease.</p> : <p>{CLAUSE_NOTE[CLAUSES[col]]}</p>}
              {lvl > 0 && <Sec>Lease</Sec>}
            </motion.div>
          )}
        </div>
      </div>
    </Wow>
  );
}

/* ============ 2. Site plan to 3D center ============ */

type Suite = { id: string; x: number; y: number; w: number; d: number; h: number; status: "leased" | "soon" | "overdue" | "vacant" | "anchor"; tenant: string; sf: string; rcd?: string; note: string };
const SUITES: Suite[] = [
  { id: "A", x: 0, y: 0, w: 20, d: 28, h: 9, status: "leased", tenant: "Chapter Books", sf: "2,400 SF", note: "Open and paying rent" },
  { id: "B", x: 20, y: 0, w: 20, d: 28, h: 9, status: "leased", tenant: "Trailhead Outdoor", sf: "2,750 SF", note: "Open and paying rent" },
  { id: "C", x: 40, y: 0, w: 16, d: 28, h: 9, status: "vacant", tenant: "Vacant", sf: "1,950 SF", note: "Listed with brokers" },
  { id: "Grocer", x: 60, y: -12, w: 50, d: 40, h: 20, status: "anchor", tenant: "Grocery anchor", sf: "42,500 SF", note: "Co-tenancy anchor for seven tenants" },
  { id: "D", x: 8, y: 44, w: 24, d: 26, h: 9, status: "soon", tenant: "Polish & Co.", sf: "1,500 SF", rcd: "Feb 10, 2027", note: "Opening soon" },
  { id: "E", x: 32, y: 44, w: 20, d: 26, h: 9, status: "leased", tenant: "Fresh Press Cleaners", sf: "1,700 SF", note: "Open and paying rent" },
  { id: "F", x: 52, y: 44, w: 20, d: 26, h: 9, status: "overdue", tenant: "Sightline Eyecare", sf: "2,050 SF", rcd: "Nov 6, 2026", note: "Late: building permit not issued" },
  { id: "G", x: 72, y: 44, w: 24, d: 26, h: 9, status: "overdue", tenant: "Juniper Pilates", sf: "2,900 SF", rcd: "Oct 19, 2026", note: "Opening date at risk" },
];
const SOON = new Set(["D", "F", "G"]);
const COLOR: Record<Suite["status"], string> = { leased: "#7cc796", soon: "#f2c14e", overdue: "#e8584a", vacant: "#cdc8bc", anchor: "#a3b4d8" };
const LEGEND: [Suite["status"], string][] = [["leased", "Leased"], ["soon", "Opening soon"], ["overdue", "Overdue"], ["vacant", "Vacant"]];

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(((n >> s) & 255) * f);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

export function Center3D() {
  const [n, setN] = useState(0);
  const [sel, setSel] = useState("G");
  const [rot, setRot] = useState(-12);
  const [grow, setGrow] = useState(0);
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const target = n >= 1 ? 1 : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setGrow(target);
    let raf = 0;
    const t0 = performance.now();
    const from = grow;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      setGrow(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const K = 3.0;
  const th = (rot * Math.PI) / 180;
  const cx = 54;
  const cy = 28;
  const proj = (x: number, y: number, z: number) => {
    const dx = x - cx;
    const dy = y - cy;
    const X = dx * Math.cos(th) - dy * Math.sin(th);
    const Y = dx * Math.sin(th) + dy * Math.cos(th);
    return { sx: 262 + (X - Y) * 0.866 * K, sy: 210 + (X + Y) * 0.5 * K - z * K, depth: X + Y };
  };
  const pts = (a: { sx: number; sy: number }[]) => a.map((q) => `${q.sx.toFixed(1)},${q.sy.toFixed(1)}`).join(" ");

  const lot = [proj(-6, -16, 0), proj(114, -16, 0), proj(114, 76, 0), proj(-6, 76, 0)];
  const boxes = SUITES.map((s) => {
    const h = Math.max(0.4, s.h * grow);
    const c = [[s.x, s.y], [s.x + s.w, s.y], [s.x + s.w, s.y + s.d], [s.x, s.y + s.d]] as [number, number][];
    const base = c.map(([x, y]) => proj(x, y, 0));
    const top = c.map(([x, y]) => proj(x, y, h));
    const depth = proj(s.x + s.w / 2, s.y + s.d / 2, 0).depth;
    const walls: { poly: string; f: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const a = base[i];
      const b = base[(i + 1) % 4];
      // outward normal in screen-plan terms: visible when the wall faces the viewer (down the screen)
      const mx = (a.sx + b.sx) / 2;
      const my = (a.sy + b.sy) / 2;
      const ctr = base.reduce((acc, q) => ({ sx: acc.sx + q.sx / 4, sy: acc.sy + q.sy / 4 }), { sx: 0, sy: 0 });
      if (my - ctr.sy <= 0.01) continue;
      walls.push({ poly: pts([a, b, top[(i + 1) % 4], top[i]]), f: mx < ctr.sx ? 0.8 : 0.66 });
    }
    const lbl = proj(s.x + s.w / 2, s.y + s.d / 2, h);
    return { s, top: pts(top), walls, depth, lbl };
  }).sort((a, b) => a.depth - b.depth);

  const cur = SUITES.find((s) => s.id === sel)!;
  const fill = (s: Suite) => (n === 0 ? "var(--key)" : COLOR[s.status]);
  const dim = (s: Suite) => n === 3 && !SOON.has(s.id);

  return (
    <Wow
      title="From a flat site plan to a 3D center you can explore"
      n={n}
      setN={setN}
      why="the site plan stops being a static PDF: you can turn it, click it and filter it."
      steps={[
        { label: "Attach", text: "This is the site plan for Maple Grove.", said: true, chip: "PDF" },
        { label: "Model", text: "Turn it into a 3D model and shade each space by leasing status.", said: true, chip: "Artifact" },
        { label: "Select", text: "Pick any space to see the tenant, its size and when rent starts, with the lease reference.", chip: "Interactive" },
        { label: "Filter", text: "Show only the spaces opening in the next 90 days.", said: true, chip: "Refine" },
      ]}
      tries={[
        { label: "Model", text: "Attached is the site plan for [center]. Make a 3D model I can turn, with each space shaded by leasing status." },
        { label: "Select", text: "When I pick a space, show the tenant, its size, the rent start date and where in the lease that date comes from." },
        { label: "Filter", text: "Fade everything except the spaces opening in the next 90 days." },
      ]}
    >
      <div className={p.c3d}>
        <div className={p.c3dHead}>
          <strong>Maple Grove{n === 0 ? " · site plan" : " · 3D"}</strong>
          <span>{n === 0 ? "Site plan PDF, as uploaded" : "Claude's model of the site plan · drag to turn"}</span>
          {n > 0 && (
            <span className={p.legend}>
              {LEGEND.map(([k, l]) => (
                <span key={k}>
                  <i style={{ background: COLOR[k] }} />
                  {l}
                </span>
              ))}
            </span>
          )}
        </div>
        <svg
          viewBox="0 0 720 400"
          className={p.c3dSvg}
          role="img"
          aria-label="Three-dimensional model of the shopping center"
          onPointerDown={(e) => {
            drag.current = e.clientX;
            (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current === null || n === 0) return;
            setRot((r) => Math.max(-60, Math.min(60, r + (e.clientX - drag.current!) * 0.35)));
            drag.current = e.clientX;
          }}
          onPointerUp={() => (drag.current = null)}
        >
          <polygon points={pts(lot)} className={p.lot} />
          {boxes.map(({ s, top, walls, lbl }) => (
            <g
              key={s.id}
              className={p.suite}
              opacity={dim(s) ? 0.25 : 1}
              onClick={() => {
                setSel(s.id);
                if (n < 2) setN(2);
              }}
            >
              {walls.map((w, i) => (
                <polygon key={i} points={w.poly} fill={n === 0 ? "var(--surface)" : shade(COLOR[s.status], w.f)} stroke="rgba(0,0,0,.25)" strokeWidth={0.6} />
              ))}
              <polygon points={top} fill={fill(s)} stroke={n >= 2 && s.id === sel ? "#fff" : "rgba(0,0,0,.3)"} strokeWidth={n >= 2 && s.id === sel ? 3 : 0.8} />
              <text x={lbl.sx} y={lbl.sy + 5} textAnchor="middle" className={p.suiteLbl}>
                {s.id}
              </text>
            </g>
          ))}
        </svg>
        {n >= 2 && (
          <motion.div key={sel} className={p.c3dPop} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
            <span className={p.popKick}>Space {cur.id} · selected</span>
            <strong className={p.popTitle}>{cur.tenant}</strong>
            <span>{cur.sf}</span>
            {cur.rcd && (
              <span>
                Rent starts <strong>{cur.rcd}</strong> <Sec>Lease</Sec>
              </span>
            )}
            <span className={p.popNote} data-bad={cur.status === "overdue" || undefined}>
              {cur.note}
            </span>
          </motion.div>
        )}
        {n === 3 && <span className={p.c3dAsk}>3 spaces open in the next 90 days</span>}
        {n > 0 && (
          <label className={p.spin}>
            Spin
            <input type="range" min={-60} max={60} value={Math.round(rot)} onChange={(e) => setRot(+e.target.value)} />
          </label>
        )}
      </div>
    </Wow>
  );
}

/* ============ 3. An app that answers lease questions ============ */

const TENANTS: { name: string; suite: string; q: string; a: ReactNode; secs: string[]; note: string; letter: string }[] = [
  {
    name: "Juniper Pilates",
    suite: "Space G",
    q: "When does Juniper Pilates start paying rent?",
    a: (
      <>
        On <strong>Oct 19, 2026</strong>: the earlier of opening day or 120 days after the space was handed over. Both conditions are cited.
      </>
    ),
    secs: ["Lease", "First amendment"],
    note: "The CRM shows a planned opening of Nov 16, 2026. That's a plan, not a date set by the lease.",
    letter: "We're writing to confirm that, under your Maple Grove lease and its first amendment, rent begins on October 19, 2026.",
  },
  {
    name: "Polish & Co.",
    suite: "Space D",
    q: "Does Polish & Co. need our sign-off before opening?",
    a: (
      <>
        Only for <strong>signage</strong>: the sign drawings must be approved before the store opens. Opening any earlier needs our written consent.
      </>
    ),
    secs: ["Lease"],
    note: "The build-out tracker still lists sign approval as pending.",
    letter: "Ahead of your opening at Maple Grove, a reminder that your lease asks for approved sign drawings before the store opens.",
  },
  {
    name: "Sightline Eyecare",
    suite: "Space F",
    q: "What if Sightline Eyecare opens late?",
    a: (
      <>
        Rent still starts on <strong>Nov 6, 2026</strong>. Delays the tenant causes, such as its own permits, don't move the date.
      </>
    ),
    secs: ["Lease", "Exhibit D"],
    note: "The build-out tracker shows the permit as not yet issued.",
    letter: "We know your permit is still pending. Under your lease, rent begins on November 6, 2026 whether or not the store is open.",
  },
];

export function LeaseApp() {
  const [n, setN] = useState(0);
  const [t, setT] = useState(0);
  const cur = TENANTS[t];
  return (
    <Wow
      title="More than a chat: a small app for lease questions"
      n={n}
      setN={setN}
      why="anyone on the team gets a sourced answer without writing a prompt."
      steps={[
        { label: "Make", text: "Make me a simple app: choose a Maple Grove tenant and type a question about its lease.", said: true, chip: "Artifact" },
        { label: "Limit", text: "Only answer from that tenant's lease file, and cite where each answer comes from.", said: true, chip: "Documents" },
        { label: "Ask", text: "When does Juniper Pilates start paying rent?", said: true, chip: "Live" },
        { label: "Add", text: "Give it a button that writes a draft letter to the tenant for my review.", said: true, chip: "Refine" },
      ]}
      tries={[
        { label: "Make", text: "Make me a simple app for [center]: choose a tenant, type a question, get an answer about its lease." },
        { label: "Limit", text: "Answer only from that tenant's lease and amendments, cite the section every time, and say plainly when the lease is silent." },
        { label: "Add", text: "Add a button that turns the answer into a draft letter to the tenant. I'll review it before anything is sent." },
      ]}
    >
      <div className={p.win}>
        <div className={p.winBar}>
          <i />
          <i />
          <i />
          <span>Maple Grove lease desk · built in Claude</span>
        </div>
        <div className={p.winBody}>
          <div className={p.appRow}>
            <label className={p.field}>
              <span>Tenant</span>
              <select
                value={t}
                onChange={(e) => {
                  setT(+e.target.value);
                  if (n === 3) setN(2);
                }}
              >
                {TENANTS.map((x, i) => (
                  <option key={x.name} value={i}>
                    {x.name} · {x.suite}
                  </option>
                ))}
              </select>
            </label>
            <div className={p.field} data-hl={n === 1 || undefined}>
              <span>Source</span>
              <strong>{n >= 1 ? "Signed lease and amendments" : "Not set"}</strong>
            </div>
          </div>
          <div className={p.ask}>
            <span>{n >= 2 ? cur.q : "Ask a question about this lease…"}</span>
            <button type="button" onClick={() => setN(Math.max(2, n))}>
              Ask
            </button>
          </div>
          {n >= 2 && (
            <motion.div key={t} className={p.answer} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <span className={p.popKick}>Answer</span>
              <p>
                {cur.a} {cur.secs.map((s) => <Sec key={s}>{s}</Sec>)}
              </p>
              {n < 3 && <p className={p.muted}>{cur.note}</p>}
            </motion.div>
          )}
          {n >= 2 && (
            <div className={p.btnRow}>
              <button type="button" className={p.btnDark} data-hl={n === 3 || undefined} onClick={() => setN(3)}>
                Draft a letter
              </button>
              <span className={p.btn}>View lease</span>
              <span className={p.btn}>New question</span>
            </div>
          )}
          {n === 3 && (
            <motion.div className={p.letter} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <span className={p.popKick}>Draft · review before sending</span>
              <p>
                Hello {cur.name} team, {cur.letter}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </Wow>
  );
}

/* ============ 4. Install the dashboard as an app ============ */

const KDW: [string, string, string, "bad" | "warn" | "ok"][] = [
  ["Sightline Eyecare", "Nov 6, 2026", "late", "bad"],
  ["Polish & Co.", "Feb 10, 2027", "60 days", "warn"],
  ["Brook Family Dental", "Mar 22, 2027", "on track", "ok"],
  ["Daybreak Bagels", "Apr 5, 2027", "on track", "ok"],
];

function KeyDates() {
  return (
    <div className={p.kdw}>
      <div className={p.stats}>
        {[
          ["Openings", "9", ""],
          ["Late", "2", "bad"],
          ["To check", "4", ""],
        ].map(([a, b, c]) => (
          <div key={a}>
            <span>{a}</span>
            <strong data-bad={c || undefined}>{b}</strong>
          </div>
        ))}
      </div>
      <table className={p.tbl}>
        <thead>
          <tr>
            <th>Center</th>
            <th>Tenant</th>
            <th>Rent starts</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {KDW.map(([t, d, s, k]) => (
            <tr key={t}>
              <td>Maple Grove</td>
              <td>{t}</td>
              <td>{d}</td>
              <td>
                <span className={p.pill} data-k={k}>
                  {s}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InstallApp() {
  const [n, setN] = useState(0);
  return (
    <Wow
      title="One click turns the dashboard into a desktop app"
      n={n}
      setN={setN}
      tag="Beta feature"
      why="a tool someone made in a chat this morning now sits in your dock."
      steps={[
        { label: "Make", text: "Make a dashboard of upcoming store openings, grouped by center, late ones first.", said: true, chip: "Artifact" },
        { label: "Install", text: "Share, then Install as app. Nothing to code or package.", chip: "One click" },
        { label: "Launch", text: "Store Openings starts from the dock in a window of its own.", chip: "Desktop app" },
        { label: "Notify", text: "Tell me three weeks before any tenant's rent start date.", said: true, chip: "Notifications" },
      ]}
      tries={[
        { label: "Make", text: "Make a dashboard of upcoming store openings: grouped by center, late ones first, with the rent start date and days remaining." },
        { label: "Notify", text: "Notify me three weeks before any tenant's rent start date, and say where to confirm that date." },
      ]}
    >
      <div className={p.desk}>
        {n === 0 ? (
          <motion.div key="claude" className={p.win} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={p.winBar}>
              <i />
              <i />
              <i />
              <span>Claude · Artifact: Store Openings</span>
            </div>
            <div className={p.winBody}>
              <KeyDates />
            </div>
          </motion.div>
        ) : n === 1 ? (
          <motion.div key="share" className={p.shareScene} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={p.win} data-faded>
              <div className={p.winBar}>
                <i />
                <i />
                <i />
                <span>Claude · Artifact: Store Openings</span>
              </div>
              <div className={p.winBody}>
                <KeyDates />
              </div>
            </div>
            <div className={p.share}>
              <span className={p.shareHead}>Share</span>
              <span>Copy link</span>
              <span>Download</span>
              <button type="button" className={p.install} onClick={() => setN(2)}>
                ↓ Install as app
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="app" className={p.appScene} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <div className={p.win}>
              <div className={p.winBar}>
                <i />
                <i />
                <i />
                <span>Store Openings</span>
              </div>
              <div className={p.winBody}>
                <KeyDates />
              </div>
            </div>
            <div className={p.dock}>
              <i style={{ background: "#5b8def" }} />
              <i style={{ background: "#38a85a" }} />
              <i style={{ background: "#d97757" }} />
              <span className={p.dockApp}>
                <b>S</b>
                <em>Store Openings</em>
              </span>
              <i style={{ background: "#8e8e93" }} />
            </div>
            {n === 3 && (
              <motion.div className={p.toast} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                <span>
                  <strong>Store Openings</strong> · now
                </span>
                <span>Polish &amp; Co. rent starts in 21 days. Confirm the date in the lease first.</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </Wow>
  );
}

/* ============ 5. Deal calculator ============ */

export function DealCalc() {
  const [n, setN] = useState(0);
  const [rent, setRent] = useState(36);
  const [ti, setTi] = useState(30);
  const [free, setFree] = useState(2);
  const [term, setTerm] = useState(10);
  const freeMax = term >= 10 ? 4 : term >= 5 ? 2 : 1;
  const breaks: string[] = [];
  if (free > freeMax) breaks.push(`More than ${freeMax} months free on a ${term}-year term.`);
  if (ti > 45) breaks.push("Allowance over $45 / SF.");
  if (rent < 28) breaks.push("Base rent under the $28 / SF minimum for this center.");
  const ner = rent - (rent * free) / 12 / term - ti / term;
  const go = (i: number) => {
    setN(i);
    if (i === 2) setFree(6);
    if (i === 0) setFree(2);
  };
  const sliders: [string, number, (v: number) => void, number, number, number, string][] = [
    ["Base rent", rent, setRent, 24, 48, 0.5, `$${rent.toFixed(2)} / SF`],
    ["Allowance", ti, setTi, 0, 60, 1, `$${ti} / SF`],
    ["Free rent", free, setFree, 0, 8, 1, `${free} months`],
    ["Term", term, setTerm, 3, 15, 1, `${term} years`],
  ];
  return (
    <Wow
      title="A deal calculator with your approval limits built in"
      n={n}
      setN={go}
      tag="Deals"
      why="the approval policy becomes something the team checks every deal against."
      steps={[
        { label: "Ask", text: "Read our deal approval policy and build a calculator for renewals.", said: true, chip: "Artifact" },
        { label: "Adjust", text: "Slide base rent, allowance, free rent and term; net effective rent recalculates as you go.", chip: "Interactive" },
        { label: "Warn", text: "When a term falls outside the policy, the deal turns red and names the rule.", chip: "Rules" },
        { label: "Draft", text: "Then add a button that drafts the approval memo.", said: true, chip: "Skill" },
      ]}
      tries={[
        { label: "Ask", text: "Attached is our deal approval policy. Build a renewal calculator with base rent, allowance, free months and term, showing net effective rent." },
        { label: "Warn", text: "Show the deal in red whenever a term breaks the policy, and name the rule and its section." },
        { label: "Draft", text: "Add a button that drafts the approval memo from the current numbers, in our memo format." },
      ]}
    >
      <div className={p.calc}>
        <div className={p.calcCard} data-hl={n === 1 || undefined}>
          <strong className={p.calcTitle}>Renewal calculator</strong>
          <span className={p.muted}>Made by Claude from the approval policy</span>
          {sliders.map(([label, v, set, min, max, step, shown]) => {
            const bad = (label === "Free rent" && free > freeMax) || (label === "Allowance" && ti > 45) || (label === "Base rent" && rent < 28);
            return (
              <label key={label} className={p.slider} data-bad={bad || undefined}>
                <span>
                  {label} <b>{shown}</b>
                </span>
                <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} />
              </label>
            );
          })}
          <div className={p.memoRow}>
            Approval memo
            <button type="button" className={p.btnDark} onClick={() => setN(3)}>
              Write memo
            </button>
          </div>
        </div>
        <div className={p.calcSide}>
          <div className={p.ner}>
            <span className={p.popKick}>Net effective rent</span>
            <strong>${ner.toFixed(2)}</strong>
            <span className={p.muted}>per SF per year</span>
          </div>
          {n === 3 ? (
            <motion.div className={p.memo} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <span className={p.popKick}>Approval memo · draft</span>
              <p>
                Renewal for {term} years at ${rent.toFixed(2)} / SF base rent, with {free} months free and a ${ti} / SF allowance. Net effective rent: ${ner.toFixed(2)} / SF.
              </p>
              <p>{breaks.length ? `Needs a higher sign-off: ${breaks.join(" ")}` : "Inside the approval policy."}</p>
            </motion.div>
          ) : (
            <div className={p.rule} data-bad={breaks.length > 0 || undefined}>
              <strong>{breaks.length ? "Outside policy" : "Inside policy"}</strong>
              <p>
                {breaks.length ? breaks.join(" ") : "Every term is inside the approval policy."} <Sec>Policy</Sec>
              </p>
            </div>
          )}
          <p className={p.muted}>{breaks.length ? `Bring free rent back to ${freeMax} months and it turns green.` : "Try 6 months of free rent."}</p>
        </div>
      </div>
    </Wow>
  );
}

/* ============ Ideas for later ============ */

const FIVE: { icon: IconName; title: string; body: string; tag: string; prompt: string }[] = [
  { icon: "sun", title: "Morning lease digest", body: "A Skill runs before your day starts and lists the week's lease dates.", tag: "Scheduled task", prompt: "Each weekday at 6:30 AM, list this week's lease dates across my centers, soonest first, with the section for each." },
  { icon: "clock", title: "Lease dates on your calendar", body: "Each key date in a lease turns into a reminder.", tag: "Calendar connector", prompt: "Add a calendar reminder three weeks before each key date in the attached lease, with the section in the note." },
  { icon: "check", title: "A plan for today", body: "Email, calendar and open items, ranked into one list.", tag: "Email and calendar connectors", prompt: "Rank what I need to do today from my inbox, my calendar and my open items, most urgent first." },
  { icon: "artifacts", title: "Build-out status board", body: "Where each tenant build-out stands, on one page.", tag: "Works in chat", prompt: "From this tracker, make a page showing each tenant build-out at [center]: stage, next date, owner and anything late." },
  { icon: "copy", title: "One template, many files", body: "Every amendment in a folder, abstracted the same way.", tag: "Works in chat, in batches", prompt: "Abstract each attached amendment the same way: what changed, the new value, when it takes effect and the section." },
];

export function FiveMore() {
  return (
    <div>
      <Head title="Five ideas for when you're ready" />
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
      <p className={u.disclaimer}>Some of these need features your admin turns on. Check the results the way you would any other answer.</p>
      <TryIt items={FIVE.map((f) => ({ label: f.title, text: f.prompt }))} />
    </div>
  );
}
