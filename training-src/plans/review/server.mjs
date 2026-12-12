// Local review page for the Claude 102–203 plans. Reads the plan .md files on every request,
// so edits to a plan show up on reload. Bound to 127.0.0.1 only.
import http from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const plans = join(here, "..");
const PORT = Number(process.env.PORT) || 5191;

const strip = (s) => s.replace(/\*\*(.*?)\*\*/g, "$1").replace(/`([^`]*)`/g, "$1").replace(/\[(.*?)\]\([^)]*\)/g, "$1").trim();
const cells = (row) => row.split("|").slice(1, -1).map((c) => c.trim());

function parse(file) {
  const md = readFileSync(join(plans, file), "utf8");
  const lines = md.split("\n");
  const course = { id: file.replace(/\.md$/, ""), sections: [], questions: [], checked: [] };
  course.title = strip(lines[0].replace(/^#\s*/, "").replace(/^Claude\s+/, "").replace(/\s+—\s+course plan$/i, ""));
  const bullet = (k) => {
    const l = lines.find((x) => x.startsWith(`- **${k}:**`));
    return l ? strip(l.replace(`- **${k}:**`, "")) : "";
  };
  course.promise = bullet("Promise");
  course.audience = bullet("Audience");
  course.length = bullet("Length").split(/[;.,] ?\d+ sections|\. \d|; \d/)[0];
  let section = null;
  let mode = "";
  let slideTable = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const h = l.match(/^## (.*)$/);
    if (h) {
      const t = h[1];
      section = null;
      mode = "";
      slideTable = false;
      if (/^Main habit/i.test(t)) {
        course.habit = strip(t.replace(/^Main habit:\s*/i, ""));
        const next = lines.slice(i + 1).find((x) => x.trim());
        mode = "habit";
        if (next && !next.startsWith("|") && !next.startsWith("-")) course.habitWhy = strip(next);
      } else if (/scenario/i.test(t)) {
        const para = [];
        for (let j = i + 1; j < lines.length && !lines[j].startsWith("## "); j++) {
          if (lines[j].trim() && !lines[j].startsWith("|")) para.push(strip(lines[j].replace(/^- /, "")));
          if (para.length >= 1 && !lines[j].trim()) break;
        }
        course.scenario = para.join(" ");
      } else if (/^Open questions/i.test(t)) mode = "questions";
      else if (/^(\d+\s*·|Wrap-up|\d+ ·)/.test(t)) {
        section = { title: strip(t.replace(/^\d+\s*·\s*/, "")), num: (t.match(/^(\d+)/) || [, ""])[1], slides: [] };
        course.sections.push(section);
      }
      continue;
    }
    if (mode === "questions") {
      const q = l.match(/^\d+\.\s+(.*)$/);
      if (q) course.questions.push(strip(q[1]));
    }
    if (section && l.startsWith("|") && !/^\|\s*-/.test(l)) {
      const c = cells(l);
      if (/^\|\s*-/.test(lines[i + 1] || "")) {
        slideTable = /^Slide$/i.test(c[0]);
        continue;
      }
      if (slideTable && c[0]) section.slides.push({ title: strip(c[0]).replace(/\s*◆$/, ""), shows: strip(c[1] || "").replace(/\s*Checked Dec 2026:.*$/, "") });
    }
    const ck = l.match(/Checked Dec 2026:\s*(.*)$/);
    if (ck) course.checked.push(strip(ck[1]).replace(/\s*\|?\s*$/, "").replace(/\s*Sources?:.*$/, ""));
  }
  course.slideCount = course.sections.reduce((n, s) => n + s.slides.length, 0);
  return course;
}

const server = http.createServer((req, res) => {
  try {
    if (req.url === "/data.json") {
      const files = readdirSync(plans).filter((f) => /^claude-\d+\.md$/.test(f)).sort();
      res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
      res.end(JSON.stringify(files.map(parse)));
      return;
    }
    const file = req.url === "/" || req.url.startsWith("/?") ? "index.html" : req.url.slice(1);
    if (!["index.html", "app.js", "style.css"].includes(file)) {
      res.writeHead(404).end("Not found");
      return;
    }
    const type = { html: "text/html", js: "text/javascript", css: "text/css" }[file.split(".").pop()];
    res.writeHead(200, { "content-type": `${type}; charset=utf-8`, "cache-control": "no-store" });
    res.end(readFileSync(join(here, file)));
  } catch (e) {
    res.writeHead(500).end(String(e));
  }
});
server.listen(PORT, "127.0.0.1", () => console.log(`Next courses review: http://localhost:${PORT}`));
