---
name: agents-md-writing
description: "Creates, migrates, reviews or refines an AGENTS.md at one directory level, and CLAUDE.md pointers: the level's core rules, distilled, plus the few links an agent needs. Use when a level has no agent guidance, when its AGENTS.md is stale or contradicted by how work is done there, or when agent rules need moving between levels. Excludes other project docs, which have their own skills, and setting up a whole level's doc set, which is directory-setup."
---

# AGENTS.md writing

Write guidance that helps an agent change a project and communicate with its maintainers. Give the
right agent the right context at the right time.

Load `project-doc-writing` by name before anything else and follow its flow. It covers finding the
target, the evidence, the ledger, preflight, the hierarchy of files, when a link is needed, the
decision log, and verification.
This skill adds what is specific to `AGENTS.md`.

Observe local failures, audit them, codify the smallest effective rule, and retest. The user's
history and preferences are the source of truth.

## What the file is

`AGENTS.md` tells an agent how to change what lives at this level, what it must preserve, and how
to work with the maintainer. It is the one doc an agent is sure to read, because the harness loads
it. So it holds the level's core rules, distilled, and the few links an agent needs. It holds no
map or list of the other docs.

A README helps people understand, evaluate, install or use a project. `CONTEXT.md` explains what
the level is. `AGENTS.md` is neither: include only enough description to support correct decisions,
and point to those files for the rest.

`AGENTS.md` is vendor-neutral. `CLAUDE.md` is a harness compatibility file when one is needed. Keep
`@` imports, tool-specific frontmatter and editor-specific behavior out of vendor-neutral files.

## Core rules, distilled

Open the file with the project's core values and rules: the handful that most change what an
agent does here. State each one generally and briefly, a line each, in the project's own words.
The detail stays in the doc that owns it: the reasons, the exceptions, the commands and the
examples.

- Take the rules from evidence: what the existing docs tell contributors to do, what reviews keep
  correcting, and what the maintainer says matters. Do not invent values the project has not
  stated.
- Keep to what an agent would otherwise get wrong. A rule that any careful contributor follows
  unprompted needs no line.
- There is no number to reach or to stay under. Stop when the next line would be one an agent
  already gets right, or one that matters in only one part of the project, which belongs in that
  part's file.
- Say where work is tracked when the project has one place for it, as in "Work is tracked in
  GitHub Issues and nowhere else." An agent that does not know this files notes in the wrong
  place or misses the ticket that already exists. When tickets have a structure an agent must
  follow, such as labels, parent and child issues or required fields, that structure goes in its
  own doc and the line names it. `directory-setup` has a card for that doc.
- When acting on a rule needs its detail, name the owning doc in the same line. When the line is
  enough, add no link. `project-doc-writing` gives the two cases under "Link only when needed".
- A distilled line says in one sentence what its owning doc says at length. That is the one place
  a fact is written twice, and it is deliberate: agents read `AGENTS.md` and seldom open other
  docs unprompted. When the line and the owning doc differ, the owning doc is right and the line
  gets fixed.

A lower level's `AGENTS.md` distils only the rules that are specific to that level.

At the repository root, follow the core rules with the one sentence that names the file types, as
`project-doc-writing` describes under "Name the file types once".

```md
# acme

## Core rules

- Amounts are integers in minor units. Never use a float for money.
- Every public behaviour has a test that fails without it.
- An old export file must stay readable. Before changing the export format, read `docs/export-format.md`.
- Read `CONTRIBUTING.md` before your first change here.

## Docs

Each folder may have its own `AGENTS.md`, `CONTEXT.md` and `GLOSSARY.md`. Read the ones in the folder you are working in and in the folders above it.
```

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

- the core rules, behavior, safety, collaboration preferences and decision criteria
- no language, service, component or environment detail unless it applies throughout the scope

Service and component files stay focused:

- non-negotiable product or architectural qualities
- recurring failure modes and completeness checks
- exact commands when normal discovery leads to mistakes

Short notes on local vocabulary, what the level is, or how tests run can sit in `AGENTS.md` as
sections. Once one is long enough to earn its own file under the placement rules in
`project-doc-writing`, it moves to `GLOSSARY.md`, `CONTEXT.md` or `TESTING.md`.

Split references by real invocation branches, such as architecture, dependencies, deployment or
private-network access. Keep a concept's definition, constraints and caveats together, and avoid
both sprawling catch-all references and tiny circular fragments.

Turn each verified failure pattern into the narrowest rule that changes behavior. Use one real
bad/good example for subjective output such as titles, reports or explanations. When the history
is broad or model behavior differs, run more than one audit, and ask why an agent made a bad
decision and what context led it there. Treat generated drafts as raw material for the maintainer
to curate.

## Loads and links

Some files load automatically, and others are read only when something sends the agent to them.
Keep the two apart:

- **Loads/imports:** the platform applies another instruction file automatically.
- **Links:** an instruction in a loaded file names a doc, and the agent then has to open it.

For each harness in use, start from a main file proven to load. A doc that an agent must read
needs an instruction that names it, in the nearest loaded main or nested instruction file.
`project-doc-writing` says when a link is needed and when it is not. Reject pointer cycles, scope
inversion, and guidance that contradicts what a level above says. Use a scoped rule or a
model-invoked skill when automatic loading is required.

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
  the agent follows the core rules and opens the docs its task needs.
- Run command validation only when the guidance adds or changes commands, through the prescribed
  sandbox or runner.
- Record the tested host and model, and what was not tested.

In Present, show the effective guidance graph: `==loads==>` for automatic platform edges and
`--when <trigger>-->` for links written into instructions, with `[A]`, `[M]`, `[D]` and `[=]` for added, modified, deleted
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
