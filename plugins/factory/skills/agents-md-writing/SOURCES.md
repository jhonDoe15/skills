# Sources

This file records provenance for maintainers. It is not part of the skill's execution path.

## Theo Browne video

[My AGENTS.md & SKILLS.md Breakdown (Don't copy
them)](https://www.youtube.com/watch?v=e1snsuY4lTI) informed the failure-audit loop, personal tone,
README-versus-agent-file distinction, trigger-oriented skill descriptions, intent-based skill
splitting, communication focus, and representative behavioral testing.

The skill follows the video's central warning: use the method, not another person's configuration.

## Local design session

The session added:

- distinct private, repository, service, component, environment, and reference scopes
- Keep/Move/Delete migration maps with a destination or reason for every removal
- subject-scoped progressive disclosure and explicit pointer triggers
- the distinction between Markdown pointers and automatic loading
- preservation checks for ownership, compatibility, workflow, safety, and environment facts
- constraint-based environment naming rather than editor or product naming
- pressure tests for private files, project files, and extracted workflows

## Factory plugin copy

Copied into the factory plugin on 2026-12-09 at the maintainer's request (see the source register). Upstream: `skills/agents-file-writer` in this repository at `00b68de`. The canonical copy stays the source for the 25-Skill suite; this copy is the factory plugin's.

### Factory source register

#### Maintainer's request

Voice conversation on 2026-12-09. The maintainer wants "a sort of a Claude plugin that I can share the company", built from "mostly ... model invoked skills", so that "when we turn it into a factory, it ... just figures out again like what next stage in the workflow to go to", using descriptions "in the use when sort of format". He asked to copy the chosen skills into a factory plugin folder, "adjusting to the new language that Claude suggests for model family number 5 or for Opus 5.5 and Fable 5.2", and to copy the skills chosen from pstack and Matt Pocock.

#### Factory plan

The plan doc agreed in that conversation, https://claude.ai/code/artifact/843108c7-5cda-4048-b205-fd3beff57c05, read 2026-12-09: which skills ship, their proposed descriptions, invocation settings, and the four places a person approves or decides.

#### Skill authoring best practices

https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices, read 2026-12-09. Shows: "Always write in third person. The description is injected into the system prompt"; a description should "Include both what the Skill does and specific triggers/contexts for when to use it"; at most 1,024 characters and no XML tags; "Keep the SKILL.md body under 500 lines". Stops applying: it gives no model-specific guidance for Opus 5.5 or Fable 5.2.

#### Prompting best practices

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-09. Shows: explain the reason behind a rule because "Claude can generalize from the explanation"; "Tell Claude what to do instead of what not to do"; for Opus 4.6, soften "CRITICAL: You MUST use this tool when..." to "Use this tool when..." and remove "If in doubt, use [tool]" lines, which cause overtriggering. Stops applying: the emphasis advice is stated for Opus 4.5 and 4.6, not for the 5 family.

#### Prompting Claude Fable 5.2

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2, read 2026-12-09. Shows: name the actions that need approval and keep the list narrow; "The model treats 'never' as absolute. Write 'ask for approval before deleting files' instead of 'never delete files'"; delete stale cautions and rewrite absolute rules with scope and reason; remove standing delegation lines in skills if the model over-delegates; remove instructions that ask the model to write out its reasoning.

#### Prompting Claude Opus 5.5

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5, read 2026-12-09. Shows: for unattended runs, name the stops you do want, "such as when no work can advance without the user's input", and keep your own confirmation for risky or destructive actions. Stops applying: it has no guidance on emphasis, examples or skill triggering.

### Factory decisions

#### Description names what the skill does, then the state of the work it starts from

- **Status:** Adopted 2026-12-09.
- **Rule:** Frontmatter `description`, third person: what the skill does, then "Use when" naming the artifact or state it starts from, then "Excludes" for near neighbours.
- **Source:** Skill authoring best practices; Maintainer's request; Factory plan.
- **Evidence:** The authoring guide's own example follows this order ("Extract text and tables from PDF files ... Use when working with PDF files") and requires both what and when.
- **Transfer:** The factory chains stages without an orchestrator, so the trigger names the previous stage's output rather than the user's wording.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** the trigger eval shows this skill losing requests to a neighbour, or winning requests that belong to one.

#### Body language reviewed against the Claude 5 guides

- **Status:** Adopted 2026-12-09.
- **Rule:** No change to the body beyond the entries above.
- **Source:** Prompting best practices; Prompting Claude Fable 5.2; Prompting Claude Opus 5.5.
- **Evidence:** The copied SKILL.md files contain no all-caps emphasis (MUST, NEVER, ALWAYS, CRITICAL, IMPORTANT), no "think carefully" or "step by step" lines, no instruction to write reasoning into the response, and no "if in doubt, use X" defaults. Their prohibitions are scoped contract rules that state what they protect (for example "Never present it as reviewed" for an unreviewed ticket).
- **Transfer:** The patterns the guides ask to remove are absent, so rewriting scoped rules would change behaviour without evidence.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** an outcome eval on Opus 5.5 or Fable 5.2 shows over-caution or missed steps in this skill.

## Doc entry-point split

#### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

#### The agents-file-writer skill before the split

`plugins/factory/skills/agents-file-writer/SKILL.md` at commit `913ba6e`: 330 lines. Read in full on 2026-12-09. Roughly two thirds is independent of the file type (the Discover-to-Present flow, preflight, collision handling, the keep/move/delete ledger, pointer rules, verification); the rest is specific to agent instruction files (scope selection, harness load chains, harness migration, tone and authorization).

#### Renamed from agents-file-writer and reduced to what is specific to AGENTS.md

- **Status:** Adopted 2026-12-09.
- **Rule:** The whole SKILL.md: scope selection, load chains, what goes in at each level, harness migration, the guidance graph. It loads `project-doc-writing` for the shared flow.
- **Source:** Maintainer's request for doc entry points; The agents-file-writer skill before the split.
- **Evidence:** 330 lines became 141 here plus the shared routine. The four reference files moved with it unchanged apart from two cross-references.
- **Transfer:** Other files no longer pay for AGENTS-specific text.
- **Eval:** None yet.
- **Revisit if:** the two-file load costs more than it saves for AGENTS.md runs.

#### Vocabulary, level description and test conventions move to their own files

- **Status:** Adopted 2026-12-09.
- **Rule:** What goes in at each level: local vocabulary goes in `GLOSSARY.md`, what the level is in `CONTEXT.md`, test conventions in `TESTING.md`.
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** The old skill put local vocabulary, purpose and boundaries inside service agent files.
- **Transfer:** Each now has a dedicated file linked from the map.
- **Eval:** None yet.
- **Revisit if:** small levels end up with several near-empty files.

#### Harness pointer replacement states its reason

- **Status:** Adopted 2026-12-09.
- **Rule:** Migrate harness files safely, step 6: replace the old body only after approval, "because the old body is the only copy until the new files are proven complete"; replaces "Never overwrite first and reconstruct later."
- **Source:** Prompting Claude Fable 5.2 (see the factory source register above).
- **Evidence:** The guide: the model treats "never" as absolute; scope the rule and give its reason.
- **Transfer:** Same rule.
- **Eval:** None yet.
- **Revisit if:** never.

### The map's form is taken from project-doc-writing

- **Status:** Rejected 2026-12-15 (adopted 2026-12-10); the map was dropped.
- **Rule:** What the file is: "opens with its title and the level's map, in the fixed form"; Loads and pointers: "a map line in the fixed shape".
- **Source:** The two reviews of the second Nitpicker trial (see the `project-doc-writing` record).
- **Evidence:** The form is defined once, in the shared routine, so this skill only points to it.
- **Transfer:** Wording only.
- **Eval:** `test/factory-doc-map.test.js`.
- **Revisit if:** never.

### AGENTS.md opens with the level's core rules, distilled

- **Status:** Adopted 2026-12-15.
- **Rule:** Core rules, distilled: the handful of values and rules that most change what an agent does, a line each, from evidence, with detail left in the owning doc. No count is fixed (the first version said five to ten lines as a rough feel; the maintainer on 2026-12-15: "I dont think a specific number should be adhered to").
- **Source:** The maintainer's review of the third Nitpicker trial and the studies read on 2026-12-15 (see the `project-doc-writing` record).
- **Evidence:** The maintainer: "maybe we should have the core values or rules of the project there, distil it down pretty generally but concisely with more details in the different files". Gloaguen and others: agents follow what the file says. Gao and Chen: agents read instruction files far more than other docs.
- **Transfer:** A distilled line repeats, in one sentence, something its owning doc says at length. That goes against the same study's advice to include only what the repository does not already say, and against this plugin's state-each-fact-once rule. It is kept as the one deliberate exception, because the owning docs are seldom opened unprompted.
- **Eval:** None yet.
- **Revisit if:** distilled lines drift from their owning docs, or a test shows they add cost without changing behaviour.

### AGENTS.md holds no map of the other docs

- **Status:** Adopted 2026-12-15.
- **Rule:** What the file is; Loads and links.
- **Source:** The `project-doc-writing` record, "No map and no index".
- **Evidence:** See that entry.
- **Transfer:** Links follow the two cases in `project-doc-writing`.
- **Eval:** `test/factory-docs-check.test.js`.
- **Revisit if:** see that entry.

### The core rules say where work is tracked

- **Status:** Adopted 2026-12-15.
- **Rule:** Core rules, distilled: one line names the place work is tracked when the project has one, and names the work tracking doc when tickets have a structure to follow.
- **Source:** The maintainer's review of the fourth Nitpicker trial, chat on 2026-12-15.
- **Evidence:** The maintainer: the file "should probably also say something of the fact we keep issues in github issues rather then otherplaces to be clear and maybe have a file detailing the mechanics of how our tickets are build, what labels and etc.. we have for that". Nitpicker has 175 labels, most of them in seven prefixed families, and parent issues that list their children; none of that is visible from the code.
- **Transfer:** Stated for GitHub Issues; the rule names no tracker.
- **Eval:** None yet.
- **Revisit if:** agents still file or look for work in the wrong place with the line present.

