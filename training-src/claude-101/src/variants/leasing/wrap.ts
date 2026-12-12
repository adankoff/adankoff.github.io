import { createElement } from "react";
import { REF, GLOSSARY, QuickRef, Glossary, type RefGroup } from "../../slides/Wrap";

// The leasing course teaches checking by stakes, hand-offs and scheduled tasks, so its
// quick reference and glossary add them to the shared lists.
const CHECKING: RefGroup = {
  title: "Check before you rely on it",
  items: [
    ["Stakes", "Who is affected if it's wrong?"],
    ["Source", "Where does the document say it?"],
    ["Assumptions", "What did it take for granted?"],
    ["Sign-off", "Someone confirms it before it's used."],
  ],
};

const refGroups: RefGroup[] = REF.flatMap((g) => {
  if (g.title === "Where it goes")
    return [
      CHECKING,
      { ...g, items: [...g.items, ["Hand-off", "Several steps, ending in a file."], ["Scheduled task", "Work that repeats on a timetable."]] },
    ];
  return [g];
});

const COWORK: [string, string] = ["Cowork", "Hands Claude a longer job on your files. You see the plan and the progress, and can stop it at any time."];
const terms: [string, string][] = GLOSSARY.flatMap((t) => (t[0] === "Connector" ? [t, COWORK] : [t]));

export const LeasingQuickRef = () => createElement(QuickRef, { groups: refGroups });
export const LeasingGlossary = () => createElement(Glossary, { terms });
