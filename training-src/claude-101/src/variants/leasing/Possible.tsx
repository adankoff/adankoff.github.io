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
            <strong>Why it lands:</strong> {why}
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

const CLAUSES = ["Co-tenancy", "Kick-out", "Exclusive", "Radius", "Relocation"];
const HEAT: [string, number[]][] = [
  ["Anchor grocer", [1, 1, 2, 1, 0]],
  ["Lotus Yoga Studio", [3, 0, 1, 1, 1]],
  ["Kettle & Bean", [3, 1, 0, 0, 2]],
  ["Brightside Dental", [3, 1, 1, 0, 0]],
  ["Clearview Optical", [3, 2, 2, 1, 1]],
  ["Petal Nail Bar", [3, 2, 1, 1, 2]],
  ["Tenant 7", [1, 2, 1, 1, 2]],
  ["Tenant 8", [3, 2, 2, 1, 0]],
  ["Tenant 9", [3, 2, 0, 0, 1]],
  ["Tenant 10", [3, 1, 1, 0, 2]],
];
const CLAUSE_NOTE: Record<string, string> = {
  "Co-tenancy": "If the anchor goes dark, rent drops to a percentage of sales after a cure period.",
  "Kick-out": "The tenant can terminate if sales stay below the threshold for a full lease year.",
  Exclusive: "No other tenant at the center may operate the protected use.",
  Radius: "The tenant may not open another store within the stated radius.",
  Relocation: "The landlord may relocate the tenant once, with notice and moving costs paid.",
};
const LEVEL = ["None", "Low", "Watch", "High risk"];

