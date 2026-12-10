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

Every directory level that stands as a unit (the repository root, a service, a package) can carry its own docs. Two rules tie them together:

- **The linked map.** Each file type forms its own tree across levels: an upper file holds what is general to the bigger folder, and a lower file of the same type holds only what is specific to its project, linked from the upper one. A level's `AGENTS.md` opens with a map in a fixed form, so two runs write the same map and a script can check it:
  - Every line is ``- Read `<path>` when <trigger>.`` It names one existing file and can point at one section of it.
  - Lines sit under five labels in a fixed order (Before any change, How it works, Using it, Releasing, Parts below) and are sorted by path.
  - A family of pages gets one line, for its index page.
  - The root `AGENTS.md` carries a short "Keeping this map current" section, so a later agent can update the map without the plugin.
  - `project-doc-writing/scripts/check-doc-map.js` checks all of it, including that every Markdown file is reached.

  Short content stays inline in the level's own file; when to split is a judgment, not a line count. On a first setup, existing docs are mapped as they are, not split or copied. No file exists just to point at one other file.
- **The decision log.** Each level has up to one `DECISIONS.md`, and none when nothing there needs recording. It records why things there are the way they are, including ideas that were rejected.

| Skill | Writes |
| --- | --- |
| directory-setup | A whole level: decides which docs it needs, calls the skills below, writes the map, links it from the level above, starts `DECISIONS.md`. Also writes `TAXONOMY.md`, `CONTRIBUTING.md`, `TESTING.md` and `VERIFICATION.md` from short cards. |
| agents-md-writing | `AGENTS.md` and `CLAUDE.md` pointers: rules for agents, and the map |
| context-md-writing | `CONTEXT.md`: what the level is and how it fits together |
| glossary-md-writing | `GLOSSARY.md`: the level's terms |
| readme-writing | `README.md`: for people evaluating, installing or using the level |
| project-doc-writing | Nothing on its own. The shared routine the skills above load: evidence, the keep/move/delete ledger, preflight, the two rules and verification. |

## Where the skills come from

Twenty skills started as copies of this repository's own `skills/`; one of them, agents-file-writer, is now split into the project-doc skills above. Eighteen are adapted from pstack, cursor-team-kit, the pstack-claude fork and Matt Pocock's skills; [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists them with revisions and licences. Every skill has a `SOURCES.md` that records what changed from its upstream and why.

The copies differ from their upstreams in four ways:

- Descriptions follow Anthropic's skill authoring guide: third person, what the skill does, then "Use when" with the state of the work it starts from, then "Excludes" for its near neighbours.
- Model invocation is on for every skill. Helpers that a parent loads by name are hidden from the skill list (`user-invocable: false`).
- Steps with consequences ask for a named approval instead of needing a typed command, as the Fable 5.2 prompting guide recommends.
- Borrowed skills lose references to tools this plugin does not ship (Cursor paths, pstack's orchestrator, arena, unslop), and their absolute rules state the reason behind them.

## Not done yet

- **Trigger evals.** The canonical skills' evals were not copied. The plugin needs one trigger eval across all its skills, with near-miss requests for the pairs most likely to compete: how and incident-investigation, how and why, the three review skills, grill-with-docs and to-spec, the three learning skills, and to-humans and agent-writing.
- **Hidden helpers.** Check that the model does not pick a skill marked `user-invocable: false` for unrelated requests in Claude Code.
- **File definitions.** What `CONTEXT.md`, `TAXONOMY.md`, `CONTRIBUTING.md`, `TESTING.md` and `VERIFICATION.md` hold is a first draft with no recorded source. The root AGENTS.md of this repository still describes `CONTEXT.md` and `docs/adr/` the old way.
- **The map in practice.** Tried three times on Nitpicker, with two reviews in between; the result is on that repository's `docs-map-trial` branch. Still open: which sections of a long file get their own line is a judgment, no fresh agent has used the final map on a real task, and it has not been tried on a monorepo with several projects, where the general-above, specific-below trees matter most.
- **Nitpicker.** Implement and Take Ticket do not run Nitpicker or load its language skills yet.
