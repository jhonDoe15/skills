---
name: agents-md-writing
description: "Creates, migrates, reviews or refines an AGENTS.md at one directory level, its map to the levels below, and CLAUDE.md pointers. Use when a level has no agent guidance, when its AGENTS.md is stale or contradicted by how work is done there, or when agent rules need moving between levels. Excludes other project docs, which have their own skills, and setting up a whole level's doc set, which is directory-setup."
---

# AGENTS.md writing

Write guidance that helps an agent change a project and communicate with its maintainers. Give the
right agent the right context at the right time.

Load `project-doc-writing` by name before anything else and follow its flow. It covers finding the
target, the evidence, the ledger, preflight, the linked map, the decision log, and verification.
This skill adds what is specific to `AGENTS.md`.

Observe local failures, audit them, codify the smallest effective rule, and retest. The user's
history and preferences are the source of truth.

## What the file is

`AGENTS.md` tells an agent how to change what lives at this level, what it must preserve, and how
to work with the maintainer. It opens with its title and the level's map, in the fixed form that
`project-doc-writing` gives under "Write the map", then holds the rules that apply to the whole
level.

A README helps people understand, evaluate, install or use a project. `CONTEXT.md` explains what
the level is. `AGENTS.md` is neither: include only enough description to support correct decisions,
and point to those files for the rest.

`AGENTS.md` is vendor-neutral. `CLAUDE.md` is a harness compatibility file when one is needed. Keep
`@` imports, tool-specific frontmatter and editor-specific behavior out of vendor-neutral files.

## Create or Improve

The run is **Improve** when any main agent instruction file applies to the selected scope, such as
`AGENTS.md`, `CLAUDE.md`, `CODEX.md`, or the active harness's equivalent. It is **Create** when
none applies. Supporting rules, pointers and references are evidence, but their existence alone
does not make the run Improve. Read every applicable main file before building the ledger, and
treat its current wording, layout and file boundaries as inputs rather than constraints.

In Discover, also inspect the actual load chain. A home-directory or repository `AGENTS.md` does
not load in every harness, so check the supported user, project and nested instruction mechanisms
for the tools in use.

## Select the scope

- **Private or user-scoped:** guidance owned by one person and used across projects. Read
  [PRIVATE-SCOPE.md](PRIVATE-SCOPE.md).
- **Project or repository:** contributor guidance for one codebase. Read
  [PROJECT-SCOPE.md](PROJECT-SCOPE.md).
- **Service or component:** project guidance narrowed to one independently understandable,
  buildable or runnable unit. Use the project workflow at that level.
- **Environment:** constraints for a named network, runtime, runner or deployment environment.

Outside a repository, inspect the private main-instruction load path, then offer Create or Improve
for private cross-repository guidance.

For new or materially revised behavioral guidance, read [FAILURE-AUDIT.md](FAILURE-AUDIT.md). When
deciding whether a procedure belongs in an agent file, a reference, a rule or a skill, read
[WORKFLOW-EXTRACTION.md](WORKFLOW-EXTRACTION.md).

## What goes in at each level

Private and root files load broadly, so keep them short:

- behavior, safety, collaboration preferences, decision criteria, and the map
- no language, service, component or environment detail unless it applies throughout the scope

Service and component files stay focused:

- non-negotiable product or architectural qualities
- recurring failure modes and completeness checks
- exact commands when normal discovery leads to mistakes
- the map to this level's other docs and to the levels below

Short notes on local vocabulary, what the level is, or how tests run can sit in `AGENTS.md` as
sections. Once one is long enough to earn its own file under the placement rules in
`project-doc-writing`, it moves to `GLOSSARY.md`, `CONTEXT.md` or `TESTING.md`, and the map links
to it.

Split references by real invocation branches, such as architecture, dependencies, deployment or
private-network access. Keep a concept's definition, constraints and caveats together, and avoid
both sprawling catch-all references and tiny circular fragments.

Turn each verified failure pattern into the narrowest rule that changes behavior. Use one real
bad/good example for subjective output such as titles, reports or explanations. When the history
is broad or model behavior differs, run more than one audit, and ask why an agent made a bad
decision and what context led it there. Treat generated drafts as raw material for the maintainer
to curate.

## Loads and pointers

The map's lines are pointers that an agent follows. Some harnesses also load files automatically.
Keep the two apart:

- **Loads/imports:** the platform applies another instruction file automatically.
- **Read when:** an agent follows a pointer for an observable task or decision.

For each harness in use, start from a main file proven to load. Every reference needs a map line
in the fixed shape from the nearest loaded main or nested instruction file. Reject
orphan references, pointer cycles, scope inversion, and guidance that contradicts what a parent
level says. Use a scoped rule or a model-invoked skill when automatic loading is required.

## Encode intent and communication

- Write in the tone the user or maintainers want returned; models match tone.
- Explain why a non-obvious rule or product quality matters.
- Give explicit authorization boundaries and stop points.
- Make completion criteria observable, and exhaustive where omissions are costly.
- Distinguish overridable taste from hard security, contract and irreversible-action guardrails.
- State how a conflict is escalated before violating a core invariant.

Scope any "these are only defaults" language to preferences. Hard rules keep their force, and the
current user's explicit request overrides preferences only.

## Migrate harness files safely

When a real `CLAUDE.md` or other harness file already contains guidance:

1. Inventory every section and determine its authority.
2. Move durable project rules to `AGENTS.md` when the discovered harnesses load it directly or
   through a compatibility pointer. Otherwise keep them in the supported main instruction file.
3. Keep harness-specific behavior in the harness file or the owning skill.
4. Run a loss check across commands, exceptions, constraints and references.
5. Show the proposed files and the ledger.
6. Replace the old body with a thin pointer only after the user approves, because the old body is
   the only copy until the new files are proven complete.

## Checks for this file type

In Verify, on top of the shared checks:

- Re-read the files in their actual load order for each harness in use.
- Simulate representative tasks for the level in a read-only or sandboxed evaluation, and confirm
  the agent chooses the right procedure and follows the map to the right doc.
- Run command validation only when the guidance adds or changes commands, through the prescribed
  sandbox or runner.
- Record the tested host and model, and what was not tested.

In Present, show the effective guidance graph: `==loads==>` for automatic platform edges and
`--when <trigger>-->` for pointers, with `[A]`, `[M]`, `[D]` and `[=]` for added, modified, deleted
and unchanged files.

```text
service/AGENTS.md [M]
├── --when changing schemas--> service/CONTEXT.md [A]
└── --when running tests-----> service/TESTING.md [M]

CLAUDE.md [A] ==loads==> service/AGENTS.md [M]
```

For one file, collapse the graph to one line. For a graph too large to read, group by harness and
task path, show the loaded main files and their direct routes, and count the collapsed nodes.

Say that a reference auto-loads only when the platform guarantees it.

Agent guidance is maintained code. Revisit it when a recurring failure appears, a rule stops
helping, or the underlying model, harness, project or environment changes.