export function HeatMap() {
  const [n, setN] = useState(0);
  const [cell, setCell] = useState<[number, number]>([1, 0]);
  const pick = (r: number, c: number) => {
    setCell([r, c]);
    setN(3);
  };
  const [row, col] = cell;
  const lvl = HEAT[row][1][col];
  return (
    <Wow
      title="One picture shows every risky clause across the whole center"
      n={n}
      setN={setN}
      tag="Pre-run"
      why="weeks of lease reading become one picture you can click into."
      steps={[
        { label: "Read", text: "Read every Maple Grove lease for co-tenancy, kick-out, exclusives, radius and relocation.", said: true, chip: "Documents" },
        { label: "Map", text: "Show it as a heat map: tenants down the side, clauses across the top.", said: true, chip: "Artifact" },
        { label: "Spot", text: "A red column jumps out: eight leases depend on the same anchor.", chip: "Insight" },
        { label: "Drill in", text: "Click a red cell: show the clause and what happens if the anchor leaves.", said: true, chip: "Section cited" },
      ]}
      tries={[
        { label: "Read", text: "Read every lease at [center] for co-tenancy, kick-out, exclusives, radius and relocation. Give each a section reference." },
        { label: "Map", text: "Show it as a heat map: tenants down the side, clauses across the top, coloured by risk. Make each cell clickable." },
        { label: "Drill in", text: "For every red cell, show the clause wording and what happens if the anchor leaves." },
      ]}
    >
      <div className={p.heatWrap}>
        <div className={p.heatHead}>
          <strong>Maple Grove · risky clauses</strong>
          <span>{n === 0 ? "Reading 10 leases…" : "Every lease, read by Claude"}</span>
        </div>
        <div className={p.heat} data-reading={n === 0 || undefined}>
          <span />
          {CLAUSES.map((c, j) => (
            <span key={c} className={p.heatCol} data-on={n >= 2 && j === 0 || undefined}>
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
                  data-dim={n === 2 && c !== 0 || undefined}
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
              <span className={p.bigNum}>8 of 10</span>
              leases tie co-tenancy to the same anchor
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
  { id: "1", x: 0, y: 0, w: 20, d: 28, h: 9, status: "leased", tenant: "Corner Books", sf: "2,600 SF", note: "Open and paying rent" },
  { id: "2", x: 20, y: 0, w: 20, d: 28, h: 9, status: "leased", tenant: "Ridge Outfitters", sf: "2,450 SF", note: "Open and paying rent" },
  { id: "3", x: 40, y: 0, w: 16, d: 28, h: 9, status: "vacant", tenant: "Vacant", sf: "2,100 SF", note: "Marketing to brokers" },
  { id: "Anchor", x: 60, y: -12, w: 50, d: 40, h: 20, status: "anchor", tenant: "Anchor grocer", sf: "38,000 SF", note: "Co-tenancy anchor for eight leases" },
  { id: "5", x: 8, y: 44, w: 24, d: 26, h: 9, status: "soon", tenant: "Petal Nail Bar", sf: "1,850 SF", rcd: "Dec 18, 2026", note: "Opening soon" },
  { id: "6", x: 32, y: 44, w: 20, d: 26, h: 9, status: "leased", tenant: "Maple Cleaners", sf: "1,600 SF", note: "Open and paying rent" },
  { id: "7", x: 52, y: 44, w: 20, d: 26, h: 9, status: "overdue", tenant: "Clearview Optical", sf: "2,250 SF", rcd: "Dec 4, 2026", note: "Overdue: permit still open" },
  { id: "8", x: 72, y: 44, w: 24, d: 26, h: 9, status: "overdue", tenant: "Lotus Yoga Studio", sf: "3,199 SF", rcd: "Nov 21, 2026", note: "Opening at risk" },
];
const SOON = new Set(["5", "7", "8"]);
const COLOR: Record<Suite["status"], string> = { leased: "#7cc796", soon: "#f2c14e", overdue: "#e8584a", vacant: "#cdc8bc", anchor: "#a3b4d8" };
const LEGEND: [Suite["status"], string][] = [["leased", "Leased"], ["soon", "Opening soon"], ["overdue", "Overdue"], ["vacant", "Vacant"]];

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (s: number) => Math.round(((n >> s) & 255) * f);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

export function Center3D() {
  const [n, setN] = useState(0);
  const [sel, setSel] = useState("8");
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
      title="Claude turns a site plan into a 3D shopping center you can click"
      n={n}
      setN={setN}
      why="a flat PDF becomes a center you can spin and click, in about a minute."
      steps={[
        { label: "Upload", text: "Here is the Maple Grove site plan.", said: true, chip: "PDF" },
        { label: "Build", text: "Build a 3D model of this center. Color each suite by lease status.", said: true, chip: "Artifact" },
        { label: "Click", text: "Click Suite 8: tenant, rent commencement date and lease section pop up.", chip: "Interactive" },
        { label: "Ask", text: "Highlight every suite opening in the next 60 days.", said: true, chip: "Refine" },
      ]}
      tries={[
        { label: "Build", text: "Here is the site plan for [center]. Build a 3D model of the center I can rotate. Color each suite by lease status." },
        { label: "Click", text: "When I click a suite, show the tenant, square footage, rent commencement date and the lease section it comes from." },
        { label: "Ask", text: "Highlight every suite opening in the next 60 days and dim the rest." },
      ]}
    >
      <div className={p.c3d}>
        <div className={p.c3dHead}>
          <strong>Maple Grove{n === 0 ? " · site plan" : " · 3D"}</strong>
          <span>{n === 0 ? "Site plan PDF, as uploaded" : "Built by Claude from the site plan PDF · drag to spin"}</span>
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
            <span className={p.popKick}>Suite {cur.id} · clicked</span>
            <strong className={p.popTitle}>{cur.tenant}</strong>
            <span>{cur.sf}</span>
            {cur.rcd && (
              <span>
                Rent commencement <strong>{cur.rcd}</strong> <Sec>Lease</Sec>
              </span>
            )}
            <span className={p.popNote} data-bad={cur.status === "overdue" || undefined}>
              {cur.note}
            </span>
          </motion.div>
        )}
        {n === 3 && <span className={p.c3dAsk}>3 suites open in the next 60 days</span>}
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
    name: "Lotus Yoga Studio",
    suite: "Suite 8",
    q: "What triggers Lotus Yoga Studio's rent commencement?",
    a: (
      <>
        Rent commences on <strong>Nov 21, 2026</strong>. The lease sets the trigger and any contingencies; each is shown with its section.
      </>
    ),
    secs: ["Lease", "Amendment 1"],
    note: "Projected opening (CRM): Dec 9, 2026. That's a projection, not a lease term.",
    letter: "This letter confirms that rent under your lease at Maple Grove commences on November 21, 2026, as set out in the lease and Amendment 1.",
  },
  {
    name: "Petal Nail Bar",
    suite: "Suite 5",
    q: "When can Petal Nail Bar open without landlord approval?",
    a: (
      <>
        Any time after <strong>delivery of the premises</strong>, as long as the signage plan is approved. Opening before then needs written consent.
      </>
    ),
    secs: ["Lease"],
    note: "Signage approval is still open in the construction milestones.",
    letter: "As you prepare to open at Maple Grove, please note that the lease requires an approved signage plan before opening.",
  },
  {
    name: "Clearview Optical",
    suite: "Suite 7",
    q: "What happens if Clearview Optical opens late?",
    a: (
      <>
        Rent still starts on <strong>Dec 4, 2026</strong>. The lease gives no extension for permit delays the tenant controls.
      </>
    ),
    secs: ["Lease", "Exhibit C"],
    note: "Permit status from the construction tracker: still open.",
    letter: "We understand your permit is still in progress. Under the lease, rent commences on December 4, 2026 regardless of opening.",
  },
];

export function LeaseApp() {
  const [n, setN] = useState(0);
  const [t, setT] = useState(0);
  const cur = TENANTS[t];
  return (
    <Wow
      title="Build a tool, not a chat: an app that answers lease questions"
      n={n}
      setN={setN}
      why="the team gets a tool anyone can use, no prompting skills needed."
      steps={[
        { label: "Build", text: "Make a one-page app: pick a Maple Grove tenant, then ask a question about its lease.", said: true, chip: "Artifact" },
        { label: "Ground it", text: "Answer only from the lease in our document system, and show the section.", said: true, chip: "Documents" },
        { label: "Use it", text: "What triggers Lotus Yoga Studio's rent commencement?", said: true, chip: "Live" },
        { label: "Extend", text: "Add a button that drafts a tenant letter for me to review.", said: true, chip: "Refine" },
      ]}
      tries={[
        { label: "Build", text: "Make a one-page app: pick a tenant at [center], then ask a question about its lease." },
        { label: "Ground it", text: "Answer only from the lease and amendments in our document system, and show the section for every answer. Say so when the lease doesn't cover it." },
        { label: "Extend", text: "Add a button that drafts a tenant letter from the answer, for me to review before it goes out." },
      ]}
    >
      <div className={p.win}>
        <div className={p.winBar}>
          <i />
          <i />
          <i />
          <span>Ask Maple Grove · built in Claude</span>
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
              <strong>{n >= 1 ? "Executed lease + 2 amendments" : "Not set"}</strong>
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
                Draft tenant letter
              </button>
              <span className={p.btn}>Open the lease</span>
              <span className={p.btn}>Ask another question</span>
            </div>
          )}
          {n === 3 && (
            <motion.div className={p.letter} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <span className={p.popKick}>Draft · for your review</span>
              <p>
                Dear {cur.name} team, {cur.letter}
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
  ["Lotus Yoga Studio", "Nov 21, 2026", "14 days", "bad"],
  ["Petal Nail Bar", "Dec 18, 2026", "41 days", "warn"],
  ["Brightside Dental", "Jan 15, 2027", "on track", "ok"],
  ["Kettle & Bean", "Feb 1, 2027", "on track", "ok"],
];

function KeyDates() {
  return (
    <div className={p.kdw}>
      <div className={p.stats}>
        {[
          ["Openings", "11", ""],
          ["Within 30 days", "2", "bad"],
          ["Need review", "3", ""],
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
            <th>RCD</th>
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
      title="Install it: the dashboard becomes an app on your computer"
      n={n}
      setN={setN}
      tag="Beta · IT turns it on"
      why="something built in a chat ten minutes ago is now an app on your computer."
      steps={[
        { label: "Build", text: "Turn the Opening Tracker into a dashboard: openings by center, overdue first.", said: true, chip: "Artifact" },
        { label: "Install", text: "Share, then Install as app. No code, no packaging.", chip: "One click" },
        { label: "Open", text: "Opening Tracker opens from the dock, in its own window.", chip: "Desktop app" },
        { label: "Alert", text: "Alert me when any opening is two weeks from its rent commencement date.", said: true, chip: "Notifications" },
      ]}
      tries={[
        { label: "Build", text: "Turn the Opening Tracker results into a dashboard: openings by center, overdue first, with the RCD and days left." },
        { label: "Alert", text: "Alert me when any opening is two weeks from its rent commencement date, and say where to confirm the date." },
      ]}
    >
      <div className={p.desk}>
        {n === 0 ? (
          <motion.div key="claude" className={p.win} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className={p.winBar}>
              <i />
              <i />
              <i />
              <span>Claude · Artifact: Opening Tracker</span>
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
                <span>Claude · Artifact: Opening Tracker</span>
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
                <span>Opening Tracker</span>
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
                <b>O</b>
                <em>Opening Tracker</em>
              </span>
              <i style={{ background: "#8e8e93" }} />
            </div>
            {n === 3 && (
              <motion.div className={p.toast} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                <span>
                  <strong>Opening Tracker</strong> · now
                </span>
                <span>Lotus Yoga Studio RCD is in 14 days. Confirm the date in the accounting system.</span>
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
  const [rent, setRent] = useState(34);
  const [ti, setTi] = useState(25);
  const [free, setFree] = useState(3);
  const [term, setTerm] = useState(10);
  const freeMax = term >= 10 ? 3 : term >= 5 ? 2 : 1;
  const breaks: string[] = [];
  if (free > freeMax) breaks.push(`Free rent above the ${freeMax}-month limit for a ${term}-year term.`);
  if (ti > 40) breaks.push("Tenant improvements above $40 / SF.");
  if (rent < 30) breaks.push("Base rent below the $30 / SF floor for this center.");
  const ner = rent - (rent * free) / 12 / term - ti / term;
  const go = (i: number) => {
    setN(i);
    if (i === 2) setFree(5);
    if (i === 0) setFree(3);
  };
  const sliders: [string, number, (v: number) => void, number, number, number, string][] = [
    ["Base rent", rent, setRent, 24, 48, 0.5, `$${rent.toFixed(2)} / SF`],
    ["Tenant improvements", ti, setTi, 0, 60, 1, `$${ti} / SF`],
    ["Free rent", free, setFree, 0, 8, 1, `${free} months`],
    ["Term", term, setTerm, 3, 15, 1, `${term} years`],
  ];
  return (
    <Wow
      title="Claude builds a deal calculator that knows your approval rules"
      n={n}
      setN={go}
      tag="Leasing"
      why="a policy document becomes a tool the team uses on every deal."
      steps={[
        { label: "Ask", text: "Build a renewal calculator using our approval guidelines.", said: true, chip: "Artifact" },
        { label: "Drag", text: "Move rent, TI, free months and term: net effective rent updates instantly.", chip: "Interactive" },
        { label: "Flag", text: "The deal turns red the moment it breaks a guideline, and says which one.", chip: "Rules" },
        { label: "Write", text: "Add a button that writes the approval memo from these numbers.", said: true, chip: "Memo Skill" },
      ]}
      tries={[
        { label: "Ask", text: "Here are our approval guidelines. Build a renewal calculator: base rent, TI, free months and term, with net effective rent." },
        { label: "Flag", text: "Turn the deal red when it breaks a guideline and say which guideline, with its section." },
        { label: "Write", text: "Add a button that writes the approval memo from these numbers, using our memo Skill." },
      ]}
    >
      <div className={p.calc}>
        <div className={p.calcCard} data-hl={n === 1 || undefined}>
          <strong className={p.calcTitle}>Renewal calculator</strong>
          <span className={p.muted}>Built by Claude from the approval guidelines</span>
          {sliders.map(([label, v, set, min, max, step, shown]) => {
            const bad = (label === "Free rent" && free > freeMax) || (label === "Tenant improvements" && ti > 40) || (label === "Base rent" && rent < 30);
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
                Renewal at ${rent.toFixed(2)} / SF base rent, {term}-year term, {free} months free and ${ti} / SF in tenant improvements. Net effective rent ${ner.toFixed(2)} / SF.
              </p>
              <p>{breaks.length ? `Needs extra approval: ${breaks.join(" ")}` : "Within the approval guidelines."}</p>
            </motion.div>
          ) : (
            <div className={p.rule} data-bad={breaks.length > 0 || undefined}>
              <strong>{breaks.length ? "Outside guidelines" : "Within guidelines"}</strong>
              <p>
                {breaks.length ? breaks.join(" ") : "Every term is inside the approval guidelines."} <Sec>Guideline</Sec>
              </p>
            </div>
          )}
          <p className={p.muted}>{breaks.length ? "Drag free rent back to 3 months and the deal turns green." : "Try 5 months of free rent."}</p>
        </div>
      </div>
    </Wow>
  );
}

/* ============ Five things to try (deck slide 46) ============ */

const FIVE: { icon: IconName; title: string; body: string; tag: string; prompt: string }[] = [
  { icon: "sun", title: "A brief every morning", body: "A Skill runs at 7:00 AM and lists this week's lease deadlines.", tag: "Scheduled task", prompt: "Every weekday at 7:00 AM, run my key-date watch Skill for my portfolio and list this week's lease deadlines." },
  { icon: "clock", title: "Checklist to calendar", body: "Every critical date in a lease becomes a calendar reminder.", tag: "Needs calendar connector", prompt: "Turn every critical date in the attached lease into a calendar reminder two weeks ahead, with the section in the note." },
  { icon: "check", title: "Today's to-do list", body: "One prioritized list from your email, calendar and open items.", tag: "Needs email and calendar connectors", prompt: "Make me today's to-do list from my inbox, my calendar and my open items, most urgent first." },
  { icon: "artifacts", title: "A status dashboard", body: "One page showing where every buildout or abstract stands.", tag: "Works in chat today", prompt: "Make a dashboard of every tenant buildout at [center] from this tracker: stage, next date, owner and what's late." },
  { icon: "copy", title: "The same job, fifty times", body: "Abstract every amendment in a folder into one template.", tag: "Works in chat today, in batches", prompt: "Abstract each attached amendment into the same template: what changed, new value, effective date and section." },
];

export function FiveMore() {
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
      <p className={u.disclaimer}>Before you try: ask IT which features are switched on for your team. Everything here still gets the four checks.</p>
      <TryIt items={FIVE.map((f) => ({ label: f.title, text: f.prompt }))} />
    </div>
  );
}
