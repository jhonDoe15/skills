# Sources and decisions

This file records why the factory plugin's `glossary-md-writing` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Written on 2026-12-09 when agents-file-writer was split into a shared routine and one entry-point skill per file type (see the maintainer's request below).

## Source register

### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

### Matt Pocock's domain-modeling formats

`ADR-FORMAT.md` and `GLOSSARY-FORMAT.md` in `skills/engineering/domain-modeling` of https://github.com/mattpocock/skills at `1fffdf0c54d934d4cde43044cdf7477ec5284dfd`, read 2026-12-09. Shows: a three-part bar for recording a decision (hard to reverse, surprising without context, a real trade-off); a glossary format with tight definitions and an Avoid list; a separate `GLOSSARY-MAP.md` for repositories with several contexts.

## Decisions

### GLOSSARY.md gets its own entry-point skill

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole skill; GLOSSARY-FORMAT.md moved here from domain-modeling.
- **Source:** Maintainer's request for doc entry points; Matt Pocock's domain-modeling formats.
- **Evidence:** The format file has strong rules of its own (tight definitions, an Avoid list, no general programming terms), which is the unique content an entry point is for. The maintainer was open to suggestions on which files get one.
- **Transfer:** domain-modeling keeps the live discussion; this skill owns the file.
- **Eval:** None yet.
- **Revisit if:** glossaries are only ever written through domain-modeling.

### One glossary per level; the AGENTS.md map replaces GLOSSARY-MAP.md

- **Status:** Adopted 2026-12-09. Since 2026-12-15 nothing replaces `GLOSSARY-MAP.md`: there is no map, and where a glossary sits says what it covers.
- **Rule:** Where a term lives; GLOSSARY-FORMAT.md "One glossary per level".
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** Upstream lists contexts in a separate `GLOSSARY-MAP.md`. The linked-map rule already lists each level's docs, and relationships between contexts fit the parent's `CONTEXT.md`.
- **Transfer:** One map mechanism instead of two.
- **Eval:** None yet.
- **Revisit if:** context relationships need a dedicated file.

### Avoid lists only words the repository does not use for the concept

- **Status:** Adopted 2026-12-10.
- **Rule:** Finding the terms, and the last check: keep the more frequent word as the term, report the other as a conflict, and list a word under Avoid only when the repository does not use it or the maintainer ruled it out. GLOSSARY-FORMAT.md, "Be opinionated", gains the same limit.
- **Source:** The two reviews of the second Nitpicker trial (see the `project-doc-writing` record).
- **Evidence:** The reviewed glossary listed "baseline", "suppression", "violation" and "identity key" under Avoid. Nitpicker's own docs use them 108, 47, 67 and 4 times.
- **Transfer:** Upstream's rule suits an interview with the maintainer present; a setup run on its own has no authority to rule words out.
- **Eval:** None.
- **Revisit if:** glossaries stop steering anyone away from a confusing word.
