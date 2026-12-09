# Sources and decisions

This file records why the factory plugin's `implement` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Copied into the factory plugin on 2026-12-09 at the maintainer's request (see the source register). Upstream: `skills/implement` in this repository at `00b68de`. The canonical copy stays the source for the 25-Skill suite; this copy is the factory plugin's.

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

### Use the bundled tdd and follow the blueprint's slices

- **Status:** Adopted 2026-12-09.
- **Rule:** Run TDD: load the plugin's `tdd` by name; the blueprint chose the seams, so tdd's skip for impractical tests does not apply; a slice that cannot reach red is a `test` failure.
- **Source:** Factory plan; pstack `tdd` at the pinned revision.
- **Evidence:** pstack's tdd skips itself "when the test path is unclear, expensive, integration-heavy", which would contradict Implement's promise of red and green evidence per slice.
- **Transfer:** Applies wherever a blueprint drives the loop.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** Implement runs against a different TDD skill.

### Body language reviewed against the Claude 5 guides

- **Status:** Adopted 2026-12-09.
- **Rule:** No change to the body beyond the entries above.
- **Source:** Prompting best practices; Prompting Claude Fable 5.2; Prompting Claude Opus 5.5.
- **Evidence:** The copied SKILL.md files contain no all-caps emphasis (MUST, NEVER, ALWAYS, CRITICAL, IMPORTANT), no "think carefully" or "step by step" lines, no instruction to write reasoning into the response, and no "if in doubt, use X" defaults. Their prohibitions are scoped contract rules that state what they protect (for example "Never present it as reviewed" for an unreviewed ticket).
- **Transfer:** The patterns the guides ask to remove are absent, so rewriting scoped rules would change behaviour without evidence.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** an outcome eval on Opus 5.5 or Fable 5.2 shows over-caution or missed steps in this skill.
