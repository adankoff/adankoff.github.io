import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Win } from "../components/Win";
import u from "./slides.module.css";
import t from "./t.module.css";
import k from "./Tools.module.css";

/* ---------------- shared: freight calculator ---------------- */

const RATES: Record<string, number[]> = {
  "Harbor Fleet": [0.42, 0.51, 0.63, 0.78],
  Northgate: [0.39, 0.55, 0.61, 0.83],
};

function Calculator({ compact }: { compact?: boolean }) {
  const [kg, setKg] = useState(1200);
  const [zone, setZone] = useState(3);
  const costs = Object.entries(RATES).map(([name, r]) => ({ name, cost: Math.round(kg * r[zone - 1]) }));
  const best = costs.reduce((a, b) => (b.cost < a.cost ? b : a));
  return (
    <div className={k.calc}>
      {!compact && <p className={t.small}>How to use: enter the weight and the delivery zone. The cheapest carrier is highlighted.</p>}
      <div className={k.calcIn}>
        <label className={t.field}>
          <span>Weight (kg)</span>
          <input className={t.input} type="number" min={50} max={20000} step={50} value={kg} onChange={(e) => setKg(Math.max(0, Number(e.target.value) || 0))} />
        </label>
        <div className={t.field}>
          <span>Delivery zone</span>
          <div className={k.zones}>
            {[1, 2, 3, 4].map((z) => (
              <button key={z} type="button" className={t.mbtn} aria-pressed={zone === z} onClick={() => setZone(z)}>
                {z}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={k.results}>
        {costs.map((c) => (
          <div key={c.name} className={k.result} data-best={c.name === best.name || undefined}>
            <span>{c.name}</span>
            <strong>${c.cost.toLocaleString()}</strong>
            {c.name === best.name && <span className={t.tag} data-tone="ok">Cheapest</span>}
          </div>
        ))}
      </div>
      <p className={k.footer}>Rates as of Nov 1, 2026 · {compact ? "v1" : "v2"} · owner: Jordan Lee</p>
    </div>
  );
}

/* ---------------- 4.1 A tool, not an answer ---------------- */

export function ToolNotAnswer() {
  return (
    <div>
      <Head title="When a tool beats an answer" />
      <div className={t.wideL}>
        <div className={t.col}>
          <span className={t.label}>An answer: one question, one time</span>
          <div className={k.answer}>
            <p className={t.small}>“What would 1,200 kg to zone 3 cost with each carrier?”</p>
            <p>Harbor Fleet $756, Northgate $732. Northgate is cheaper.</p>
          </div>
          <span className={t.label}>A tool: the dispatchers ask it forty times a day</span>
          <Win title="Freight cost calculator" icon="artifacts">
            <Calculator />
          </Win>
        </div>
        <div className={t.panel}>
          <span className={u.detailKicker}>Try it</span>
          <p className={t.big}>Change the weight or the zone. Nobody waits for a reply, and nobody needs to write a prompt.</p>
          <ul className={t.ticks} style={{ marginTop: "auto" }}>
            <li>
              <Icon name="check" size={16} /> Same question asked again and again
            </li>
            <li>
              <Icon name="check" size={16} /> Fixed inputs, fixed rules
            </li>
            <li>
              <Icon name="check" size={16} /> People who'd rather click than type
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.2 Build it so others can use it ---------------- */

const BUILD =
  "Build a [[task:freight cost calculator]] for [[ctx:Lakeshore's dispatch team, who will open it from a link]]. Inputs: weight in kg and delivery zone 1–4. [[src:Use only the rate table below.]] [[out:Show the cost for each carrier and highlight the cheapest. Plain labels, a one-line “How to use” at the top, and “Rates as of (date) · v1 · owner: (name)” at the bottom.]] [[chk:Use sample numbers only; no customer names.]]";

const BUILD_PARTS: { id: string; label: string; why: string }[] = [
  { id: "ctx", label: "Who opens it", why: "Claude writes the labels in a dispatcher's words." },
  { id: "src", label: "One source", why: "Every rate comes from your table." },
  { id: "out", label: "Self-explaining", why: "How to use, the date of the rates, and who to ask." },
  { id: "chk", label: "Safe to share", why: "Nothing in it you wouldn't show the whole team." },
];

export function BuildForOthers() {
  const [built, setBuilt] = useState(false);
  return (
    <div>
      <Head title="Build it so others can use it" />
      <div className={`${u.split} ${t.fixed}`}>
        <div className={t.col}>
          <Prompt text={BUILD} label="Build prompt" />
          <div className={k.stage}>
            <AnimatePresence mode="wait">
              {built ? (
                <motion.div key="b" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Win title="Freight cost calculator" icon="artifacts">
                    <Calculator compact />
                  </Win>
                </motion.div>
              ) : (
                <motion.div key="e" className={k.empty} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <button type="button" className={u.btn} aria-pressed={false} onClick={() => setBuilt(true)}>
                    <Icon name="sparkle" /> Build it
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className={t.col}>
          {BUILD_PARTS.map((x) => (
            <div key={x.id} className={k.part} data-part={x.id}>
              <span className={t.optTitle}>{x.label}</span>
              <span className={t.small}>{x.why}</span>
            </div>
          ))}
        </div>
      </div>
      <TryIt items={[{ label: "Build a team tool", text: BUILD.replace(/\[\[\w+:([^\]]*)\]\]/g, "$1") + " (paste your rate table here)" }]} />
    </div>
  );
}

/* ---------------- 4.3 Tools that keep data ---------------- */

type Status = "Not started" | "Reviewing" | "Renewed";
const NEXT: Record<Status, Status> = { "Not started": "Reviewing", Reviewing: "Renewed", Renewed: "Not started" };
const ROWS = [
  { vendor: "Brightline Logistics", ends: "Feb 28", owner: "Tom" },
  { vendor: "Northgate Packaging", ends: "Mar 15", owner: "Tom" },
  { vendor: "Cedar Pallet", ends: "Apr 30", owner: "Ana" },
];

export function KeepData() {
  const [store, setStore] = useState<"none" | "personal" | "shared">("shared");
  const [viewer, setViewer] = useState<"maya" | "ana">("maya");
  const [maya, setMaya] = useState<Status[]>(["Reviewing", "Not started", "Not started"]);
  const shown: Status[] = viewer === "maya" ? maya : store === "shared" ? maya : ["Not started", "Not started", "Not started"];
  const note =
    store === "none"
      ? "No storage: whatever Maya types is gone when she closes it. Ana always starts from a blank tracker."
      : store === "personal"
        ? "Personal storage: Maya's updates are kept, but only for Maya. Ana keeps her own separate copy of the data."
        : "Shared storage: everyone who opens the tracker sees and changes the same data.";
  return (
    <div>
      <Head title="Tools that keep their data" />
      <div className={k.ctrls}>
        <div className={t.seg}>
          {(["none", "personal", "shared"] as const).map((s) => (
            <button key={s} type="button" aria-pressed={store === s} onClick={() => setStore(s)}>
              {s === "none" ? "No storage" : s === "personal" ? "Personal" : "Shared"}
            </button>
          ))}
        </div>
        <div className={t.seg}>
          <button type="button" aria-pressed={viewer === "maya"} onClick={() => setViewer("maya")}>
            <span className={t.person}>M</span> Maya's screen
          </button>
          <button type="button" aria-pressed={viewer === "ana"} onClick={() => setViewer("ana")}>
            <span className={t.person}>A</span> Ana opens it later
          </button>
        </div>
      </div>
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="Vendor renewal tracker" icon="table" foot={viewer === "maya" ? "Click a status to change it." : "Ana's view, the next morning."}>
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Contract ends</th>
                <th>Owner</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={r.vendor}>
                  <td>{r.vendor}</td>
                  <td>{r.ends}</td>
                  <td>{r.owner}</td>
                  <td>
                    <button
                      type="button"
                      className={k.status}
                      data-s={shown[i]}
                      disabled={viewer !== "maya"}
                      onClick={() => setMaya((m) => m.map((v, j) => (j === i ? NEXT[v] : v)))}
                    >
                      {shown[i]}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Win>
        <div className={t.panel} aria-live="polite">
          <span className={u.detailKicker}>{store === "none" ? "No storage" : store === "personal" ? "Personal storage" : "Shared storage"}</span>
          <p className={t.big}>{note}</p>
          <p className={t.small} style={{ marginTop: "auto" }}>
            Tell Claude which you want when you build it. Shared data is seen by everyone with access, so keep pay, HR and customer details out.
          </p>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Build with shared storage",
            text: "Build a vendor renewal tracker: vendor, contract end date, owner, status (not started, reviewing, renewed). Sort by end date and colour anything ending within 60 days. Save the data in shared storage so the whole team sees the same list.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 4.4 Tools that call Claude ---------------- */

export function CallClaude() {
  const [drafted, setDrafted] = useState<number | null>(0);
  const r = drafted === null ? null : ROWS[drafted];
  return (
    <div>
      <Head title="Tools that ask Claude for you" />
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="Vendor renewal tracker" icon="table">
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Ends</th>
                <th>Owner</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.vendor} data-pick={drafted === i || undefined}>
                  <td>{row.vendor}</td>
                  <td>{row.ends}</td>
                  <td>{row.owner}</td>
                  <td>
                    <button type="button" className={t.mbtn} aria-pressed={drafted === i} onClick={() => setDrafted(i)}>
                      <Icon name="sparkle" size={13} /> Draft reminder
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={k.draft}>
            <AnimatePresence mode="wait">
              {r && (
                <motion.div key={r.vendor} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <span className={t.label}>Draft from Claude</span>
                  <p>
                    Hi {r.owner}, the {r.vendor} contract ends {r.ends}. Notice is due 90 days before. Can you confirm by Friday whether we renew, renegotiate or exit?
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Win>
        <div className={t.panel}>
          <span className={u.detailKicker}>AI-powered Artifacts</span>
          <p className={t.big}>The button sends a prompt to Claude from inside the tool. Nobody needs to know what the prompt says.</p>
          <ul className={t.ticks} style={{ marginTop: "auto" }}>
            <li>
              <Icon name="user" size={16} /> Each person's clicks count against their own usage limits, not the builder's.
            </li>
            <li>
              <Icon name="plug" size={16} /> If it uses a connector, each person connects their own account.
            </li>
            <li>
              <Icon name="lock" size={16} /> Owners can turn AI-powered Artifacts off for the organization.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.5 Share a tool ---------------- */

const ROLES: { id: string; name: string; can: string; who: string }[] = [
  { id: "viewer", name: "Viewer", can: "Opens and uses the tool.", who: "Most of the team." },
  { id: "commenter", name: "Commenter", can: "Uses it and leaves comments for the owner.", who: "People piloting it." },
  { id: "contributor", name: "Contributor", can: "Changes the shared data, not the tool itself.", who: "Buyers who update renewal statuses." },
  { id: "editor", name: "Editor", can: "Changes the tool: layout, rules, rates.", who: "The owner and one backup." },
];

const ACCESS = [
  { id: "invited", name: "Only people invited", note: "Start here while you pilot it." },
  { id: "org", name: "Anyone at Lakeshore", note: "Everyone in the organization can open it." },
  { id: "link", name: "Anyone with the link", note: "Greyed out unless an owner allows sharing outside the organization." },
];

export function ShareTool() {
  const [role, setRole] = useState("contributor");
  const [access, setAccess] = useState("invited");
  const r = ROLES.find((x) => x.id === role)!;
  return (
    <div>
      <Head title="Share it with the right role" />
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="Share “Vendor renewal tracker”" icon="users" foot="Illustrative drawing. Your app may differ slightly.">
          <span className={t.label}>Who has access</span>
          <div className={t.col} style={{ gap: 6, margin: "6px 0 var(--s-4)" }}>
            {ACCESS.map((a) => (
              <button key={a.id} type="button" className={t.opt} aria-pressed={access === a.id} onClick={() => setAccess(a.id)} disabled={a.id === "link"} style={{ padding: "8px 12px", opacity: a.id === "link" ? 0.55 : 1 }}>
                <Icon name={a.id === "link" ? "link" : a.id === "org" ? "users" : "lock"} size={16} />
                <span>
                  <span className={t.optTitle}>{a.name}</span>
                  <span className={t.optBody}>{a.note}</span>
                </span>
              </button>
            ))}
          </div>
          <span className={t.label}>Role</span>
          <div className={k.roles}>
            {ROLES.map((x) => (
              <button key={x.id} type="button" className={t.mbtn} aria-pressed={role === x.id} onClick={() => setRole(x.id)}>
                {x.name}
              </button>
            ))}
          </div>
        </Win>
        <AnimatePresence mode="wait">
          <motion.div key={role} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>{r.name}</span>
            <p className={t.big}>{r.can}</p>
            <p>
              <b>Give it to:</b> {r.who}
            </p>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Contributor is on Team and Enterprise plans. Artifacts start private; nothing is shared until you choose.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
