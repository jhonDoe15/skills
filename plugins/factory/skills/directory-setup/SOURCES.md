# Sources and decisions

This file records why the factory plugin's `directory-setup` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Written on 2026-12-09 when agents-file-writer was split into a shared routine and one entry-point skill per file type (see the maintainer's request below).

## Source register

### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

## Decisions

### A setup skill applies the map and the decision log to a whole level

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole skill: decide the doc set, call each file skill, write the map, link from the parent, start DECISIONS.md.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** "decision log should maybe be part of a different setup directory or something skill that uses the other files skills".
- **Transfer:** The decision-log format itself sits in `project-doc-writing`, so file skills can record decisions without loading this skill.
- **Eval:** None yet.
- **Revisit if:** the maintainer wants the decision log owned here only.

### TAXONOMY, CONTRIBUTING, TESTING and VERIFICATION are cards, not skills

- **Status:** Adopted 2026-12-09.
- **Rule:** Step 2 table and `cards/`: each of the four has a short card that this skill reads one at a time.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** The maintainer listed these four among the file types, then said he was open to suggestions on all but AGENTS and CONTEXT. Each card is 30 to 40 lines; the plugin already has more than 40 skill descriptions competing for selection.
- **Transfer:** A card becomes a skill when it grows or is often needed on its own.
- **Eval:** None yet.
- **Revisit if:** requests to write one of these files alone are common, or a card outgrows a screen.

### An entry-point skill for each of the four smaller files

- **Status:** Rejected 2026-12-09.
- **Rule:** Not adopted for now.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** Four more descriptions in every session for about 15 lines of unique guidance each.
- **Transfer:** Reversible: each card can be promoted without changing its content.
- **Eval:** None yet.
- **Revisit if:** see the entry above.

### What each of the four files holds

- **Status:** Adopted 2026-12-09.
- **Rule:** The four cards' "What belongs" lists and shapes.
- **Source:** No recorded source: written from general practice, not from sources read for this change.
- **Evidence:** The maintainer named the files but not their contents.
- **Transfer:** These are first drafts for him to correct.
- **Eval:** None yet.
- **Revisit if:** the maintainer defines any of the four differently.

### Write a doc only when the level has something true to put in it

- **Status:** Adopted 2026-12-09.
- **Rule:** Step 2: "An empty file with headings is worse than no file".
- **Source:** The agents-file-writer skill before the split ("Do not generate a generic template and call it done").
- **Evidence:** The old skill rejected generic templates for agent files; the same failure applies to a scaffold of eight files per level.
- **Transfer:** Applies to every level.
- **Eval:** None yet.
- **Revisit if:** maintainers want the full set present everywhere for uniformity.
