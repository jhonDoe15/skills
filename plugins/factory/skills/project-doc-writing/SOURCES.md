# Sources and decisions

This file records why the factory plugin's `project-doc-writing` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Written on 2026-12-09 when agents-file-writer was split into a shared routine and one entry-point skill per file type (see the maintainer's request below).

## Source register

### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

### The agents-file-writer skill before the split

`plugins/factory/skills/agents-file-writer/SKILL.md` at commit `913ba6e`: 330 lines. Read in full on 2026-12-09. Roughly two thirds is independent of the file type (the Discover-to-Present flow, preflight, collision handling, the keep/move/delete ledger, pointer rules, verification); the rest is specific to agent instruction files (scope selection, harness load chains, harness migration, tone and authorization).

### Matt Pocock's domain-modeling formats

`ADR-FORMAT.md` and `GLOSSARY-FORMAT.md` in `skills/engineering/domain-modeling` of https://github.com/mattpocock/skills at `1fffdf0c54d934d4cde43044cdf7477ec5284dfd`, read 2026-12-09. Shows: a three-part bar for recording a decision (hard to reverse, surprising without context, a real trade-off); a glossary format with tight definitions and an Avoid list; a separate `GLOSSARY-MAP.md` for repositories with several contexts.

### This repository's decision-record format

The "Skill sources and decisions" section of the root `AGENTS.md`, read 2026-12-09. Shows the fields the maintainer already uses for decisions: Status with a date, Rule, Source, Evidence, Transfer, Eval, Revisit if; rejected entries are kept, not deleted.

## Decisions

### One shared routine, loaded by name by each file skill

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole SKILL.md; frontmatter `user-invocable: false`.
- **Source:** Maintainer's request for doc entry points; The agents-file-writer skill before the split.
- **Evidence:** About two thirds of the 330-line skill did not depend on the file type.
- **Transfer:** Every project doc needs the same evidence, ledger, preflight and verification steps.
- **Eval:** None yet.
- **Revisit if:** the file skills start to need different flows.

### The map sits at the top of each level's AGENTS.md

- **Status:** Adopted 2026-12-09.
- **Rule:** Place information by level: the map opens `AGENTS.md`, one `Read <path> when <trigger>` line per doc at the level and per child level.
- **Source:** Maintainer's request for doc entry points; The agents-file-writer skill before the split.
- **Evidence:** The maintainer left the placement open ("depending on what you think is better"). Harnesses that load nested instruction files load `AGENTS.md`, so a map there is read without an extra hop; the old skill already required `Read <path> when <trigger>` pointers from the nearest loaded file.
- **Transfer:** Applies where the harness loads nested `AGENTS.md` files.
- **Eval:** None yet.
- **Revisit if:** maps crowd out the rules below them, or a harness in use does not load nested AGENTS.md.

### A link from each level up to its parent

- **Status:** Rejected 2026-12-09.
- **Rule:** Not adopted. The first draft ended each map with `Parent: ../AGENTS.md`.
- **Source:** Maintainer's request for doc entry points; the maintainer's review of the first draft.
- **Evidence:** The maintainer: "dont hink we need link up, too complex". The level above already links down to this one, which is the rule he asked for.
- **Transfer:** Links run one way, down the tree.
- **Eval:** None yet.
- **Revisit if:** agents that start deep in the tree fail to find rules that live above them.

### A separate MAP.md per level

- **Status:** Rejected 2026-12-09.
- **Rule:** Not adopted.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** A separate file needs its own pointer from a loaded file, which adds a hop before any doc is reached.
- **Transfer:** The maintainer offered to try both; this is the cheaper one to start with.
- **Eval:** None yet.
- **Revisit if:** the trial with the map inside AGENTS.md goes badly.

### Facts live at the lowest level that covers them

- **Status:** Adopted 2026-12-09.
- **Rule:** Place information by level, rules 1 and 3.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** "stuff that is complementary and doesn't relate to levels below it just sits inside of it".
- **Transfer:** Applies to every doc type, including glossary terms and decisions.
- **Eval:** None yet.
- **Revisit if:** the same fact has to be repeated at sibling levels often.

### Up to one DECISIONS.md per level, in the repository's own decision-record style

- **Status:** Adopted 2026-12-09.
- **Rule:** Keep the decision log; DECISIONS-FORMAT.md: Status, Decision, Why, Source, Revisit if; rejected entries kept; titles state the decision.
- **Source:** Maintainer's request for doc entry points; This repository's decision-record format; Matt Pocock's domain-modeling formats.
- **Evidence:** The maintainer chose "One DECISIONS.md per level", then asked for "upto instead, no need also to force it": a level with nothing to record has no file. The fields are a shortened form of the ones in the root AGENTS.md; the bar for recording comes from Matt's three conditions, plus rejected ideas likely to be proposed again.
- **Transfer:** Evidence, Transfer and Eval are dropped because they are specific to skill behaviour claims.
- **Eval:** None yet.
- **Revisit if:** entries need the dropped fields, or the log grows too long to read at a level.

### Descriptive entry titles instead of numbers or codes

- **Status:** Adopted 2026-12-09.
- **Rule:** DECISIONS-FORMAT.md rules: title the entry with the decision itself.
- **Source:** The maintainer's stated preference against short alphanumeric labels for tasks and ideas.
- **Evidence:** A sentence title can be found by search and read in a list.
- **Transfer:** Applies to every decision log this plugin writes.
- **Eval:** None yet.
- **Revisit if:** titles grow too long to scan.
