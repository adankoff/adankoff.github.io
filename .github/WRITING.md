# How this site is written

The copy should read like Alex wrote it. These rules come from Wikipedia's "Signs of AI writing" list, the humanizer and stop-slop checklists, and Alex's own edits to this site in December 2026. They apply to the English and French pages alike.

Run the checker before every commit that touches copy:

```
python3 .github/check_copy.py            # every page except demos and tools
python3 .github/check_copy.py --warn     # also list three-item lists to review
python3 .github/check_copy.py index.html # one page
```

It fails on rules 1 to 7. It only warns on rule 8, because some lists really do have three items.

## Layout

1. **No kicker labels.** No small uppercase label above a heading ("SOUND FAMILIAR?", "THE PATH", "01 · LEARN", "FOR: SMALL TEAMS"). The heading has to carry the section by itself. The checker looks for the classes these labels used.
2. **No made-up customer quotes as headings.** A heading wrapped in quotation marks ("We bought the licences.") reads as staged. Use a real quote with permission or say it plainly.
3. **No colon headings.** "Find: a ranked list" is a label in disguise. Write "Find where AI pays off".

## Sentences

4. **No em or en dashes.** Use a period, comma, colon or parentheses.
5. **No contrast setups.** Cut "not X but Y", "X, not Y", "instead of", "rather than", "isn't X, it's Y" and "No X. No Y." Say what it is.
6. **No staccato runs.** Three short fragments in a row ("AI does the legwork. Your people make the calls. All in…") is the strongest tell on this site. Write one sentence that says the thing.
7. **No AI vocabulary or hype.** Banned in English: delve, leverage, unlock, empower, seamless, robust, transform, journey, landscape, navigate, elevate, crucial, pivotal, showcase, foster, game-changer, cutting-edge, supercharge, 10x, "let's", "here's what", really, truly, simply, actually, genuinely. Banned in French: incontournable, propulser, véritable, au cœur de, non seulement, plutôt que, boostez, libérez, n'hésitez pas. The full list is in the checker.
8. **Watch three-item lists.** Keep a list of three only when there are three real things (Claude, Copilot or ChatGPT). Never stack two of them in one sentence.

## Content

- **One specific detail beats a summary.** Write "the summary that took an afternoon", never "boost productivity".
- **Name who acts.** "Someone on your team checks it", not "it gets reviewed".
- **Say each thing once per page.** If a heading already says it, the paragraph under it adds a new fact or gets cut.
- **No client names, no prices,** and no results we can't show.
- **Don't sell on "you already pay for it".** Alex cut it everywhere on 2026-12-07. Name the tool (Copilot, Claude) when it matters, and leave the licence out.
- **Read it aloud.** If you stop halfway through a sentence to work out its structure, rewrite it.
