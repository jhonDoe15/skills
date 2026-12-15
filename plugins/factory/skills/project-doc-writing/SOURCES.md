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

### The Nitpicker trial

`directory-setup` run by hand on https://github.com/jhonDoe15/nitpicker at `b1e1e53d0a`, 2026-12-09 and 2026-12-10; results on its `docs-map-trial` branch. First run, under the lowest-level rule: 19 new files, 17 of them `AGENTS.md`, 16 map-only. Stops applying: one repository, with docs organised by topic in `docs/`; no fresh agent followed the maps.

### The maintainer's review of the Nitpicker trial

Chat on 2026-12-10, after the first trial: "if we have even at root something that is up to a certain length, and the alternatively you would split it mostly to other markdown files that are deeper down the chain, but it's relevant to the directory of the root ... based on the length and the scope of the relative root, we would put it directly there instead of putting it at the lowest possible location."

### Claude Code memory docs

https://code.claude.com/docs/en/memory, read 2026-12-09. Shows: Claude Code reads `AGENTS.md` when no `CLAUDE.md` is present, loads a subdirectory's `AGENTS.md` when it reads a file there, and advises "target under 200 lines per CLAUDE.md file".

### The two reviews of the second Nitpicker trial

Two reviewer agents with fresh context, run on 2026-12-10 against the `docs-map-trial` branch of https://github.com/jhonDoe15/nitpicker at `1fd69e452a` and the skill text at `5721fa6`. The first used the generated map on four tasks and tried to update it. The second followed `directory-setup` blind on the same repository and compared its result with the trial. Shows: both runs chose the same three files, but only one of six group labels matched, and line membership, order, path count per line and trigger wording all differed; 12 of the trial's 34 map lines broke any one shape (two paths, a placeholder path that did not exist, a directory, second sentences, `before` against `when`); one line pointed to the wrong doc; the largest targets had no section hint (`docs/internals.md` is 953 lines but 818 KB); about 35 of 233 Markdown files were linked while the decision log said every doc was; nothing told a later agent where a new line goes. Stops applying: one repository, simulated use by the reviewers, no monorepo.

### The maintainer's approval of the review changes

Chat on 2026-12-10. Asked whether to apply the eight changes the reviews led to, including the label set "Before any change", "How it works", "Using it", "Releasing" and "Parts below", the maintainer answered: "Apply them". Earlier the same day he asked for the tree to be "clearer to reuse and consistent to generate easily guides by steps".

### The third Nitpicker trial

`directory-setup` run by hand under the fixed form on 2026-12-10; result on the same `docs-map-trial` branch. Shows: a root map of 76 lines and an `engine/AGENTS.md` map of 15 lines; the check script passes with 230 of 234 Markdown files reached and the other four listed as not mapped; all per-rule pages are reached through their index pages. It also showed that the manifest test for a level matched 16 manifests inside fixtures and samples, and that `docs/internals.md` has two headings twice. Stops applying: one repository; no fresh agent has used this map.

### The maintainer's review of the third Nitpicker trial

Chat on 2026-12-15, after he read the draft pull request jhonDoe15/nitpicker#3593. On the 76-line map: "it mostly seems like a very verbose map ... You shouldn't list every single layout ... when linking from the agents MD to the README or any other page". Then: "I think we took the map idea too literally and should tone it down to the things that are more appropriate." Then, choosing the direction: "It may be even better that we don't create the links and maps, and only when it's needed sort of we create the links, and otherwise we have a hierarchy of the different files, and that's it." On `AGENTS.md`: "maybe we should have the core values or rules of the project there, distil it down pretty generally but concisely with more details in the different files".

### Studies of agent instruction files, read 2026-12-15

Each was read through a fetch tool that summarises the page, so the figures are from its summaries. None tests this design as a whole, and none uses a monorepo.

