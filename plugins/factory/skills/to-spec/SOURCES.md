# Sources and decisions

This file records why the factory plugin's `to-spec` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Copied into the factory plugin on 2026-12-09 at the maintainer's request (see the source register). Upstream: `skills/engineering/to-spec` in https://github.com/mattpocock/skills at `1fffdf0c54d934d4cde43044cdf7477ec5284dfd`, MIT, copyright Matt Pocock.

## Source register

### Maintainer's request

Voice conversation on 2026-12-09. The maintainer wants "a sort of a Claude plugin that I can share the company", built from "mostly ... model invoked skills", so that "when we turn it into a factory, it ... just figures out again like what next stage in the workflow to go to", using descriptions "in the use when sort of format". He asked to copy the chosen skills into a factory plugin folder, "adjusting to the new language that Claude suggests for model family number 5 or for Opus 5.5 and Fable 5.2", and to copy the skills chosen from pstack and Matt Pocock.

### Factory plan

The plan doc agreed in that conversation, https://claude.ai/code/artifact/843108c7-5cda-4048-b205-fd3beff57c05, read 2026-12-09: which skills ship, their proposed descriptions, invocation settings, and the four places a person approves or decides.

### Skill authoring best practices

https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices, read 2026-12-09. Shows: "Always write in third person. The description is injected into the system prompt"; a description should "Include both what the Skill does and specific triggers/contexts for when to use it"; at most 1,024 characters and no XML tags; "Keep the SKILL.md body under 500 lines". Stops applying: it gives no model-specific guidance for Opus 5.5 or Fable 5.2.

### Prompting best practices

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, read 2026-12-09. Shows: explain the reason behind a rule because "Claude can generalize from the explanation"; "Tell Claude what to do instead of what not to do"; for Opus 4.6, soften "CRITICAL: You MUST use this tool when..." to "Use this tool when..." and remove "If in doubt, use [tool]" lines, which cause overtriggering. Stops applying: the emphasis advice is stated for Opus 4.5 and 4.6, not for the 5 family.

### Prompting Claude Fable 5.2

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2, read 2026-12-09. Shows: name the actions that need approval and keep the list narrow; "The model treats 'never' as absolute. Write 'ask for approval before deleting files' instead of 'never delete files'"; delete stale cautions and rewrite absolute rules with scope and reason; remove standing delegation lines in skills if the model over-delegates; remove instructions that ask the model to write out its reasoning.

### Prompting Claude Opus 5.5

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5, read 2026-12-09. Shows: for unattended runs, name the stops you do want, "such as when no work can advance without the user's input", and keep your own confirmation for risky or destructive actions. Stops applying: it has no guidance on emphasis, examples or skill triggering.

## Decisions

### Description names what the skill does, then the state of the work it starts from

- **Status:** Adopted 2026-12-09.
- **Rule:** Frontmatter `description`, third person: what the skill does, then "Use when" naming the artifact or state it starts from, then "Excludes" for near neighbours.
- **Source:** Skill authoring best practices; Maintainer's request; Factory plan.
- **Evidence:** The authoring guide's own example follows this order ("Extract text and tables from PDF files ... Use when working with PDF files") and requires both what and when.
- **Transfer:** The factory chains stages without an orchestrator, so the trigger names the previous stage's output rather than the user's wording.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** the trigger eval shows this skill losing requests to a neighbour, or winning requests that belong to one.

### Record seams instead of asking

- **Status:** Adopted 2026-12-09.
- **Rule:** Process step 2: record each chosen seam as a testing decision; doubts go under Open Questions instead of stopping to ask.
- **Source:** Maintainer's request; Prompting Claude Opus 5.5.
- **Evidence:** Upstream: "Check with the user that these seams match their expectations." The Opus 5.5 guide: name the stops you want, such as when no work can advance without the user's input.
- **Transfer:** Carve turns open questions into its needs-decision result, so a doubt still reaches a person.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** specs reach Carve with seams the maintainer would have rejected.

### Sections Carve requires

- **Status:** Adopted 2026-12-09.
- **Rule:** Spec template: Migration Constraints, Risk Decisions and Open Questions added.
- **Source:** The canonical `carve` SKILL.md.
- **Evidence:** Carve requires a source that identifies "behavior, boundaries, exclusions, migration constraints, risk decisions, and any remaining uncertainty"; upstream's template had no section for the last three.
- **Transfer:** Applies while Carve is the next stage.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** Carve's accepted context changes.

### Tracker docs instead of the setup command

- **Status:** Adopted 2026-12-09.
- **Rule:** Opening: read the tracker and label docs; without them, write the spec to a file.
- **Source:** This repository's `docs/agents/` folder.
- **Evidence:** Upstream tells the user to run `/setup-matt-pocock-skills`, which this plugin does not ship.
- **Transfer:** Repos set up with Matt's conventions already have these docs.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** the docs move.

## Doc entry-point split

#### Maintainer's request for doc entry points

Voice and chat conversation on 2026-12-09. The maintainer asked to "expand the wrapper ... or headers of the skills plugin, meaning adding more concrete and explicit entry points". Two parts:

- A rule "about the decision log and keeping sort of a linked map": "every level in the file system get linked from the levels above it and is linking levels below it, and stuff that is complementary and doesn't relate to levels below it just sits inside of it", with "the map maybe at the start, depending on what you think is better".
- Splitting agents-file-writer: "each one of them would have its own sort of entry point skill with its own sort of additional information. So we wouldn't have to load the entire ... skill and figure out what files to load", with "most of the shared logic between them" in "a shared skill".

Asked which files, he listed AGENTS.md, CONTEXT.md, GLOSSARY.md, README.md, TAXONOMY.md, CONTRIBUTING.md, TESTING.md and VERIFICATION.md, said the "decision log should maybe be part of a different setup directory or something skill that uses the other files skills", and chose "One DECISIONS.md per level". He then said: "for sure, the agents and the context ... For the other ones, I'm open to suggestions."

#### Respect DECISIONS.md instead of ADRs

- **Status:** Adopted 2026-12-09.
- **Rule:** Process step 1: "respect the decisions recorded in the `DECISIONS.md` of the levels you're touching".
- **Source:** Maintainer's request for doc entry points.
- **Evidence:** Decisions moved from ADR files to per-level logs.
- **Transfer:** Wording only.
- **Eval:** None yet.
- **Revisit if:** ADR files return.
