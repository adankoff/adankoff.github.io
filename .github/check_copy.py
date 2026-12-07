#!/usr/bin/env python3
"""Flag AI-writing tells in the site's visible copy. Rules: .github/WRITING.md

Usage: python3 .github/check_copy.py [files...]   (default: every .html page except demos and tools)
Exit code 1 if any rule fires.
"""
import glob, html, re, sys
from html.parser import HTMLParser

KICKER_CLASSES = {"t-archive__label", "tier__label", "t-offer__label", "t-path__step", "t-offer__num",
                  "t-offer__guarantee", "workshop-card__audience", "section__eyebrow", "eyebrow", "kicker"}
WORDS_EN = r"delve|tapestry|testament|underscore[sd]?|pivotal|showcas\w*|seamless\w*|robust|leverag\w*|elevat\w*|unlock\w*|empower\w*|navigat\w*|landscape|game.changer|cutting.edge|transformative|transform\w*|journey|holistic|synerg\w*|streamlin\w*|crucial|vibrant|boasts?|nestled|foster\w*|multifaceted|additionally|moreover|furthermore|supercharg\w*|revolution\w*|next.level|10x|ten times|in today.s|at its core|worth noting|here.s (what|why|how|the)|let.s|really|truly|simply|genuinely|actually|quietly|deeply|effortless\w*|ever.evolving|harness\w*|realm|embark|bustling|state.of.the.art|best.in.class|world.class|one.stop|already pay\w*"
WORDS_FR = r"incontournable|révolution\w*|propuls\w*|véritable|au cœur de|non seulement|plutôt que|dans un monde où|n.hésitez pas|libérez|boostez|sans effort|de pointe|10 fois|dix fois|payez déjà|paie déjà|paient déjà"
CONTRAST = r"\w, not (a |an |the )?\w|\bno [a-z]+ marathon|\binstead of\b|\bnot (just|only|merely)\b|\bisn.t [^.]{1,40}, it.s\b|\brather than\b|\bnot [^.,]{1,30}, but\b|\bit.s not [^.]{1,40}\. it.s\b"

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.stack = []; self.blocks = []; self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"): self.skip += 1
        cls = set((dict(attrs).get("class") or "").split())
        self.stack.append((tag, cls)); self.blocks.append([tag, cls, ""])
    def handle_endtag(self, tag):
        if tag in ("script", "style"): self.skip -= 1
        while self.stack:
            t, _ = self.stack.pop()
            if t == tag: break
    def handle_data(self, d):
        if self.skip or not d.strip() or not self.blocks: return
        tag, cls = self.stack[-1] if self.stack else ("", set())
        self.blocks.append([tag, cls, d.strip()])

def check(path):
    s = open(path, encoding="utf-8").read()
    s = s[s.find("</header>"):s.find("<!-- Footer")] if "<!-- Footer" in s else s
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    p = P(); p.feed(s)
    fr = path.startswith("fr/")
    hits = []
    for tag, cls, text in p.blocks:
        if not text: continue
        t = html.unescape(text)
        if re.search("[—–]", t): hits.append(("dash", t))
        if re.search(r"\b(%s)\b" % (WORDS_FR if fr else WORDS_EN), t, re.I): hits.append(("ai-word", t))
        if not fr and re.search(CONTRAST, t, re.I): hits.append(("not-x-but-y", t))
        if cls & KICKER_CLASSES: hits.append(("kicker-label", t))
        if tag in ("h1", "h2", "h3", "h4"):
            if t[:1] in "“\"«": hits.append(("quote-heading", t))
            if re.search(r"\w: \w", t): hits.append(("colon-heading", t))
        sents = [x for x in re.split(r"(?<=[.!?])\s+", t) if x]
        run = 0
        for x in sents:
            run = run + 1 if len(x.split()) <= 5 else 0
            if run >= 3: hits.append(("staccato", t)); break
        if re.search(r"(^|\. )No \w+[^.]{0,30}\. No ", t): hits.append(("negative-list", t))
        if re.search(r"\b[\w'’-]+, [\w'’ -]{1,25},? (and|or|et|ou) [\w'’-]+", t): hits.append(("triad", t))
    return hits

FLAGS_WARN = "--warn" in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith("--")]
files = args or sorted(f for f in glob.glob("**/*.html", recursive=True)
                               if not f.startswith(("tools/", "demos")))
WARN_ONLY = {"triad"}  # real lists are fine; review each one by hand
total = warns = 0
for f in files:
    for rule, t in check(f):
        level = "warn" if rule in WARN_ONLY else "FAIL"
        if level == "warn":
            warns += 1
            if "--warn" not in sys.argv[1:] and not FLAGS_WARN: continue
        else:
            total += 1
        print(f"{f}: {level} [{rule}] {t[:110]}")
print(f"\n{total} failure(s), {warns} triad warning(s) in {len(files)} file(s). Add --warn to list warnings.")
sys.exit(1 if total else 0)
