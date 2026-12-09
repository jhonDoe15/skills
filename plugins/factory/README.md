# factory

A Claude Code plugin that takes work from an idea to a merged, verified change. Each skill is picked by the model from its description, and each description names the state of the work the skill starts from, so one stage's output is what triggers the next. A person decides at four points: open design questions, publishing tickets, starting a run, and merging.

## Install

```text
/plugin marketplace add jhonDoe15/skills
/plugin install factory@jhonDoe15
```

The plugin is separate from the 25-Skill `skills` package in this repository. Install one or the other in a project, not both: they share skill names, so the model would see two skills with the same name.

## How the stages connect

| Stage | Starts from | Skills | Produces | A person |
| --- | --- | --- | --- | --- |
| Idea to spec | A feature being discussed | grill-with-docs (with grilling and domain-modeling), to-spec | A spec in the tracker, with open questions listed | Answers one batch of open decisions |
| Spec to tickets | A spec with no ticket plan | carve (with slice-plan and ticket-scope) | A published ready ticket plan, or a needs-decision plan | Approves publishing |
| Running tickets | A published ready plan | dispatch-work, take-ticket, implementation-planning, implement with tdd, code-review (with review-worker and review-coordinator); how, why, engineering-guidance and architecture-review when needed | Reviewed tickets | Approves starting the run |
| Shipping | A reviewed branch | make-pr-easy-to-review, babysit (with fix-ci, fix-merge-conflicts and get-pr-comments), blast-radius | A pull request ready to merge | Merges |
| Checking it works | A merged change | create-verification-skill, maintain-verification-skill | A verification skill that drives the app as a user does | |
| Learning | A finished run, or a mistake seen twice | correct, reflect, maintaining-agent-guidance | New checks, skill edits and guidance updates | Approves skill edits |

Throughout: to-humans, agent-writing and writing-foundation for writing, take-it-offline for handoffs, readme-writing and agents-file-writer for project docs, and incident-investigation for production problems.

## Where the skills come from

Twenty skills are copies of this repository's own `skills/`. Eighteen are adapted from pstack, cursor-team-kit, the pstack-claude fork and Matt Pocock's skills; [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists them with revisions and licences. Every skill has a `SOURCES.md` that records what changed from its upstream and why.

The copies differ from their upstreams in four ways:

- Descriptions follow Anthropic's skill authoring guide: third person, what the skill does, then "Use when" with the state of the work it starts from, then "Excludes" for its near neighbours.
- Model invocation is on for every skill. Helpers that a parent loads by name are hidden from the skill list (`user-invocable: false`).
- Steps with consequences ask for a named approval instead of needing a typed command, as the Fable 5.2 prompting guide recommends.
- Borrowed skills lose references to tools this plugin does not ship (Cursor paths, pstack's orchestrator, arena, unslop), and their absolute rules state the reason behind them.

## Not done yet

- **Trigger evals.** The canonical skills' evals were not copied. The plugin needs one trigger eval across all its skills, with near-miss requests for the pairs most likely to compete: how and incident-investigation, how and why, the three review skills, grill-with-docs and to-spec, the three learning skills, and to-humans and agent-writing.
- **Hidden helpers.** Check that the model does not pick a skill marked `user-invocable: false` for unrelated requests in Claude Code.
- **Glossary file name.** domain-modeling writes `GLOSSARY.md`; this repository's AGENTS.md points agents at `CONTEXT.md`.
- **Nitpicker.** Implement and Take Ticket do not run Nitpicker or load its language skills yet.
