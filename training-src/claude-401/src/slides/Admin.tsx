import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Chips, Console, Detail, Illustrative, Pill, StepList, Toggle, type NavItem, type Tone } from "../components/Widgets";
import u from "./slides.module.css";
import a from "./Admin.module.css";

const NAV: NavItem[] = [
  { id: "members", label: "Members", icon: "users" },
  { id: "security", label: "Security", icon: "shield" },
  { id: "capabilities", label: "Capabilities", icon: "sliders" },
  { id: "connectors", label: "Connectors", icon: "plug" },
  { id: "skills", label: "Plugins & skills", icon: "sparkle" },
  { id: "data", label: "Data and privacy", icon: "lock" },
  { id: "usage", label: "Usage", icon: "chart" },
];

/* ---------------- 4.1 Team or Enterprise ---------------- */

const NEEDS: { need: string; plan: "both" | "ent" }[] = [
  { need: "Single sign-on with our identity provider", plan: "both" },
  { need: "Org-wide Skills and connector controls", plan: "both" },
  { need: "Usage analytics", plan: "both" },
  { need: "Automatic provisioning with SCIM", plan: "ent" },
  { need: "Audit logs and the Compliance API", plan: "ent" },
  { need: "Our own data retention period", plan: "ent" },
  { need: "Bring every account on our domain into the org", plan: "ent" },
  { need: "IP allowlisting", plan: "ent" },
  { need: "Spend limits per group or person", plan: "ent" },
  { need: "A HIPAA-ready setup", plan: "ent" },
];

export function Plan() {
  const [on, setOn] = useState<boolean[]>(NEEDS.map((_, i) => i < 3));
  const ent = NEEDS.filter((n, i) => on[i] && n.plan === "ent");
  return (
    <div>
      <Head title="Team or Enterprise: let your must-haves decide" />
      <div className={u.split}>
        <div className={a.needs}>
          {NEEDS.map((n, i) => (
            <button key={n.need} type="button" className={a.need} aria-pressed={on[i]} onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}>
              <span className={a.box}>{on[i] && <Icon name="check" size={14} stroke={2.6} />}</span>
              <span className={a.needText}>{n.need}</span>
              <Pill tone={n.plan === "ent" ? "accent" : "muted"}>{n.plan === "ent" ? "Enterprise" : "Both"}</Pill>
            </button>
          ))}
        </div>
        <Detail id={ent.length ? "ent" : "team"} kicker="Tick what you must have" title={ent.length ? "Enterprise" : "Team can do it"} height={400}>
          {ent.length ? (
            <p>
              {ent.length} of your must-haves {ent.length === 1 ? "is" : "are"} Enterprise only, marked on the left. Enterprise starts at 20 seats.
            </p>
          ) : (
            <p>Team covers it. Team is for 2 to 150 people, with Standard and Premium seats you can mix. Premium seats have more usage.</p>
          )}
          <div className={u.tip}>
            <Icon name="flag" /> Ask security and legal for their must-haves first. Audit logs and retention are often the deciding items.
          </div>
        </Detail>
      </div>
      <p className={u.disclaimer}>From claude.com/pricing, December 2026. Plans change: check the page before you buy.</p>
    </div>
  );
}

/* ---------------- 4.2 Identity ---------------- */

const ID_STEPS: { title: string; body: string; nav: string; screen: { label: string; value: string; tone?: Tone }[]; note: string }[] = [
  {
    title: "Verify your domain",
    body: "Add a DNS TXT record to prove you own lakeshore.example.",
    nav: "security",
    screen: [
      { label: "Domain", value: "lakeshore.example" },
      { label: "TXT record", value: "anthropic-domain-verification=…" },
      { label: "Status", value: "Verified", tone: "ok" },
    ],
    note: "Domain verification comes before single sign-on. It goes on the root domain.",
  },
  {
    title: "Turn on single sign-on",
    body: "SAML 2.0 or OIDC, with your identity provider.",
    nav: "security",
    screen: [
      { label: "Protocol", value: "SAML 2.0" },
      { label: "Identity provider", value: "Your provider (help guides cover Okta and Entra ID)" },
      { label: "Require SSO", value: "After the pilot", tone: "warn" },
    ],
    note: "Anthropic's admin guide suggests enforcing SSO once the pilot group has signed in cleanly.",
  },
  {
    title: "Choose how accounts are created",
    body: "Just-in-time at first sign-in, or SCIM from your directory.",
    nav: "members",
    screen: [
      { label: "Just-in-time", value: "Team and Enterprise" },
      { label: "SCIM", value: "Enterprise only", tone: "accent" },
      { label: "Both on?", value: "Don't: SCIM wins", tone: "bad" },
    ],
    note: "SCIM also removes people when they leave your directory, so seats don't outlive jobs.",
  },
  {
    title: "Map groups to roles",
    body: "Send a “groups” attribute so directory groups become Claude roles.",
    nav: "members",
    screen: [
      { label: "IT-Admins", value: "Admin" },
      { label: "Claude-Pilot", value: "User" },
      { label: "Claude-Owners", value: "Owner" },
    ],
    note: "Manage access in the directory you already audit, instead of by hand in the console.",
  },
  {
    title: "Capture the domain (Enterprise)",
    body: "Bring every account on your domain into the organization.",
    nav: "security",
    screen: [
      { label: "Needs", value: "Enforced SSO, JIT or SCIM, restricted org creation" },
      { label: "Preview", value: "37 personal accounts found", tone: "warn" },
      { label: "Undo", value: "Not possible", tone: "bad" },
    ],
    note: "It can't be undone. Read the preview of affected accounts and tell those people first.",
  },
];

