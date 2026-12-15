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

### Step 1 ends with an inventory of every Markdown file

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); they served the map, which was dropped.
- **Rule:** Step 1: list every Markdown file at or below the level and note whether each is a separate doc, an index page, a member page or not a doc.
- **Source:** The two reviews of the second Nitpicker trial (see the `project-doc-writing` record).
- **Evidence:** The second reviewer had to choose whether `SKILL.md` files, the changelog, release notes and 136 per-rule pages count as docs.
- **Transfer:** The inventory is what step 4 maps and what the check script verifies.
- **Eval:** None.
- **Revisit if:** the inventory is too slow on large repositories.

### Step 4 is five ordered sub-steps

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); they served the map, which was dropped.
- **Rule:** Step 4: title and heading, lines, groups and sort, the keeping-current section at the root, the line in the map above.
- **Source:** The maintainer's approval of the review changes; The two reviews of the second Nitpicker trial.
- **Evidence:** The maintainer asked for generation "guides by steps"; the old step said "grouped under short labels when the list is long enough", which two runs read differently.
- **Transfer:** Each sub-step produces something the check script can verify.
- **Eval:** `test/factory-doc-map.test.js`.
- **Revisit if:** the steps are followed and maps still differ.

### Step 6 runs the check script

- **Status:** Adopted 2026-12-10.
- **Rule:** Step 6: the script passes, and each unreached file is given a line, listed as not mapped, or reported as a family with no index.
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** The old check, "every doc this run wrote can be reached", was not something an agent could execute.
- **Transfer:** Applies to any repository with Node available.
- **Eval:** `test/factory-doc-map.test.js`.
- **Revisit if:** the script is unavailable where the skill runs.

### Step 4 distils the core rules and adds only needed links

- **Status:** Adopted 2026-12-15.
- **Rule:** Step 4: core rules, needed links, and at the root the sentence naming the file types. No list of the level's docs.
- **Source:** The maintainer's review of the third Nitpicker trial (see the `project-doc-writing` record).
- **Evidence:** The maintainer chose a hierarchy of files with links only where needed, and asked for the project's core rules in `AGENTS.md`.
- **Transfer:** Step 6 still runs a script, now the smaller docs check.
- **Eval:** `test/factory-docs-check.test.js`.
- **Revisit if:** setups leave agents without docs they need.

### REVIEW.md is a file this skill can write

- **Status:** Adopted 2026-12-15.
- **Rule:** Step 2 table and `cards/review.md`: review-only instructions, at the root and optionally in a subdirectory.
- **Source:** Claude Code's "Customize Code Review" page, https://code.claude.com/docs/en/code-review-customize.md, read 2026-12-15; the maintainer, chat on 2026-12-15.
- **Evidence:** The maintainer: "anthropic promoting a review.md file so thats gonna be popu;ar and we should assume its an option to keep". The page: `REVIEW.md` is "instructions for reviews alone"; a subdirectory file adds checks "on top of the root file" when the default branch is protected; files in or below folders named for tests, examples, generated or third-party code are skipped; "leave general project context in `CLAUDE.md`". The product's changelog entry for it is dated 2026-11-30.
- **Transfer:** The page describes Claude Code's review only. Other review tools may not read the file. The limits in the card are the product's and will change, so the card tells the writer to check the page.
- **Eval:** None yet.
- **Revisit if:** the product changes where the file is read from, or another harness reads a different file.

### A card for the work tracking doc

- **Status:** Adopted 2026-12-15.
- **Rule:** Step 2 table and `cards/work-tracking.md`: one doc per repository that describes ticket kinds, label families and what a ticket must contain, written from the tracker itself.
- **Source:** The maintainer's review of the fourth Nitpicker trial, chat on 2026-12-15; Nitpicker's labels and issues, read through the GitHub API on 2026-12-15.
- **Evidence:** See "The core rules say where work is tracked" in the `agents-md-writing` record. The card says to describe families and not every label because Nitpicker's 175 labels include 114 `batch:` labels that change as batches open and close.
- **Transfer:** It is not a file type in the hierarchy: ticket mechanics belong to the whole repository, so there is one doc, reached by a needed link.
- **Eval:** None yet.
- **Revisit if:** a monorepo's projects track work differently from each other.

