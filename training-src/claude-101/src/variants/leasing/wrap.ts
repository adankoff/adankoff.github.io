import { createElement } from "react";
import { REF, GLOSSARY, QuickRef, Glossary, type RefGroup } from "../../slides/Wrap";

// The leasing course teaches the four checks, hand-offs and scheduled tasks, so its
// quick reference and glossary add them to the shared lists.
const FOUR_CHECKS: RefGroup = {
  title: "Before you use it",
  items: [
    ["Risk", "What happens if this is wrong?"],
    ["Reason", "Ask for the source or reasoning."],
    ["Challenge", "Test the assumptions."],
    ["Review", "A person checks it before it's shared."],
  ],
};

const refGroups: RefGroup[] = REF.flatMap((g) => {
  if (g.title === "Where it goes")
    return [
      FOUR_CHECKS,
      { ...g, items: [...g.items, ["Hand-off", "A multi-step task that ends in a file."], ["Scheduled task", "Work that repeats on a timetable."]] },
    ];
  return [g];
});

const COWORK: [string, string] = ["Cowork", "Where you hand Claude a multi-step task on your files. It shows its plan and each step, and you can stop it."];
const terms: [string, string][] = GLOSSARY.flatMap((t) => (t[0] === "Connector" ? [t, COWORK] : [t]));

export const LeasingQuickRef = () => createElement(QuickRef, { groups: refGroups });
export const LeasingGlossary = () => createElement(Glossary, { terms });