export function Identity() {
  const [i, setI] = useState(0);
  const st = ID_STEPS[i];
  return (
    <div>
      <Head title="Identity first: domain, sign-on, accounts" />
      <div className={a.adminSplit}>
        <StepList items={ID_STEPS.map((x) => ({ title: x.title, body: x.body }))} active={i} onSelect={setI} compact />
        <div className={u.stack}>
          <Console nav={NAV} active={st.nav} heading={st.title} height={530}>
            <motion.div key={i} className={a.kv} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {st.screen.map((r) => (
                <div key={r.label} className={a.kvRow}>
                  <span>{r.label}</span>
                  {r.tone ? <Pill tone={r.tone}>{r.value}</Pill> : <strong>{r.value}</strong>}
                </div>
              ))}
            </motion.div>
            <p className={a.consoleNote}>
              <Icon name="flag" size={16} /> {st.note}
            </p>
          </Console>
          <Illustrative />
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.3 Roles ---------------- */

const ROLES: { id: string; name: string; can: string[]; who: string }[] = [
  { id: "user", name: "User", can: ["Uses Claude, Projects, Skills and approved connectors", "No access to organization settings"], who: "Almost everyone." },
  { id: "admin", name: "Admin", can: ["Manages members and invitations", "On Enterprise, sees analytics (except spend)"], who: "The help desk and the IT team." },
  { id: "owner", name: "Owner", can: ["Everything an Admin can", "Organization settings: capabilities, connectors, custom connectors, skills, retention, billing"], who: "Two or three people in IT and security. Keep the list short." },
  { id: "primary", name: "Primary Owner", can: ["Everything an Owner can", "Exactly one per organization"], who: "Make it a shared service account, so it doesn't leave with a person." },
  { id: "custom", name: "Custom (Enterprise)", can: ["No permissions of its own", "Gets everything from custom roles assigned to the person's groups"], who: "For splits like “manages connectors but not billing”." },
];
const MEMBERS = [
  { n: "Marcus Bell", e: "IT manager", r: "owner" },
  { n: "IT service account", e: "it-claude@…", r: "primary" },
  { n: "Aisha Khan", e: "Help desk", r: "admin" },
  { n: "Elena Ruiz", e: "Operations", r: "user" },
  { n: "Jordan Lee", e: "Customer service", r: "user" },
  { n: "Data team", e: "Group: Analytics", r: "custom" },
];

export function Roles() {
  const [r, setR] = useState("owner");
  const role = ROLES.find((x) => x.id === r)!;
  return (
    <div>
      <Head title="Give each role the least it needs" />
      <div className={a.adminSplit}>
        <Console nav={NAV} active="members" heading="Members" height={480}>
          <table className={a.members}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {MEMBERS.map((m) => (
                <tr key={m.n} data-on={m.r === r || undefined}>
                  <td>
                    <strong>{m.n}</strong>
                    <span>{m.e}</span>
                  </td>
                  <td>
                    <button type="button" className={a.roleBtn} aria-pressed={m.r === r} onClick={() => setR(m.r)}>
                      {ROLES.find((x) => x.id === m.r)!.name}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Console>
        <Detail id={r} kicker="Role" title={role.name} height={480}>
          <ul className={a.canList}>
            {role.can.map((x) => (
              <li key={x}>
                <Icon name="check" size={16} /> {x}
              </li>
            ))}
          </ul>
          <p>
            <strong>Give it to:</strong> {role.who}
          </p>
        </Detail>
      </div>
      <p className={u.disclaimer}>Roles from Anthropic's help centre article “Roles and permissions”, December 2026. Click a role in the table.</p>
    </div>
  );
}

/* ---------------- 4.4 Capabilities ---------------- */

type Phase = 0 | 1 | 2;
const CAPS: { id: string; nav: string; label: string; desc: string; phases: [boolean, boolean, boolean]; note: string }[] = [
  { id: "code", nav: "capabilities", label: "Cloud code execution and file creation", desc: "Needed for Artifacts and Skills", phases: [true, true, true], note: "Artifacts and Skills don't work without it. Most organizations turn it on from day one." },
  { id: "extshare", nav: "capabilities", label: "Artifacts: external sharing", desc: "Links people outside the org can open", phases: [false, false, true], note: "Internal sharing is the default. Keep external and public sharing off until the policy says what may leave the company." },
  { id: "userskills", nav: "skills", label: "User-created skills", desc: "Members can add their own Skills", phases: [false, true, true], note: "Start with Skills you provision for everyone. Allow personal Skills once champions can help people write good ones." },
  { id: "requests", nav: "connectors", label: "Let members request connectors", desc: "Requests go to Owners for approval", phases: [true, true, true], note: "On by default for Team, off for Enterprise. Requests tell you which tools people need." },
  { id: "browser", nav: "capabilities", label: "Browser access (Claude in Chrome)", desc: "With site allow and block lists", phases: [false, false, true], note: "Anthropic recommends starting with a short allowlist of sites. Browser agents carry prompt-injection risk: see section 5." },
  { id: "cowork", nav: "capabilities", label: "Cowork", desc: "Multi-step tasks on files and apps", phases: [false, true, true], note: "Has its own settings page. Turn it on for trained groups first." },
  { id: "claudecode", nav: "capabilities", label: "Claude Code", desc: "Comes with the seat type you assign", phases: [false, true, true], note: "Assign seats that include Claude Code to developers once their own pilot plan is in place." },
];
const PHASES = ["Pilot", "Month 2", "Month 3+"];

export function Capabilities() {
  const [phase, setPhase] = useState<Phase>(0);
  const [over, setOver] = useState<Record<string, boolean>>({});
  const [sel, setSel] = useState(0);
  const state = (i: number) => over[`${phase}:${CAPS[i].id}`] ?? CAPS[i].phases[phase];
  const cap = CAPS[sel];
  return (
    <div>
      <Head title="Turn features on in stages" />
      <div className={a.phaseRow}>
        <span className={u.detailKicker}>Load a suggested stage</span>
        <Chips label="Stage" items={PHASES.map((p, i) => ({ id: i as Phase, label: p }))} active={phase} onSelect={(p) => setPhase(p)} />
      </div>
      <div className={a.adminSplit}>
        <Console nav={NAV} active={cap.nav} heading="Organization settings" height={545}>
          <div className={a.toggles}>
            {CAPS.map((c, i) => (
              <div key={c.id} className={a.toggleWrap} data-sel={sel === i || undefined} onMouseDown={() => setSel(i)}>
                <Toggle
                  on={state(i)}
                  label={c.label}
                  desc={c.desc}
                  onClick={() => {
                    setSel(i);
                    setOver((o) => ({ ...o, [`${phase}:${c.id}`]: !state(i) }));
                  }}
                />
              </div>
            ))}
          </div>
        </Console>
        <Detail id={sel} kicker={`${PHASES[phase]}: ${state(sel) ? "on" : "off"}`} title={cap.label} height={545}>
          <p>{cap.note}</p>
          <p className={a.muted}>Anthropic's admin guide stages features: Projects, Artifacts and connectors first; then Research; then Claude Code and Skills; custom connectors and scheduled tasks last.</p>
        </Detail>
      </div>
      <Illustrative />
    </div>
  );
}

/* ---------------- 4.5 Connectors ---------------- */

const CONNECTORS: { name: string; kind: string; reads: string; cls: string; tools: { t: string; write: boolean }[]; status: [string, Tone] }[] = [
  { name: "File storage", kind: "Directory connector", reads: "Documents the person can already open", cls: "Up to Confidential", tools: [{ t: "Search files", write: false }, { t: "Read file", write: false }, { t: "Create file", write: true }], status: ["Approved, read only", "ok"] },
  { name: "Team chat", kind: "Directory connector", reads: "Channels the person is in", cls: "Internal", tools: [{ t: "Search messages", write: false }, { t: "Read thread", write: false }, { t: "Post message", write: true }], status: ["Approved", "ok"] },
  { name: "CRM", kind: "Directory connector", reads: "Accounts, contacts, opportunities", cls: "Confidential", tools: [{ t: "Look up account", write: false }, { t: "Update opportunity", write: true }], status: ["Pilot: sales only", "warn"] },
  { name: "Price-rules server", kind: "Custom connector (built by IT)", reads: "Price lists and margin rules", cls: "Confidential", tools: [{ t: "Get price", write: false }, { t: "Check margin", write: false }], status: ["In review", "warn"] },
  { name: "Unknown PDF tool", kind: "Custom connector, third party", reads: "Any file sent to it", cls: "Unknown", tools: [{ t: "Convert file", write: true }], status: ["Declined", "bad"] },
];
const QUESTIONS = ["Who runs the server, and do we trust them?", "What can it read, and what's the highest data class?", "Which tools write or send? Can we turn those off?", "Does it use the person's own access, or one shared account?"];

export function Connectors() {
  const [i, setI] = useState(0);
  const [writes, setWrites] = useState<Record<string, boolean>>({});
  const c = CONNECTORS[i];
  return (
    <div>
      <Head title="Approve connectors one at a time" />
      <div className={a.connRow}>
        <div className={a.connList}>
          {CONNECTORS.map((x, j) => (
            <button key={x.name} type="button" className={a.conn} aria-pressed={i === j} onClick={() => setI(j)}>
              <Icon name="plug" size={18} />
              <span className={a.connName}>
                {x.name}
                <span>{x.kind}</span>
              </span>
              <Pill tone={x.status[1]}>{x.status[0]}</Pill>
            </button>
          ))}
        </div>
        <motion.div key={i} className={a.connCard} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <div className={a.kvRow}>
            <span>Reads</span>
            <strong>{c.reads}</strong>
          </div>
          <div className={a.kvRow}>
            <span>Highest data class</span>
            <strong>{c.cls}</strong>
          </div>
          <span className={u.detailKicker}>Tools</span>
          {c.tools.map((t) => {
            const k = `${c.name}:${t.t}`;
            const on = t.write ? writes[k] ?? false : true;
            return <Toggle key={k} on={on} label={t.t} desc={t.write ? "Writes or sends: off unless needed" : "Read only"} onClick={t.write ? () => setWrites((w) => ({ ...w, [k]: !on })) : undefined} disabled={!t.write} />;
          })}
        </motion.div>
        <div className={a.questions}>
          <span className={u.detailKicker}>Ask before approving</span>
          <ol>
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          <p className={a.muted}>Only Owners can add custom connectors. Anthropic warns that custom connectors reach services it hasn't verified.</p>
        </div>
      </div>
      <TryIt
        items={[
          { label: "Review a connector", text: "We're deciding whether to approve a Claude connector for [tool]. List what it could read and do, the riskiest tool it exposes, which tools to turn off for a first pilot, and the questions to ask its vendor." },
        ]}
      />
    </div>
  );
}

/* ---------------- 4.6 Data, retention and audit ---------------- */

const DATA_ROWS: { label: string; value: string; tone: Tone; detail: string; plan: string }[] = [
  { label: "Model training", value: "Not used by default", tone: "ok", detail: "Anthropic doesn't train on inputs and outputs from commercial products by default. The exceptions are feedback people send with the thumbs buttons and programs you opt into. Tell staff what a thumbs rating sends.", plan: "Team and Enterprise" },
  { label: "Data retention", value: "Custom: 1 year", tone: "accent", detail: "Kept until you set a period; the minimum is 30 days. Only Owners can change it. Shortening it permanently deletes everything outside the new window, so agree the period with legal first.", plan: "Enterprise" },
  { label: "Audit logs", value: "Export logs", tone: "accent", detail: "Owners export a CSV of the last 180 days of activity, sent as an emailed link. It records who did what and when, without chat content. Export it on a schedule if you need longer.", plan: "Enterprise" },
  { label: "Compliance API", value: "Enabled on request", tone: "accent", detail: "Lets your eDiscovery, data-loss or archiving tools read activity and content, and delete it. Ask Anthropic to turn it on and keep the access key in your secrets store.", plan: "Enterprise" },
  { label: "Spend limits", value: "Org, group and user", tone: "warn", detail: "Set limits at each level, or pool a budget for a group. People are told at 75% and 95%. With no limit set, spend is uncapped.", plan: "Enterprise (usage-based)" },
  { label: "Where inference runs", value: "US only", tone: "muted", detail: "Enterprise can keep inference in the United States. Check the regional compliance page for other regions before you promise them to anyone.", plan: "Enterprise" },
];

export function DataSettings() {
  const [i, setI] = useState(1);
  const row = DATA_ROWS[i];
  return (
    <div>
      <Head title="Retention, audit logs and spend" />
      <div className={a.adminSplit}>
        <Console nav={NAV} active={i === 4 ? "usage" : "data"} heading={i === 4 ? "Usage" : "Data and privacy"} height={410}>
          <div className={a.dataRows}>
            {DATA_ROWS.map((r, j) => (
              <button key={r.label} type="button" className={a.dataRow} aria-pressed={i === j} onClick={() => setI(j)}>
                <span>{r.label}</span>
                <Pill tone={r.tone}>{r.value}</Pill>
              </button>
            ))}
          </div>
        </Console>
        <Detail id={i} kicker={row.plan} title={row.label} height={410}>
          <p>{row.detail}</p>
        </Detail>
      </div>
      <Illustrative />
    </div>
  );
}
