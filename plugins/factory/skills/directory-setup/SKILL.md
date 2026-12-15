---
name: directory-setup
description: "Sets up or repairs the docs of one directory level: decides which docs the level needs, has each written by its file skill, distils the level's core rules into its AGENTS.md, and starts its decision log. Use when a repository, service or component has no docs for agents, when a new level is added, or when a level's docs repeat or contradict the level above. Excludes rewriting one existing file, which goes to that file's own skill."
---

# Directory setup

Give one directory level the docs it needs, and nothing more. `project-doc-writing` says what
counts as a level: the repository root, or a directory with its own build or package manifest or
its own `AGENTS.md`.

Load `project-doc-writing` by name before anything else. Its flow, its placement rules, its rule
for when a link is needed and its decision-log rule apply to the whole run, with one manifest
covering every file this run writes.

The result is a hierarchy of files and nothing else: no map, no index, and no link that is not
needed. Follow the steps in order.

## 1. Find the level and what it already has

Identify the level and the levels above and below it, using the test in `project-doc-writing`: a
manifest or an `AGENTS.md` makes a directory a level, and `docs/` never is one.

Read the docs the level already has, and the files of each type at the levels above. Note what
each existing doc covers, so that step 2 does not write a file for something already said.

## 2. Decide which docs this level needs

A doc is written only when the level has something true to put in it, and it becomes its own file
only when it is long enough to earn one. An empty file with headings is worse than no file. Short
content goes in a section of the level's `AGENTS.md` instead, and a lower level's file holds only
what is specific to it, following the placement rules in `project-doc-writing`. Those rules are a
judgment, not a line count.

On a first setup, existing docs stay as they are. When an existing doc already covers what one
of the files below would hold, leave that file out. Do not split the existing doc or copy from it.

| File | Write it when | Written by |
| --- | --- | --- |
| `AGENTS.md` | The level has core rules an agent would otherwise get wrong, or a doc an agent must be told to read | `agents-md-writing` |
| `CONTEXT.md` | The level's purpose, boundaries or structure are not obvious from its code | `context-md-writing` |
| `GLOSSARY.md` | The level uses terms that an outsider would misread | `glossary-md-writing` |
| `README.md` | People evaluate, install or use this level directly | `readme-writing` |
| `TAXONOMY.md` | Things here are sorted into kinds, and a new thing needs a place and a name | this skill, [cards/taxonomy.md](cards/taxonomy.md) |
| `CONTRIBUTING.md` | Making a change here has steps or conventions beyond the level above | this skill, [cards/contributing.md](cards/contributing.md) |
| `TESTING.md` | Tests here are organised or run in a way discovery gets wrong | this skill, [cards/testing.md](cards/testing.md) |
| `VERIFICATION.md` | Proving a change works here takes more than running the tests | this skill, [cards/verification.md](cards/verification.md) |
| `REVIEW.md` | Code review here should flag, skip or weigh something differently from the default | this skill, [cards/review.md](cards/review.md) |
| A work tracking doc, such as `docs/issues.md` | Tickets here have labels, parent and child issues or fields that a newcomer would get wrong | this skill, [cards/work-tracking.md](cards/work-tracking.md) |
| `DECISIONS.md` | A decision at this level would be questioned or undone without its reason, and no existing doc records it | this skill, the format in `project-doc-writing` |

Most levels need two or three of these, and many need none. When a level above already covers
something for the whole subtree, the level below does not repeat it.

Present the chosen set and the reason for each file before writing. This is the run's one
question when the user is there; when nobody is, proceed with the set and state it in the report.

## 3. Write each doc

For a file with its own skill, load that skill by name and follow it for that file. For a file
with a card, read the card and write the file under the shared flow. Read one card at a time, only
for a file this level needs.

Write `AGENTS.md` last, so that its core rules and its links describe the docs as they ended up.

## 4. Write the core rules and the needed links

In the level's `AGENTS.md`, following `agents-md-writing`:

1. Distil the level's core rules: the handful that most change what an agent does here, a line
   each, taken from what the level's docs and maintainers already say.
2. Add a link only where `project-doc-writing` says one is needed: a rule that cannot be followed
   without a doc, or a doc that must be read and would not be opened unprompted. Each link sits
   in the sentence that needs it.
3. At the repository root, add the one sentence that names the file types the repository uses.

Do not list the level's docs, and do not create an `AGENTS.md` that only points to another file.

## 5. Start the decision log

Record in `DECISIONS.md` the decisions a later reader of this level would question or undo: why a
doc was left out, why a rule sits here and not above, and decisions the evidence turned up about
the level itself. Follow the rules in `project-doc-writing`: write each entry so that it reads the
same a year later, and do not copy a decision that another doc already records. Create the file
only if there is at least one entry.

## 6. Check the result

On top of the shared checks:

- The docs check script from `project-doc-writing` passes for the repository.
- No fact is stated both here and at a level above, apart from a distilled core rule and the doc
  that owns its detail.
- Every link in `AGENTS.md` is one of the two needed kinds.
- Every file listed in step 2 either exists with real content or was left out for a stated reason.

Report the level, the docs written and left out with reasons, the core rules as written with the
doc each came from, and the check script's result.
