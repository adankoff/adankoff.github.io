import { Head } from "../components/Kit";
import { useDeck } from "../deck";
import u from "./slides.module.css";

/** Placeholder for a section that hasn't been built yet. */
export function makeComing(plan: string[]) {
  return function Coming() {
    const { current } = useDeck();
    return (
      <div>
        <Head kicker="Coming soon" title={current.section.title} lede={current.section.blurb} />
        <div className={u.detail}>
          <span className={u.detailKicker}>What this section will cover</span>
          <ul>
            {plan.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };
}
