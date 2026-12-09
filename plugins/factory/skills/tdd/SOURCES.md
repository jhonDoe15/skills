# Sources and decisions

This file records why the factory plugin's `tdd` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Copied into the factory plugin on 2026-12-09 at the maintainer's request (see the source register). Upstream: pstack by Lauren Tan, `pstack/skills/tdd` in https://github.com/cursor/plugins at `1d1b72adc74c5cfef7a5fbcf8efffb6987f925ce`, MIT. Chosen over the community Claude Code fork because it is the version the suite was tested against.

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

### Model invocation turned on

- **Status:** Adopted 2026-12-09.
- **Rule:** Frontmatter: `disable-model-invocation: true` removed.
- **Source:** Maintainer's request; Factory plan.
- **Evidence:** The maintainer wants the model to pick each stage from its description; with model invocation off, only a typed command can start this skill.
- **Transfer:** Steps with consequences keep a named approval instead of a user-only start, as the Fable 5.2 guide recommends.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** model-invoked runs start this skill where the maintainer wanted it held for a person.

### Blueprint-driven mode

- **Status:** Adopted 2026-12-09.
- **Rule:** New section "When a blueprint drives it": follow the blueprint's seam and slice; a slice that cannot reach red goes back to Implement as a test failure; the skip applies to ad-hoc bug fixes only.
- **Source:** Factory plan; the canonical `implement` SKILL.md.
- **Evidence:** Implement requires red, a mutation, then green for every slice.
- **Transfer:** Applies when Implement loads tdd.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** Implement's evidence contract changes.

### Quote the failure content

- **Status:** Adopted 2026-12-09.
- **Rule:** Workflow step 4 and Final Response: quote the failure content, not the assertion line.
- **Source:** pstack-claude fork at `83e5ca3`, `tdd` SKILL.md.
- **Evidence:** The fork added: "an exception, an empty result against a literal, and the predicted mismatch all print red, and only the last one proves the test measures the bug."
- **Transfer:** Fits Implement's evidence-heavy handoff.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** the quote adds noise without catching wrong-reason failures.
