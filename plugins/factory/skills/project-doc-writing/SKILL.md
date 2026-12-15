---
name: project-doc-writing
description: "Shared routine for writing a project's Markdown docs safely: evidence first, a keep/move/delete ledger, preflight and collision handling, the hierarchy of files across directory levels, links only where they are needed, the decision log, and verification. Loaded by name by the file skills (agents-md-writing, context-md-writing, glossary-md-writing, readme-writing) and by directory-setup; not selected for a user request."
user-invocable: false
---

# Project doc writing

The routine every project doc goes through, whatever its type. The skill that loaded this one says
what its file is for and what it looks like. This skill says how to find the facts, where each fact
belongs, how to write without losing anything, and how to check the result.

Two rules hold for every doc:

- **The hierarchy.** Each file type forms a tree across directory levels, general above and
  specific below. Nothing maps or lists the files, and a link is written only when it is needed.
  See [Place information by level](#place-information-by-level) and
  [Link only when needed](#link-only-when-needed).
- **The decision log.** A decision that a later reader would question is recorded in that level's
  `DECISIONS.md`. See [Keep the decision log](#keep-the-decision-log).

## Find the target

If the request leaves the level or the file ambiguous, inspect the local context before asking:

1. Identify the current directory, workspace root, and repository root.
2. Bound the candidate levels to the narrowest evidenced service or component containing the
   current directory, the repository root, and, only when the current directory is the root,
   directly declared top-level services or components.
3. For each candidate, check whether the file exists.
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

1. **Discover.** Read the existing file, the files of the same type at the levels above and below, and
   the authoritative sources for the subject: configuration, source, history, and the user's own
   words. This phase is complete when the authorities, the current files and the evidence gaps are
   named.
2. **Resolve.** Answer factual questions from those authorities before asking anyone. Ask only for
   policy choices that belong to the user or maintainer. This phase is complete when no remaining
   question can be answered from available evidence.
3. **Analyze.** Build the Keep/Move/Delete ledger and a manifest naming every file to add, modify,
   move or delete, including new decision-log entries. For a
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
   or previously nonexistent paths. Ask one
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
   decisions, the validation, and the list of files changed. Keep full file contents on disk. Label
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

## The doc style in short

Every rule below serves one style. When a case is not covered, decide by it.

- **A hierarchy of typed files and nothing else.** Each file type has one job. A file sits at the
  level it is about, general above and specific below. There is no map and no index.
- **`AGENTS.md` opens with the core rules.** A line each, stated generally, with the detail in the
  doc that owns it.
- **Links only where they are needed.** A rule that cannot be followed without a doc names it, and
  a doc that must be read is named. Nothing is linked only to record that it exists.
- **One sentence names the file types,** in the root `AGENTS.md`.
- **Judgment, not limits.** No file is required, and no length or count is fixed. A file exists
  when the level has something real to say in it.
- **Each fact once,** apart from the distilled line in `AGENTS.md`.

## Place information by level

A level is the repository root, or a directory below it that has its own build or package manifest
(for example `package.json`, `Cargo.toml`, `go.mod`, `pyproject.toml`, `pom.xml`, `build.gradle`
or a plugin manifest) or its own `AGENTS.md`. A manifest inside test fixtures, samples or vendored
code does not make a level. A `docs/` folder is never a level: it belongs to the level that
contains it.

Each file type forms its own tree across the levels: the root `AGENTS.md` and each project's
`AGENTS.md`, the root `GLOSSARY.md` and each project's `GLOSSARY.md`, and so on. `REVIEW.md` is one
of the types: Claude Code's code review reads the root file and adds a subdirectory's file for
changes under it. A reader can tell
from where something is written whether it is general to the bigger folder or specific to one
project. That hierarchy is the whole structure. Nothing lists the files or links them to each
other.

1. **General above, specific below.** A file at an upper level holds what is true for everything
   under it. A file of the same type at a lower level holds only what is specific to that level:
   what it adds, and where it differs. It does not repeat the upper file.
2. **A file exists only when there is something real to put in it.** A level gets a file of a type
   when it has enough of its own to say, not because the type exists above or because a template
   has a slot for it. Short content that is relevant to a level stays in that level's own
   `AGENTS.md`, even when it is about one part below: read in place it costs nothing, and in a
   separate file it costs a hop and a file to keep in sync.
3. **Splitting is a judgment, not a limit.** There is no hard length at which content must move
   and no minimum a file must reach. Ask whether a reader of this level would skim past the
   section because it is not about them, and whether the people it is about would look for it
   further down. As a rough feel: a section of `AGENTS.md` that runs past a screen, around 30
   lines, is worth a second look, and so is an `AGENTS.md` approaching 200 lines, because it loads
   for every reader of the level. When something moves, move the content with the narrowest scope
   first.
4. **State each fact once.** When content moves out or down, it is written in the new place only.
5. **Leave existing docs alone on a first setup.** When a level gets its docs for the first time,
   the docs that already exist stay as they are. Do not split them, move their sections, or copy
   what they say into a new file. Restructuring an existing doc is a separate change that its
   maintainer asks for.

A lower level gets its own `AGENTS.md` when it has rules of its own. Do not create a file that
holds nothing but a pointer to another file.

## Link only when needed

There is no map and no index of the docs. A list of what exists costs every reader of `AGENTS.md`
some attention and goes stale when a doc moves, and it does not earn that cost: agents find files
by looking in the folder they are working in and by searching, and they rarely follow a link from
one doc to another.

Write a link in exactly two cases:

- **A rule depends on a doc.** The instruction cannot be followed without it, as in "Before adding
  or loosening a rule, read `docs/mindset.md`." The link is part of the instruction.
- **A doc must be read and would not be opened unprompted.** Agents load `AGENTS.md`
  automatically and read little else unless they are told to or the task leads them there. When a
  doc such as `CONTRIBUTING.md` has to be read before work starts, `AGENTS.md` says so.

Do not write a link only to record that a file exists, and do not list a doc's sections.

A link sits in the sentence that needs it, as a path in backticks, relative to the file it is
written in. When the doc it names is moved or deleted, change that sentence in the same run.

### Name the file types once

So that an agent knows the hierarchy is there, the root `AGENTS.md` carries one sentence that
names the file types this repository uses. No lower file repeats it.

```md
Each folder may have its own `AGENTS.md`, `CONTEXT.md`, `GLOSSARY.md` and `TESTING.md`. Read the ones in the folder you are working in and in the folders above it.
```

Name only the types that exist somewhere in the repository, and update the sentence when a type
is first used or last removed.

## Keep the decision log

Each level has up to one `DECISIONS.md`: none when no decision there needs recording, and never
more than one. It records why things at that level are the way they are, in the format in
[DECISIONS-FORMAT.md](DECISIONS-FORMAT.md). Read that file before adding or changing an entry.

Record a decision when a later reader would otherwise question or undo it: it was hard to reverse,
it looks wrong without its context, or it came out of a real trade-off. Record a rejected idea when
someone is likely to propose it again. A doc-writing run records its own such decisions too, for
example why a doc was left out. Write each entry so that it reads the same a year later: state
the decision and its reason, and leave out the run that produced it.

Do not copy a decision that another doc already records. Leave it where it is, so the decision
stays in one place.

A decision is placed like any other content: in the log of the level whose readers need it. The
file is created with its first entry.

## Verify the result

Before reporting completion:

- Re-read the changed files in the order a reader reaches them: the upper level's file of the
  same type first, then this one.
- Account for every moved or deleted fact against the ledger.
- Run the docs check from the repository root: `node scripts/check-docs.js <repository root>`,
  where the script is in this skill's folder. It checks that every path an `AGENTS.md` names
  exists, and that no file repeats lines from the file of the same type at a level above it. Fix
  what it reports, or report why a finding stands.
- Look again at placement: a section of `AGENTS.md` that most readers of the level would skim
  past, a lower file that repeats its upper file, a file that only points to another file, and
  any link that neither of the two cases calls for.
- Check for the same fact stated in two places, stale names, and contradictions with the levels
  above.
- Run the checks the loading skill names for its file type.
- Verify the index and unrelated working-tree state still match the baseline, and run
  `git diff --check` for repository changes.

Report the level, the files changed, the ledger, the validation, and the gaps that remain.
