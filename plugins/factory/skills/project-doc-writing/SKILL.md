---
name: project-doc-writing
description: "Shared routine for writing a project's Markdown docs safely: evidence first, a keep/move/delete ledger, preflight and collision handling, the linked map between directory levels, the decision log, and verification. Loaded by name by the file skills (agents-md-writing, context-md-writing, glossary-md-writing, readme-writing) and by directory-setup; not selected for a user request."
user-invocable: false
---

# Project doc writing

The routine every project doc goes through, whatever its type. The skill that loaded this one says
what its file is for and what it looks like. This skill says how to find the facts, where each fact
belongs, how to write without losing anything, and how to check the result.

Two rules hold for every doc:

- **The linked map.** Each file type forms a tree across directory levels, general above and
  specific below, and every doc is reachable from a map at or above its level. See
  [Place information by level](#place-information-by-level) and [Write the map](#write-the-map).
- **The decision log.** A decision that a later reader would question is recorded in that level's
  `DECISIONS.md`. See [Keep the decision log](#keep-the-decision-log).

## Find the target

If the request leaves the level or the file ambiguous, inspect the local context before asking:

1. Identify the current directory, workspace root, and repository root.
2. Bound the candidate levels to the narrowest evidenced service or component containing the
   current directory, the repository root, and, only when the current directory is the root,
   directly declared top-level services or components.
3. For each candidate, check whether the file exists and what the level's map says about it.
4. Stop when those candidates are classified. Save deeper exploration for Discover.

Build a structured choice from those findings. Rank candidates by the narrowest level containing
the current directory, then repository scope; at the same level, prefer an existing file. Put the
first candidate first, mark it recommended, and label every option with the action, the level and
the path, such as `Improve Worker testing doc — services/worker/TESTING.md`. Skip the question when
the request already identifies both the level and the file.

A request only to review is **Review**: run Discover, Resolve, Analyze, Verify and Present without
changing files. Otherwise the run is **Improve** when the file exists at that level and **Create**
when it does not. The loading skill may refine this for its file type.

## Run the flow

1. **Discover.** Read the existing file, the level's map, the nearest maps above and below it, and
   the authoritative sources for the subject: configuration, source, history, and the user's own
   words. This phase is complete when the authorities, the current files and the evidence gaps are
   named.
2. **Resolve.** Answer factual questions from those authorities before asking anyone. Ask only for
   policy choices that belong to the user or maintainer. This phase is complete when no remaining
   question can be answered from available evidence.
3. **Analyze.** Build the Keep/Move/Delete ledger and a manifest naming every file to add, modify,
   move or delete, including map lines in the nearest map above and new decision-log entries. For a
   fresh file, record that there is nothing to migrate. This phase is complete when every source
   item has a destination or a verified deletion reason and every planned write is in scope.
4. **Preflight.** Resolve the worktree and repository boundary. Capture repository-wide status
   plus staged and unstaged diffs. Detect detached HEAD, active Git operations, sparse checkout and
   skip-worktree paths. For every manifest path, inspect its existence, file type, symlink
   destination, and staged, unstaged, untracked, ignored or unmerged state. Treat
   nested-repository, submodule and sparse-checkout crossings as scope expansion, and block writes
   to conflicted paths. Detect manifest entries that resolve to the same inode or
   case-normalized path, and consolidate them. Capture current content and Git state as the run
   baseline. Unrelated dirty
   files do not block the run. This phase is complete when every planned path has a recoverability
   and ownership disposition.
5. **Authorize exceptions.** The request authorizes ordinary in-scope writes to clean tracked paths
   or previously nonexistent paths, including one line in the nearest map above. Ask one
   consolidated question before moving or deleting files, replacing a file's body with a pointer,
   writing through or replacing a symlink, making a destructive change without Git recovery, or
   expanding scope. This phase is complete when every exception is removed from the manifest or
   explicitly authorized.
6. **Implement.** Write the final files directly to their paths. Write the files that are pointed
   to first, then the files that point to them, and delete sources last. Immediately before each
   operation, revalidate its target against the baseline. Preserve unrelated content and the
   existing index. Staging, committing, stashing, pushing and publishing are separate actions that
   the user chooses separately. If an operation fails, stop before the remaining writes and present
   the partial state without claiming completion.
7. **Verify.** Run the checks in [Verify the result](#verify-the-result).
8. **Present.** Report the outcome, the file links or diff locations, the important migration
   decisions, the validation, and the map of what changed. Keep full file contents on disk. Label
   a repository-relative diff as combined when it includes pre-existing changes, and give a
   run-relative diff for targets that were already dirty.

### Handle target collisions

When a manifest path has pre-existing staged, unstaged, untracked or ignored state, offer a
structured choice: continue from the current contents and treat them as the accepted baseline, or
stop. Offer Commit or Stash first when a path-limited operation is supported and preserves
unrelated state; leave them out for ignored paths, and during an active Git operation or a
detached HEAD unless the user authorizes the exact effect. After the user selects Commit or Stash, name the exact paths, limit the operation
to the agreed changes, record the resulting commit or stash identifier, then rerun Preflight to
establish a new baseline. A Continue choice authorizes editing the existing content without
claiming the whole Git diff was created by this run.

After Present, leave the result in place for iteration. Roll back only when requested, reverse
only this run's changes, and stop if later user edits overlap the reversal.

## Derive content from evidence

A generic template filled with plausible text is not a doc. Start from:

1. The existing files, configuration and representative source at this level.
2. The user's explicit preferences and corrections.
3. Real conversation, review and failure history.
4. Repository history for recurring defects and reverted assumptions.

Write down only what a reader could not cheaply get from the code itself, or what would cost them
a wrong turn to rediscover. Point to an authoritative source instead of copying an inventory that
the code already holds.

## Inventory before pruning

Classify every existing section:

- **Keep:** it belongs in this file at this level.
- **Move:** it is true and needed, but belongs in another file or another level.
- **Delete:** stale, duplicated, or reliably derived from the code.

Maintain the ledger while editing:

```text
old section -> kept
old section -> moved to <file>
old section -> deleted because <verified reason>
```

Every deletion needs one of these: the same meaning remains in a named file; an authoritative
source proves it stale or wrong; the repository exposes it directly with no hidden gotcha; or the
user approved dropping it. Completeness matters more than a line target.

## Place information by level

A level is the repository root, or a directory below it that has its own build or package manifest
(for example `package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`, `pom.xml`, `build.gradle`
or a plugin manifest) or its own `AGENTS.md`. A manifest inside test fixtures, samples or vendored
code does not make a level. A `docs/` folder is never a level: it belongs to the level that
contains it.

Each file type forms its own tree across the levels: the root `AGENTS.md` and each project's
`AGENTS.md`, the root `GLOSSARY.md` and each project's `GLOSSARY.md`, and so on. A reader can then
tell from where something is written whether it is general to the bigger folder or specific to one
project.

1. **General above, specific below.** A file at an upper level holds what is true for everything
   under it. A file of the same type at a lower level holds only what is specific to that level:
   what it adds, and where it differs. It does not repeat the upper file.
2. **Keep it where it is read, while it is short.** Content that is relevant to a level stays in
   that level's own file, even when it is about one part below. Short content read in place costs
   nothing; the same content in a separate file further down costs a pointer, a hop, and a file to
   keep in sync. So a lower level gets its own file of a type when it has enough of its own to
   say, not because the type exists above.
3. **Splitting is a judgment, not a limit.** There is no hard length at which content must move
   and no minimum a file must reach. Ask whether a reader of this level would skim past the
   section because it is not about them, and whether the people it is about would look for it
   further down. As a rough feel: a section of `AGENTS.md` that runs past a screen, around 30
   lines, is worth a second look, and so is an `AGENTS.md` approaching 200 lines, because it loads
   for every reader of the level. When something moves, move the content with the narrowest scope
   first.
4. **State each fact once.** When content moves out or down, the upper file keeps a link to it
   and nothing else about it.
5. **Leave existing docs alone on a first setup.** When a level gets its map for the first time,
   map the docs that already exist. Do not split them, move their sections, or copy what they say
   into a new file. Where an existing doc is long, point the map line at the section that the
   trigger needs. Restructuring an existing doc is a separate change that its maintainer asks for.

A lower level gets its own `AGENTS.md` when it has rules of its own, or enough docs that listing
them above would crowd the upper map. A directory whose only doc is a README is linked directly
from the nearest map above it. Do not create a file that holds nothing but a pointer to one other
file.

## Write the map

The map's form is fixed, so that two runs on the same repository write the same map and a script
can check it. Judgment goes into which docs deserve to exist and how each trigger is worded.
Everything else follows the rules below.

### Where it sits

`AGENTS.md` starts with a `#` title: the directory's name, or the repository's name at the root.
An existing title stays as it is. `## Map` comes directly after the title, with nothing between
them. The level's own rules follow under later headings.

### The line

Every map line has exactly one of these two shapes:

```md
- Read `<path>` when <trigger>.
- Read `<path>`, section "<heading>", when <trigger>.
```

- `<path>` is one existing file, written relative to this `AGENTS.md`. It is never a directory,
  a pattern or a placeholder.
- The path is the only thing in backticks.
- The word is always `when`. The line is one sentence, with no summary of the file after it.
- Use the section shape when the file is long and the trigger needs only part of it. `<heading>`
  is the text of a heading in that file, without its backticks. A file can have several lines, one
  per section.

A Markdown link is a pointer, not an import. Agents follow a line only when its trigger matches
what they are doing, so word the trigger as the task or decision that should send them there.

### What gets a line

- Each separate doc at this level, including the docs in its `docs/` folder.
- Each doc in a directory below, unless that directory or one above it has its own `AGENTS.md`.
  In that case this map links that `AGENTS.md` only, and the lower map links the rest.
- A family of pages gets one line, for its index page: the page that links the others. Member
  pages never get lines. When a family has no index page, give it no lines and report it as
  unreached. Do not write an index page during a setup.
- `AGENTS.md` itself gets no line in its own map.

A doc is reached when a map line names it, or when a reached doc links to it with a Markdown
link. Every Markdown file in the repository should be reached, apart from the patterns the root
`AGENTS.md` lists as not mapped.

### The groups

Lines sit under these labels, in this order. Use every label that has a line and omit the others.
Use labels even when the map is short. A label is a plain line that ends with a colon.

| Label | Holds |
| --- | --- |
| `Before any change:` | This level's `CONTRIBUTING.md`, `TESTING.md`, `VERIFICATION.md`, `TAXONOMY.md`, `GLOSSARY.md` and `DECISIONS.md`, and any doc that one of them tells contributors to read before changing something |
| `How it works:` | Docs for people changing this level: `CONTEXT.md`, internals, design notes, evaluations and proposals |
| `Using it:` | Docs for people using what this level produces: `README.md`, usage, configuration, setup, troubleshooting and examples |
| `Releasing:` | Docs about cutting, versioning or announcing a release, including a changelog |
| `Parts below:` | Every line whose path is in a subdirectory other than `docs/` |

Assign each line to the first group that fits, testing them in this order: `Parts below:`,
`Before any change:`, `Releasing:`, `Using it:`, and otherwise `How it works:`.

Within a group, sort the lines by path in plain character order, which puts uppercase before
lowercase. Lines for the same file follow the order of their sections in that file.

### Same-type links

An upper file that has more specific files of the same type below it links to them directly under
its title, in this shape:

```md
# Testing

More specific:

- `services/billing/TESTING.md` for billing.
```

Each line names one lower file of the same type and the level it is for.

### Keeping it current

Directly after the map in the root `AGENTS.md`, write this section, so that the rules travel with
the tree and a later agent can update the map without this skill. Lower maps follow it and do not
repeat it. List under "Not mapped" the patterns for Markdown files that are not docs, such as
release notes under `.github/` or test fixtures, and leave that line out when there are none.

```md
## Keeping this map current

- Every map line is ``- Read `<path>` when <trigger>.`` It names one existing file and can add ``, section "<heading>",`` after the path.
- The groups come in this order: Before any change, How it works, Using it, Releasing, Parts below. Any line whose path is in a subdirectory other than `docs/` goes under Parts below.
- Lines in a group are sorted by path. Lines for one file follow the order of its sections.
- When a doc is added, add its line. When a doc is moved or deleted, change or remove its line.
- A family of pages gets one line, for its index page. The index page links its member pages.
- Not mapped: `.github/**`.
```

### A whole map

```md
# acme

## Map

Before any change:

- Read `CONTRIBUTING.md` when making any change here.
- Read `DECISIONS.md` when something looks wrong on purpose.

How it works:

- Read `docs/internals.md`, section "Ingest pipeline", when changing how events are ingested.
- Read `docs/internals.md`, section "Storage format", when changing what is written to disk.

Using it:

- Read `README.md` when you need what acme does for its users.

Parts below:

- Read `services/billing/AGENTS.md` when working on billing.
- Read `tools/bench/README.md` when changing the benchmark harness.

## Keeping this map current

...
```

When a doc is created, moved or deleted, update the nearest map above it, and the same-type link
in the upper file if there is one, in the same run.

## Keep the decision log

Each level has up to one `DECISIONS.md`: none when no decision there needs recording, and never
more than one. It records why things at that level are the way they are, in the format in
[DECISIONS-FORMAT.md](DECISIONS-FORMAT.md). Read that file before adding or changing an entry.

Record a decision when a later reader would otherwise question or undo it: it was hard to reverse,
it looks wrong without its context, or it came out of a real trade-off. Record a rejected idea when
someone is likely to propose it again. A doc-writing run records its own such decisions too, for
example why a doc was left out. Write each entry so that it reads the same a year later: state
the decision and its reason, and leave out the run that produced it.

Do not copy a decision that another doc already records. Map that doc instead, so the decision
stays in one place.

A decision is placed like any other content: in the log of the level whose readers need it. The
file is created with its first entry.

## Verify the result

Before reporting completion:

- Re-read the changed files in the order a reader reaches them, starting from the map above them.
- Account for every moved or deleted fact against the ledger.
- Run the map check from the repository root: `node scripts/check-doc-map.js <repository root>`,
  where the script is in this skill's folder. It checks the title and map heading, every line's
  shape, the labels and their order, the sort order, that each path and section exists, and that
  every Markdown file is reached. Fix what it reports, or report why a finding stands.
- Look again at placement: a section of `AGENTS.md` that most readers of the level would skim
  past, a lower file that repeats its upper file, and any file that only points to one other
  file.
- Check for the same fact stated in two places, stale names, and contradictions with the levels
  above.
- Run the checks the loading skill names for its file type.
- Verify the index and unrelated working-tree state still match the baseline, and run
  `git diff --check` for repository changes.

Report the level, the files changed, the ledger, the validation, and the gaps that remain.
