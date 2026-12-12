import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { sectionProgress, useDeck } from "../deck";
import { Head } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Mark } from "../components/Mark";
import u from "./slides.module.css";
import st from "./Start.module.css";

export function Welcome() {
  const { sections, seen, goTo, next, lastVisited, slides } = useDeck();
  const resume = lastVisited && slides.find((x) => x.key === lastVisited);
  const reduce = useReducedMotion();
  const course = sections.filter((x) => x.num !== "0");
  return (
    <div>
      <div className={st.hero}>
        <Mark size={44} className={st.heroMark} />
        <h1 className={st.heroTitle}>
          Claude 401
          <span className={st.heroSub}>Lead Claude adoption across your organization, from the first use case to a measured rollout.</span>
        </h1>
        <div className={st.heroActions}>
          <button type="button" className={u.btn} onClick={next}>
            Start the course <Icon name="arrowRight" />
          </button>
          {resume && resume.index > 1 && (
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => goTo(resume.key)}>
              Resume: {resume.title}
            </button>
          )}
        </div>
      </div>

      <ol className={st.cards}>
        {course.map((sec, i) => {
          const p = sectionProgress(sec, seen);
          const first = `${sec.id}/${sec.slides[0].id}`;
          return (
            <motion.li
              key={sec.id}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.08 + i * 0.04, duration: 0.3 }}
            >
              <button type="button" className={st.card} onClick={() => goTo(first)}>
                <span className={st.cardNum}>{sec.num}</span>
                <span className={st.cardTitle}>{sec.title}</span>
                <span className={st.cardBlurb}>{sec.blurb}</span>
                <span className={st.cardFoot}>
                  <span className={st.bar}>
                    <span style={{ width: `${(p.done / p.total) * 100}%` }} />
                  </span>
                  <span>{p.complete ? "Done" : `${p.total} slides`}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

const ROLES: { id: string; name: string; person: string; icon: IconName; jobs: string[]; secs: string[] }[] = [
  {
    id: "sponsor",
    name: "Executive sponsor",
    person: "Priya Natarajan, COO",
    icon: "target",
    jobs: ["Names the two or three business goals the rollout serves.", "Funds seats and champion time, and protects that time.", "Reads the value report each quarter and decides what scales."],
    secs: ["1", "2", "6"],
  },
  {
    id: "admin",
    name: "IT admin",
    person: "Marcus Bell, IT manager",
    icon: "settings",
    jobs: ["Sets up the organization: domain, single sign-on, provisioning, roles.", "Turns features and connectors on in step with the policy.", "Owns retention settings, audit log exports and usage limits."],
    secs: ["4", "5"],
  },
  {
    id: "risk",
    name: "Security and legal",
    person: "Tom Okafor, privacy lead",
    icon: "shield",
    jobs: ["Writes the data classes and the acceptable use policy.", "Runs the vendor review and approves each new connector.", "Owns the incident playbook."],
    secs: ["3", "5"],
  },
  {
    id: "champ",
    name: "AI champions",
    person: "Elena Ruiz, operations lead",
    icon: "users",
    jobs: ["One per team: runs office hours and collects use-case ideas.", "Turns the prompts that work into shared Projects and Skills.", "Spots problems early and reports them to the rollout team."],
    secs: ["2", "7"],
  },
  {
    id: "manager",
    name: "Team managers",
    person: "Every manager with seats",
    icon: "flag",
    jobs: ["Measures the team's baseline before the pilot starts.", "Makes time for training and asks for examples in one-on-ones.", "Decides with the champion which tasks need a human check."],
    secs: ["2", "6", "7"],
  },
];

export function Roles() {
  const { sections } = useDeck();
  const [r, setR] = useState(0);
  const role = ROLES[r];
  const course = sections.filter((x) => x.num !== "0" && x.num !== "9");
  return (
    <div>
      <Head title="Who does what in a rollout" />
      <div className={st.roles}>
        {ROLES.map((x, i) => (
          <button key={x.id} type="button" className={st.role} aria-pressed={r === i} onClick={() => setR(i)}>
            <span className={st.roleIcon}>
              <Icon name={x.icon} />
            </span>
            <span className={st.roleName}>{x.name}</span>
            <span className={st.rolePerson}>{x.person}</span>
          </button>
        ))}
      </div>
      <div className={st.roleBody}>
        <div className={u.stack}>
          <span className={u.detailKicker}>At Lakeshore Supply Co., {role.person.split(",")[0]}</span>
          <ul className={st.jobs}>
            {role.jobs.map((j) => (
              <motion.li key={role.id + j} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>
                <Icon name="check" size={16} /> {j}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className={u.stack}>
          <span className={u.detailKicker}>Sections that matter most for this role</span>
          <div className={st.secMap}>
            {course.map((sec) => (
              <span key={sec.id} className={st.secCell} data-on={role.secs.includes(sec.num) || undefined}>
                <b>{sec.num}</b> {sec.title}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
