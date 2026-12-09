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

- **The linked map.** Every directory level that has docs is linked from the level above it and
  links to the levels below it. See [Place information by level](#place-information-by-level).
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

1. **Discover.** Read the existing file, the level's map, its parent's and children's maps, and
   the authoritative sources for the subject: configuration, source, history, and the user's own
   words. This phase is complete when the authorities, the current files and the evidence gaps are
   named.
2. **Resolve.** Answer factual questions from those authorities before asking anyone. Ask only for
   policy choices that belong to the user or maintainer. This phase is complete when no remaining
   question can be answered from available evidence.
3. **Analyze.** Build the Keep/Move/Delete ledger and a manifest naming every file to add, modify,
   move or delete, including map lines in the parent level and new decision-log entries. For a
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
   or previously nonexistent paths, including one map line in the parent level. Ask one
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

A level is a directory that has its own docs: the repository root, a service, a package, a
component. Three rules decide where a fact lives.

1. **Lowest level that covers it.** A fact lives at the lowest level whose whole subtree it applies
   to. A rule for one service lives in that service, not at the root. A rule for every service
   lives at the root, once.
2. **Each level maps the levels below it.** The level's `AGENTS.md` opens with a map: one line per
   child level that has docs, and one line per doc at this level. Each line is a pointer with its
   trigger, in the form `Read <path> when <trigger>`. A child's line says what lives there in a
   few words and does not restate the child's content.
3. **What is only about this level stays in this level.** Content that is about this level and
   belongs to no child sits in this level's own files, after the map.

```md
## Map

- Read `CONTEXT.md` when you need what this service is and how its parts fit.
- Read `TESTING.md` before adding or changing tests here.
- Read `DECISIONS.md` before changing something that looks wrong on purpose.
- Read `ingest/AGENTS.md` when working on the ingestion pipeline.
- Read `api/AGENTS.md` when working on the public API.
```

The map goes at the top because an agent that lands at a level needs to know where to go before it
needs the rules for staying. A level with no `AGENTS.md` yet gets one that holds only the map.

When a doc is created, moved or deleted, update the map at its own level in the same run. When a
level gets its first doc, add its line to the parent's map. A doc that no map reaches is an orphan:
either link it or delete it.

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

A decision lives at the lowest level that covers everything it affects, like any other fact.

## Verify the result

Before reporting completion:

- Re-read the changed files in the order a reader reaches them, starting from the map above them.
- Account for every moved or deleted fact against the ledger.
- Walk the map: every doc at this level has a line, every child level with docs has a line, every
  path resolves, and the parent's map reaches this level.
- Check for the same fact stated at two levels, stale names, and contradictions with the levels
  above.
- Run the checks the loading skill names for its file type.
- Verify the index and unrelated working-tree state still match the baseline, and run
  `git diff --check` for repository changes.

Report the level, the files changed, the ledger, the validation, and the gaps that remain.
