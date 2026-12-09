# Sources and decisions

This file records why the factory plugin's `babysit` says what it says. It is for maintainers and is not part of the skill's execution path. Change an entry's status instead of deleting it.

## Origin

Copied into the factory plugin on 2026-12-09 at the maintainer's request (see the source register). Upstream: `plugins/pstack/skills/babysit` in https://github.com/michael-denyer/pstack-claude at `83e5ca3def271025f0b7fa4b896dedfbfb2eb7d5`, MIT. The only source of a Claude Code babysit; the original pstack has none.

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

### Drop poteto-mode and its watcher

- **Status:** Adopted 2026-12-09.
- **Rule:** Steps 1 and 3 read PR state over REST in cloud sessions; platform mappings, the poteto-mode playbook and `watch-pr` are gone.
- **Source:** Factory plan; the fork's `babysit` and `poteto-mode/scripts/watch-pr`.
- **Evidence:** watch-pr is a Bun TypeScript program that imports poteto-mode's bootstrap and its dependencies; the 43-line REST reference covers every read babysit makes.
- **Transfer:** Keeps babysit standalone.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** REST polling misses a state change the watcher caught.

### Vendor the watch-pr watcher

- **Status:** Rejected 2026-12-09.
- **Rule:** Not adopted: copying `poteto-mode/scripts/watch-pr` with babysit.
- **Source:** Factory plan (it proposed copying it).
- **Evidence:** Running it needs Bun, `../bootstrap.ts` and npm dependencies from poteto-mode.
- **Transfer:** The weight outweighs the benefit for one PR at a time.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** babysit's REST polling proves unreliable.

### Stop at ready; merging stays with a person

- **Status:** Adopted 2026-12-09.
- **Rule:** Opening paragraph and Rules: "Leave the merge to a person. Babysit ends at ready."
- **Source:** Factory plan; Prompting Claude Opus 5.5.
- **Evidence:** The plan puts a person's approval before merging.
- **Transfer:** Merging is the irreversible step.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** the maintainer wants unattended merges.

### Rules with reasons

- **Status:** Adopted 2026-12-09.
- **Rule:** Rules: each former "Don't"/"Never" rule now states what it protects (for example hooks run the checks the repository relies on).
- **Source:** Prompting Claude Fable 5.2; Prompting best practices.
- **Evidence:** "Be explicit about exceptions. The model treats 'never' as absolute."
- **Transfer:** Same rules, scoped.
- **Eval:** None yet. The cross-plugin trigger eval in the factory plan's next steps will cover it.
- **Revisit if:** never.
