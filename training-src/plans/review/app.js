// Review page for the next courses. Feedback is kept in this browser (localStorage)
// and copied out as markdown with "Copy my feedback".
const KEY = "next-courses-feedback";
const fb = JSON.parse(localStorage.getItem(KEY) || "{}");
let courses = [];

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) n.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined) n.append(k);
  return n;
};

let saveTimer;
const save = () => {
  localStorage.setItem(KEY, JSON.stringify(fb));
  const s = document.getElementById("saved");
  s.textContent = "Saved";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => (s.textContent = ""), 1200);
  renderPath();
};

const note = (key, placeholder, big) => {
  const t = el("textarea", { class: big ? "note big" : "note", placeholder, "aria-label": placeholder });
  t.value = fb[key] || "";
  t.addEventListener("input", () => {
    if (t.value.trim()) fb[key] = t.value;
    else delete fb[key];
    save();
  });
  return t;
};

const VERDICTS = [
  ["good", "Looks good"],
  ["change", "Needs changes"],
  ["cut", "Cut it"],
];

function renderPath() {
  const p = document.getElementById("path");
  p.replaceChildren(
    el("span", { class: "done" }, "101 · Claude 101 ✓"),
    ...courses.flatMap((c) => [
      el("span", { class: "arrow", "aria-hidden": "true" }, "→"),
      el("a", { href: `#${c.id}` }, el("span", { class: "dot", "data-v": fb[`${c.id}:verdict`] || "" }), c.title.split(" · ")[0] + " · " + c.title.split(" · ")[1]),
    ]),
  );
}

function course(c) {
  const vKey = `${c.id}:verdict`;
  const verdict = el(
    "div",
    { class: "verdict", role: "group", "aria-label": "Verdict" },
    VERDICTS.map(([v, label]) =>
      el(
        "button",
        {
          type: "button",
          "data-v": v,
          "aria-pressed": String(fb[vKey] === v),
          onclick: (e) => {
            fb[vKey] = fb[vKey] === v ? undefined : v;
            if (!fb[vKey]) delete fb[vKey];
            for (const b of e.currentTarget.parentElement.children) b.setAttribute("aria-pressed", String(fb[vKey] === b.dataset.v));
            save();
          },
        },
        label,
      ),
    ),
  );
  const [num, ...rest] = c.title.split(" · ");
  return el(
    "section",
    { class: "course", id: c.id },
    el(
      "div",
      { class: "courseHead" },
      el(
        "div",
        {},
        el("div", { class: "num" }, `Claude ${num}`),
        el("h2", {}, rest.join(" · ")),
        el("p", { class: "promise" }, c.promise.replace(/^After this course you can /, "You'll be able to ")),
        el(
          "div",
          { class: "chips" },
          el("span", { class: "chip habit" }, "Habit: ", el("b", {}, c.habit)),
          el("span", { class: "chip" }, el("b", {}, `${c.slideCount}`), " slides"),
          el("span", { class: "chip" }, c.length),
          el("span", { class: "chip" }, "For ", c.audience.replace(/\.$/, "")),
        ),
      ),
      verdict,
    ),
    c.scenario ? el("p", { class: "scenario" }, el("b", {}, "Running example: "), c.scenario) : null,
    el(
      "div",
      { class: "sections" },
      c.sections.map((s) =>
        el(
          "div",
          { class: "section" },
          el("h3", {}, s.num !== "" ? el("span", { class: "sn" }, s.num) : null, s.title),
          el(
            "ul",
            { class: "slides" },
            s.slides.map((sl) => {
              const shows = el("p", { class: "shows", hidden: "" }, sl.shows);
              const b = el(
                "button",
                {
                  type: "button",
                  "aria-expanded": "false",
                  onclick: () => {
                    const open = b.getAttribute("aria-expanded") === "true";
                    b.setAttribute("aria-expanded", String(!open));
                    shows.hidden = open;
                  },
                },
                sl.title,
              );
              return el("li", {}, b, shows);
            }),
          ),
          note(`${c.id}:section:${s.title}`, "Note on this section…"),
        ),
      ),
    ),
    el(
      "div",
      { class: "lower" },
      el(
        "div",
        {},
        el("h4", {}, "Questions for you"),
        el(
          "ol",
          { class: "questions" },
          c.questions.map((q, i) => el("li", {}, el("p", {}, `${i + 1}. ${q}`), note(`${c.id}:q${i + 1}`, "Your answer…"))),
        ),
      ),
      el(
        "div",
        {},
        el("h4", {}, "Overall feedback"),
        note(`${c.id}:overall`, "What would you change, add or cut in this course?", true),
        c.checked.length
          ? el(
              "details",
              { class: "facts" },
              el("summary", {}, `${c.checked.length} feature facts checked against Anthropic's help center (Dec 2026)`),
              el("ul", {}, c.checked.map((f) => el("li", {}, f))),
            )
          : null,
      ),
    ),
  );
}

function feedbackMarkdown() {
  const out = ["# Feedback on the next courses", ""];
  for (const c of courses) {
    const lines = [];
    const v = fb[`${c.id}:verdict`];
    if (v) lines.push(`- Verdict: ${VERDICTS.find(([k]) => k === v)[1]}`);
    if (fb[`${c.id}:overall`]) lines.push(`- Overall: ${fb[`${c.id}:overall`]}`);
    for (const s of c.sections) {
      const n = fb[`${c.id}:section:${s.title}`];
      if (n) lines.push(`- Section "${s.title}": ${n}`);
    }
    c.questions.forEach((q, i) => {
      const a = fb[`${c.id}:q${i + 1}`];
      if (a) lines.push(`- Q${i + 1} (${q.slice(0, 80)}${q.length > 80 ? "…" : ""}): ${a}`);
    });
    if (lines.length) out.push(`## ${c.title}`, ...lines, "");
  }
  return out.length > 2 ? out.join("\n") : "No feedback yet.";
}

document.getElementById("copy").addEventListener("click", async (e) => {
  const text = feedbackMarkdown();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = el("textarea");
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const b = e.currentTarget;
  b.textContent = "Copied";
  setTimeout(() => (b.textContent = "Copy my feedback"), 1400);
});

fetch("data.json")
  .then((r) => r.json())
  .then((data) => {
    courses = data;
    const total = data.reduce((n, c) => n + c.slideCount, 0);
    document.getElementById("sub").textContent = `${data.length} courses after Claude 101 · ${total} slides planned · mark each one and leave notes; they save in this browser`;
    renderPath();
    document.getElementById("courses").replaceChildren(...data.map(course));
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  });
