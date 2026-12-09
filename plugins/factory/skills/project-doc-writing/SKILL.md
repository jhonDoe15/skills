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
  specific below, and every doc is reachable from a map at or above its level. See [Place information by level](#place-information-by-level).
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

A level is a directory that stands as a unit: the repository root, a project or service in a
monorepo, a package, a component. Each file type forms its own tree across the levels: the root
`AGENTS.md` and each project's `AGENTS.md`, the root `GLOSSARY.md` and each project's
`GLOSSARY.md`, and so on. A reader can then tell from where something is written whether it is
general to the bigger folder or specific to one project.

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
   first. A doc that is read on demand, such as a README or an internals page, is not split for
   length alone.
4. **State each fact once.** When content moves out or down, the upper file keeps a link to it
   and nothing else about it.
5. **Link the trees.** Two kinds of link make the docs reachable:
   - **The map**, at the top of a level's `AGENTS.md`: one line for each separate doc at this
     level and each doc below it that this level's readers need. Each line is a pointer with its
     trigger, in the form `Read <path> when <trigger>`. A line can point straight to a doc several
     directories down; the directories in between need no files of their own.
   - **Same-type links**, at the top of an upper file that has more specific files below it: one
     line per lower file of the same type, saying which level it is for.

```md
## Map

Before any change:

- Read `CONTRIBUTING.md` before making any change here.
- Read `DECISIONS.md` before changing something that looks wrong on purpose.

Projects:

- Read `services/billing/AGENTS.md` when working on billing. It adds billing's own rules to these.
- Read `services/ingest/README.md` when working on the ingestion pipeline.
- Read `tools/bench/README.md` before changing the benchmark harness.
```

```md
# Testing

More specific: `services/billing/TESTING.md` adds billing's contract tests to what is below.
```

The map goes at the top because an agent that lands at a level needs to know where to go before it
needs the rules for staying. When a map is long enough to be hard to scan, group the lines under
short labels by when they are needed, as above.

A lower level gets its own `AGENTS.md` when it has rules of its own, or enough docs that listing
them above would crowd the upper map. A directory whose only doc is a README is linked directly
from the nearest map above it. Do not create a file that holds nothing but a pointer to one other
file.

When a doc is created, moved or deleted, update the nearest map above it, and the same-type link
in the upper file if there is one, in the same run. A doc that no link reaches is an orphan: either
link it or delete it.

A Markdown link is a pointer, not an import. Agents follow a pointer only when its trigger matches
what they are doing, so front-load the trigger and use one trigger per line.

## Keep the decision log

Each level has up to one `DECISIONS.md`: none when no decision there needs recording, and never
more than one. It records why things at that level are the way they are, in the format in [DECISIONS-FORMAT.md](DECISIONS-FORMAT.md). Read that file before adding or
changing an entry.

Record a decision when a later reader would otherwise question or undo it: it was hard to reverse,
it looks wrong without its context, or it came out of a real trade-off. Record a rejected idea when
someone is likely to propose it again. A doc-writing run records its own such decisions too, for
example why a section was moved to another level.

A decision is placed like any other content: in the log of the level whose readers need it. A
level with only one or two short decisions can keep them in a section of its `AGENTS.md` until
they earn a file.

## Verify the result

Before reporting completion:

- Re-read the changed files in the order a reader reaches them, starting from the map above them.
- Account for every moved or deleted fact against the ledger.
- Walk the map: every separate doc at or below this level is reached by a line in this map or in
  a map above it, and every path resolves.
- Look again at placement: a section of `AGENTS.md` that most readers of the level would skim
  past, a lower file that repeats its upper file, and any file that only points to one other
  file.
- Check for the same fact stated in two places, stale names, and contradictions with the levels
  above.
- Run the checks the loading skill names for its file type.
- Verify the index and unrelated working-tree state still match the baseline, and run
  `git diff --check` for repository changes.

Report the level, the files changed, the ledger, the validation, and the gaps that remain.