- **Gloaguen and others, "Evaluating AGENTS.md"** (https://arxiv.org/abs/2602.11988; a poster at an ICLR 2026 workshop). 438 tasks, four agents. Shows: agents follow instructions in the file (a named tool was used about 1.6 times per task against under 0.01 when not named); context files "are not effective at providing a repository overview", measured as steps before the agent first touches a file the real fix changed; cost rose about 20% with no significant gain in success; human-written files "should only contain specific additional instructions beyond what is already available in the codebase". An overview here is a section inside the context file that describes the codebase, in four of twelve developer files by listing directories. Stops applying: it tests content inside the always-loaded file, not separate docs read on demand.
- **Gao and Chen, "From Agent Behaviour to Agent-Friendly Documentation"** (https://arxiv.org/pdf/2608.20195; preprint). 557 real agent sessions. Shows: instruction files took 35.4% of documentation interactions, README 6.5%, architecture docs 4.0%, contributing guides one event; following a reference from one document to another was "entirely unattested". Stops applying: reads directed by an instruction file were not measured separately, and glossaries were not a category.
- **McMillan, "Instruction Adherence in Coding Agent Configuration Files"** (https://arxiv.org/pdf/2605.10039; preprint). 1,650 Claude Code sessions. Shows: no significant effect on compliance from file size (25 to 500 lines), instruction position, or adding nested per-directory files (67.7% to 61.7%, not significant; a drop of about six points could not be ruled out). Stops applying: one trivial instruction, two TypeScript repositories.
- **Galster and others, "Configuring Agentic AI Coding Tools"** (https://arxiv.org/html/2602.14690v4; ACM AIware '26). 2,853 repositories. Shows: "layering multiple context files in a single repository creates a risk of redundant or conflicting instructions"; hierarchical structuring is suggested and not tested.
- **Vercel, "AGENTS.md outperforms skills in our agent evals"** (https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals; company blog). Shows: an index of framework docs inside `AGENTS.md` passed 100% of their evals against 53% with no docs. The index was one line per directory listing its file names, with no descriptions, pointing at a `.next-docs/` folder of documentation for framework features newer than the model's training. Stops applying: the docs held knowledge the model lacked; the number of evals and the model are not stated.

## Decisions

### No map and no index: the hierarchy of files is the structure

- **Status:** Adopted 2026-12-15.
- **Rule:** Place information by level, second paragraph; Link only when needed, first paragraph.
- **Source:** The maintainer's review of the third Nitpicker trial; Studies of agent instruction files.
- **Evidence:** The maintainer found the 76-line map "a very verbose map" and chose "a hierarchy of the different files, and that's it". Gao and Chen: link-following between documents was unattested in 557 sessions. Gloaguen and others: overviews in the context file did not get agents to the relevant files sooner.
- **Transfer:** Against it: Vercel's docs index did very well, for documentation the model could not have known. A repository's own internals are similar in that respect, so this is the result to watch.
- **Eval:** `test/factory-docs-check.test.js` covers only what the script checks; nothing measures whether agents find docs without a map.
- **Revisit if:** a test on a real repository shows agents missing docs that a map would have surfaced.

### A shorter map: one line per doc, or a short list of the main docs

- **Status:** Rejected 2026-12-15.
- **Rule:** Not adopted. Both were drafted for Nitpicker, at about 41 and 12 lines.
- **Source:** The maintainer's review of the third Nitpicker trial.
- **Evidence:** Shown both, with a third draft of rules with inline references, he first leaned to the rules draft and the one-line-per-doc draft, then chose the hierarchy with no map over all three.
- **Transfer:** The rules draft survives as the core rules in `agents-md-writing`.
- **Eval:** None.
- **Revisit if:** the hierarchy alone leaves agents without docs they need.

### A link is written in two cases only

- **Status:** Adopted 2026-12-15.
- **Rule:** Link only when needed: a rule depends on a doc, or a doc must be read and would not be opened unprompted. Never to record that a file exists; never a doc's sections.
- **Source:** The maintainer's review of the third Nitpicker trial; Studies of agent instruction files.
- **Evidence:** The maintainer: "only when it's needed ... we create the links". Gao and Chen: contributing guides were opened once in 557 sessions while instruction files took 35.4% of documentation interactions, so a doc that must be read has to be named where agents read.
- **Transfer:** The two cases are this change's reading of "needed"; the maintainer accepted them in chat.
- **Eval:** `test/factory-docs-check.test.js`, "a path that an AGENTS.md names has to exist where it points".
- **Revisit if:** a third kind of link keeps turning up that neither case covers.

### The root AGENTS.md names the file types in one sentence

- **Status:** Adopted 2026-12-15.
- **Rule:** Link only when needed, "Name the file types once": one sentence listing the types the repository uses, with an instruction to read the ones in the working folder and the folders above it.
- **Source:** Studies of agent instruction files; The maintainer's review of the third Nitpicker trial.
- **Evidence:** Gao and Chen: agents read instruction files far more than any other doc, and READMEs and architecture docs took 6.5% and 4.0% of interactions, so a `GLOSSARY.md` nobody mentions may go unread. The maintainer on the sentence: "ok, understood".
- **Transfer:** No study tests whether agents act on such a sentence.
- **Eval:** `test/factory-docs-check.test.js`, "a file type named in the docs sentence has to exist somewhere below".
- **Revisit if:** agents told this still do not open the typed files.

### The check script covers named paths, pointer-only files and repeated lines

- **Status:** Adopted 2026-12-15.
- **Rule:** Verify the result: `scripts/check-docs.js`.
- **Source:** The maintainer's review of the third Nitpicker trial; Studies of agent instruction files.
- **Evidence:** With the map gone, its shape, labels, order and reachability have nothing to check. What is left to check mechanically: that a doc an `AGENTS.md` names exists, that a lower `AGENTS.md` is not a bare pointer, and the risk Galster and others name, repeated or conflicting content between layered files, as identical lines of 40 characters or more between a file and the same type of file above it.
- **Transfer:** Repeated meaning in different words is not caught, and neither is whether a link is one of the two needed kinds.
- **Eval:** `test/factory-docs-check.test.js`, 7 tests.
- **Revisit if:** the repeated-line check flags lines that are right to share.

### Every map line has one fixed shape

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "The line": ``- Read `<path>` when <trigger>.`` with an optional ``, section "<heading>",``; one existing file; the path is the only thing in backticks; always `when`; one sentence.
- **Source:** The two reviews of the second Nitpicker trial; The maintainer's approval of the review changes.
- **Evidence:** 12 of 34 lines in the reviewed map broke the pattern, and the blind run differed from it in path count per line, summaries and `before` against `when`.
- **Transfer:** A fixed shape is what lets a second run, a later agent and a script agree.
- **Eval:** `test/factory-doc-map.test.js`, "lines that break the fixed shape are reported".
- **Revisit if:** triggers regularly need a second sentence to be usable.

### A map line can point at one section of a long file

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "The line": the section shape, with the heading's text written without its backticks; several lines per file, one per section.
- **Source:** The two reviews of the second Nitpicker trial; The third Nitpicker trial.
- **Evidence:** The first reviewer: `docs/internals.md` is 818 KB, `docs/usage.md` 658 KB and `engine/README.md` 247 KB, and "search it" was the only hint. In the third trial those three files got 17, 21 and 14 section lines.
- **Transfer:** Which sections get a line is still a judgment; the skill only fixes the shape.
- **Eval:** Same test, the missing-heading case; "group membership and order are checked where they are mechanical" for section order.
- **Revisit if:** two runs pick visibly different sections for the same file.

### One line for every top-level section of any file past a size

- **Status:** Rejected 2026-12-10.
- **Rule:** Not adopted.
- **Source:** The third Nitpicker trial.
- **Evidence:** It would have added 32 lines for `docs/go-preset.md` and `spec/checks.md`, a single-topic design doc and a generated catalogue, where one trigger covers the whole file.
- **Transfer:** Left as judgment: use sections when the trigger needs only part of the file.
- **Eval:** None.
- **Revisit if:** section choice turns out to be the main source of difference between runs.

### Five fixed group labels, in a fixed order, assigned by first match

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "The groups": `Before any change:`, `How it works:`, `Using it:`, `Releasing:`, `Parts below:`; always used; first-match order Parts below, Before any change, Releasing, Using it, otherwise How it works.
- **Source:** The two reviews of the second Nitpicker trial; The maintainer's approval of the review changes.
- **Evidence:** One of six labels matched between the trial and the blind run. The label set is the second reviewer's, approved by the maintainer. What `How it works:`, `Using it:` and `Releasing:` hold, and the first-match order, were written for this change and have no recorded source beyond it.
- **Transfer:** Only `Parts below:` is mechanical (a path in a subdirectory other than `docs/`); the others rest on who the doc is for.
- **Eval:** "labels come from the fixed list, in order, and none is empty" and "group membership and order are checked where they are mechanical".
- **Revisit if:** docs regularly fit none of the groups, or two runs assign the same doc to different groups.

### Lines are sorted by path within a group

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "The groups": plain character order; lines for one file follow the order of its sections.
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** Order within groups differed between the two runs, and the first reviewer could not tell where a new line would go.
- **Transfer:** Any fixed order would do; path order needs no judgment and a script can check it.
- **Eval:** "group membership and order are checked where they are mechanical".
- **Revisit if:** path order hides the lines agents need most.

### The file starts with its title, then `## Map`

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "Where it sits".
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** The reviewed map had an introductory sentence before its first line, and "at the top" was undefined.
- **Transfer:** A fixed heading is what a script and a later agent look for.
- **Eval:** "the map heading and the keeping-current section are required at the root".
- **Revisit if:** a harness needs something else first in the file.

### A family of pages gets one line, for its index page

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "What gets a line": member pages get no lines; a doc is reached when a map line names it or a reached doc links to it; a family with no index is reported, not given an index during setup.
- **Source:** The two reviews of the second Nitpicker trial; The third Nitpicker trial.
- **Evidence:** The reviewed map mentioned the Java preset's 67 rule pages but not Kotlin's 31, Python's 20 or TypeScript's 17. In the third trial 76 root lines reach 230 of 234 files, with every rule page reached through its index.
- **Transfer:** Applies where index pages exist; where they do not, the gap is reported.
- **Eval:** "a map in the fixed form passes, and index pages reach their member pages" and "a doc that no map line or linked doc reaches is reported".
- **Revisit if:** a repository has large families with no index pages.

### A level is the root, or a directory with a manifest or its own AGENTS.md

- **Status:** Adopted 2026-12-10.
- **Rule:** Place information by level, first paragraph: `docs/` is never a level; manifests inside fixtures, samples or vendored code do not count.
- **Source:** The two reviews of the second Nitpicker trial; The third Nitpicker trial.
- **Evidence:** The second reviewer: "stands as a unit" is not observable. The third trial: the manifest test alone matched 16 fixture and sample manifests in Nitpicker, which is why they are excluded.
- **Transfer:** The script does not check this; it decides only where lower files of a type may live.
- **Eval:** None.
- **Revisit if:** a real project has no manifest and no `AGENTS.md`.

### Existing docs are mapped on a first setup, not split or copied

- **Status:** Adopted 2026-12-10. Since 2026-12-15 they are left as they are, with no map lines.
- **Rule:** Place information by level, rule 5; Keep the decision log, "Do not copy a decision that another doc already records".
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** The second reviewer had to guess whether to split `CONTRIBUTING.md` into `CONTEXT.md` and `TESTING.md`. The reviewed decision log had copied two evaluations that existing docs already record.
- **Transfer:** Restructuring someone's doc is a separate change that its maintainer asks for.
- **Eval:** None.
- **Revisit if:** maintainers expect a setup to reorganise their docs.

### The root AGENTS.md carries a "Keeping this map current" section

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped, see "No map and no index" below.
- **Rule:** Write the map, "Keeping it current": fixed text directly after the map, with a `Not mapped:` line for files that are not docs. Root only; lower maps do not repeat it.
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** The first reviewer's update test: nothing said where a new line goes, what order lines take, or what to do when a doc is deleted.
- **Transfer:** The rules travel with the tree, so an agent without this skill can still update it. The proposal was to write it into every `AGENTS.md`; it is in the root only, so that it is stated once.
- **Eval:** "the map heading and the keeping-current section are required at the root" and "a \"Not mapped\" line excludes files from the reachability check".
- **Revisit if:** agents working deep in a monorepo update lower maps wrongly.

### A script checks the form

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); replaced by the smaller docs check below.
- **Rule:** Verify the result: `scripts/check-doc-map.js` checks the title and map heading, every line's shape, labels and order, sort order, that each path and section exists, same-type links, and that every Markdown file is reached.
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** Both reviewers asked for a link check; the reviewed map failed the skill's own "every path resolves" check with a placeholder path, and nobody had run anything.
- **Transfer:** It does not check trigger wording, group assignment other than `Parts below:`, or what counts as a level.
- **Eval:** `test/factory-doc-map.test.js`, 10 tests.
- **Revisit if:** the script rejects maps the maintainer considers good.

### Decisions go only in DECISIONS.md, written to last

- **Status:** Adopted 2026-12-10.
- **Rule:** Keep the decision log: the file is created with its first entry; entries read the same a year later; no copies of decisions recorded elsewhere. DECISIONS-FORMAT.md: status line is status and date only; same-date entries latest on top; run notes do not belong.
- **Source:** The two reviews of the second Nitpicker trial.
- **Evidence:** The second reviewer found the skill both allowing one or two decisions in an `AGENTS.md` section and requiring a file at the first entry. The first found four of six entries in the reviewed log were notes about the trial, citing its branch and an approval.
- **Transfer:** Replaces the option of keeping short decisions in `AGENTS.md`.
- **Eval:** None.
- **Revisit if:** single decisions end up in one-entry files that nobody reads.

### One shared routine, loaded by name by each file skill

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole SKILL.md; frontmatter `user-invocable: false`.
- **Source:** Maintainer's request for doc entry points; The agents-file-writer skill before the split.
- **Evidence:** About two thirds of the 330-line skill did not depend on the file type.
- **Transfer:** Every project doc needs the same evidence, ledger, preflight and verification steps.
- **Eval:** None yet.
- **Revisit if:** the file skills start to need different flows.

### The map sits at the top of each level's AGENTS.md

- **Status:** Rejected 2026-12-15 (adopted 2026-12-09); the map was dropped.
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

### Each file type is a tree: general above, specific below, linked

- **Status:** Adopted 2026-12-10. The trees stand; the links between them were rejected on 2026-12-15.
- **Rule:** Place information by level, rules 1 and 5: an upper file holds what is general; a lower file of the same type holds only what is specific to its level; the upper file links to the lower ones.
- **Source:** The maintainer's review of the Nitpicker trial.
- **Evidence:** The maintainer: "we would have different file types of trees with also their own content. And in the bigger monorepo, they would be sort of linked in a way that makes it easier to figure out what's specific to the project and what's more general to the bigger folder."
- **Transfer:** Matters most in a monorepo. Nitpicker is one package, so its trial has a single level.
- **Eval:** None yet; no monorepo trial has run.
- **Revisit if:** a monorepo trial shows the same-type links are not followed.

### When to split is a judgment, not a line count

- **Status:** Adopted 2026-12-10.
- **Rule:** Place information by level, rule 3: no hard length and no minimum; around 30 lines for a section and around 200 for `AGENTS.md` are a rough feel for when to look again.
- **Source:** The maintainer's review of the Nitpicker trial; Claude Code memory docs.
- **Evidence:** The maintainer: "I wouldn't say it's a hard line ... It's a more of a feel that we can sort of gauge together and figure out."
- **Transfer:** The figures stay as orientation only; the 30 has no recorded source.
- **Eval:** None yet.
- **Revisit if:** runs split or keep content in ways the maintainer disagrees with; record each such case here to sharpen the feel.

### Short content stays inline; a separate file is earned by length and scope

- **Status:** Adopted 2026-12-10.
- **Rule:** Place information by level, rule 2: content relevant to a level stays in that level's file while short; docs read on demand are not split for length alone. The first wording had fixed thresholds; see the entry above.
- **Source:** The maintainer's review of the Nitpicker trial; The Nitpicker trial; Claude Code memory docs.
- **Evidence:** The maintainer: "based on the length and the scope of the relative root, we would put it directly there instead of putting it at the lowest possible location". The memory docs: "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence."
- **Transfer:** The 200-line figure is Claude Code's for instruction files. The 30-line figure for one section has no recorded source; it is a first guess.
- **Eval:** None yet.
- **Revisit if:** files near the thresholds read badly, or agents miss inline content that a separate file would have surfaced.

### No file that only points to one other file; maps link straight down

- **Status:** Adopted 2026-12-10. The first half stands; the second half went with the map on 2026-12-15.
- **Rule:** Place information by level, rule 5 and the paragraphs after the examples: a map line can point to a doc several directories down; a lower level gets its own `AGENTS.md` only when it has rules of its own or enough docs to crowd the parent's map.
- **Source:** The Nitpicker trial.
- **Evidence:** The first rule produced 17 `AGENTS.md` files on Nitpicker, 16 of them map-only, to reach 8 READMEs and 6 skill files; two READMEs under `languages/typescript/preset/` needed five. Under this rule the same docs are reached from one root file.
- **Transfer:** Applies to repositories whose docs are few per directory.
- **Eval:** None yet.
- **Revisit if:** a root map grows past what one screen of grouped lines can hold.

### Map lines are grouped under short labels

- **Status:** Rejected 2026-12-10 (adopted earlier the same day; replaced by the five fixed labels above).
- **Rule:** Place information by level: when a map passes about ten lines, group the lines by when they are needed.
- **Source:** The Nitpicker trial.
- **Evidence:** Nitpicker keeps about 20 docs in `docs/`, so its root map has about 30 lines; a flat list of that length was hard to scan.
- **Transfer:** Applies to topic-organised doc folders.
- **Eval:** None yet.
- **Revisit if:** groups hide lines agents need.

### Facts live at the lowest level that covers them

- **Status:** Rejected 2026-12-10 (adopted 2026-12-09).
- **Rule:** Was: a fact lives at the lowest level whose whole subtree it applies to, and every level with docs has its own `AGENTS.md` map.
- **Source:** Maintainer's request for doc entry points; The Nitpicker trial; The maintainer's review of the Nitpicker trial.
- **Evidence:** See the two entries above: 16 map-only files on Nitpicker, and the maintainer's preference to keep short content at the relative root.
- **Transfer:** Replaced by the length-and-scope rule.
- **Eval:** None.
- **Revisit if:** inline content at upper levels grows unmanageable.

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

### The style is stated in one short section

- **Status:** Adopted 2026-12-15.
- **Rule:** The doc style in short: six lines that the rest of the skill serves.
- **Source:** The maintainer, chat on 2026-12-15.
- **Evidence:** After the no-map rework he wrote: "agreed on the direction and style, we should rememebr or to describe such a style". The style had been reached over five rounds and was spread across three sections, so a case the rules did not cover had nothing to be decided by.
- **Transfer:** None.
- **Eval:** None yet.
- **Revisit if:** the short section and the detailed rules drift apart.

### The hierarchy was compared with one flat file, and neither won

- **Status:** Adopted 2026-12-15 (the hierarchy stays; the claim that it improves results is not made).
- **Rule:** Place information by level.
- **Source:** The experiment in `plugins/factory/evals/doc-hierarchy`, run 2026-12-15 at the maintainer's request to "test it on some task objectively", with "multiple tiers ... sonnet throiugh fable with low, and medium".
- **Evidence:** 360 runs of Claude Code 2.1.347 on a six-package fixture: three setups, four tasks, Sonnet 5.5, Opus 5.5 and Fable 5.2 at low and medium effort, five repeats. Rules only the docs state were followed in 32% of cases with no docs, 100% with one root file and 100% with one file per package. Cost and time did not differ. The hierarchy took 0.4 more turns per run. Rules visible in the code were followed 99% of the time with no docs.
- **Transfer:** The flat file was 64 lines. Nothing here says what happens when it is several hundred, which is the case the hierarchy is for. One harness, which loads a nested `AGENTS.md` by itself.
- **Eval:** `node run.js` in that folder.
- **Revisit if:** the same comparison on a large repository shows a difference in either direction.

