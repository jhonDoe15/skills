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

Throughout: to-humans, agent-writing and writing-foundation for writing, take-it-offline for handoffs, and incident-investigation for production problems.

## Project docs

Every directory level that stands as a unit (the repository root, a service, a package) can carry its own docs. The style in one line: a hierarchy of typed files, core rules at the top of `AGENTS.md`, links only where they are needed, and judgment in place of fixed lengths or counts. Three rules tie the docs together:

- **A hierarchy of files, and no map.** Each file type forms its own tree across levels: an upper file holds what is general to the bigger folder, and a lower file of the same type holds only what is specific to its project. Where a file sits says what it covers. Nothing lists the docs or links them to each other. A link is written only when it is needed: when a rule cannot be followed without a doc, or when a doc must be read and an agent would not open it unprompted. The root `AGENTS.md` carries one sentence naming the file types the repository uses.
- **Core rules in `AGENTS.md`.** `AGENTS.md` is the one doc an agent is sure to read, so it opens with the level's core values and rules, distilled to a line each. The detail stays in the doc that owns it.
- **The decision log.** Each level has up to one `DECISIONS.md`, and none when nothing there needs recording. It records why things there are the way they are, including ideas that were rejected.

| Skill | Writes |
| --- | --- |
| directory-setup | A whole level: decides which docs it needs, calls the skills below, distils the level's core rules into `AGENTS.md`, and starts `DECISIONS.md`. Also writes `TAXONOMY.md`, `CONTRIBUTING.md`, `TESTING.md`, `VERIFICATION.md`, `REVIEW.md` (instructions for code review alone) and a work tracking doc (how tickets are built) from short cards. |
| agents-md-writing | `AGENTS.md` and `CLAUDE.md` pointers: the level's core rules, and the few links an agent needs |
| context-md-writing | `CONTEXT.md`: what the level is and how it fits together |
| glossary-md-writing | `GLOSSARY.md`: the level's terms |
| readme-writing | `README.md`: for people evaluating, installing or using the level |
| project-doc-writing | Nothing on its own. The shared routine the skills above load: evidence, the keep/move/delete ledger, preflight, the hierarchy and link rules, the decision log and verification. Its `scripts/check-docs.js` checks that every doc an `AGENTS.md` names exists and that no file repeats the same type of file above it. |

## Where the skills come from

Twenty skills started as copies of this repository's own `skills/`; one of them, agents-file-writer, is now split into the project-doc skills above. Eighteen are adapted from pstack, cursor-team-kit, the pstack-claude fork and Matt Pocock's skills; [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists them with revisions and licences. Every skill has a `SOURCES.md` that records what changed from its upstream and why.

The copies differ from their upstreams in four ways:

- Descriptions follow Anthropic's skill authoring guide: third person, what the skill does, then "Use when" with the state of the work it starts from, then "Excludes" for its near neighbours.
- Model invocation is on for every skill. Helpers that a parent loads by name are hidden from the skill list (`user-invocable: false`).
- Steps with consequences ask for a named approval instead of needing a typed command, as the Fable 5.2 prompting guide recommends.
- Borrowed skills lose references to tools this plugin does not ship (Cursor paths, pstack's orchestrator, arena, unslop), and their absolute rules state the reason behind them.

## Tests and evals

- **Structure, on every test run.** `test/factory-plugin.test.js` checks every skill in the plugin: its name matches its folder, its description says when to use it, it has a decision record, its links resolve, and every skill it loads exists. `test/factory-docs-check.test.js` covers the docs check script.
- **Outcome, run by hand.** [evals/doc-hierarchy](evals/doc-hierarchy/README.md) runs agents on a fixture and scores the result with scripts.
- **Missing.** The plugin's copies of the skills carry none of the trigger, outcome and role evals that 23 of the originals have under `skills/`, and the 19 skills that are new to the plugin have none anywhere. See "Not done yet".

## Not done yet

- **Trigger evals.** The canonical skills' evals were not copied. The plugin needs one trigger eval across all its skills, with near-miss requests for the pairs most likely to compete: how and incident-investigation, how and why, the three review skills, grill-with-docs and to-spec, the three learning skills, and to-humans and agent-writing.
- **Hidden helpers.** Check that the model does not pick a skill marked `user-invocable: false` for unrelated requests in Claude Code.
- **File definitions.** What `CONTEXT.md`, `TAXONOMY.md`, `CONTRIBUTING.md`, `TESTING.md` and `VERIFICATION.md` hold is a first draft with no recorded source. The root AGENTS.md of this repository still describes `CONTEXT.md` and `docs/adr/` the old way.
- **The hierarchy in practice.** The first three trials on Nitpicker built a map, which grew to 76 lines and was dropped after review. The current result is on that repository's `docs-map-trial` branch. A first experiment, in [evals/doc-hierarchy](evals/doc-hierarchy/README.md), compared one root `AGENTS.md` with one per package on a six-package fixture: both got every rule followed, and with no docs agents followed 32% of the rules only the docs state. Still open: the same comparison on a repository large enough for a flat file to run to hundreds of lines, and whether agents open `GLOSSARY.md` or `CONTEXT.md` when only told such files may exist.
- **Nitpicker.** Implement and Take Ticket do not run Nitpicker or load its language skills yet.
