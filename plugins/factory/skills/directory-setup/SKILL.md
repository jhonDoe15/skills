---
name: directory-setup
description: "Sets up or repairs the doc set of one directory level: decides which docs the level needs, has each written by its file skill, writes the level's map, links it from the level above, and starts its decision log. Use when a repository, service or component has no docs for agents, when a new level is added, or when docs exist but no map links them. Excludes rewriting one existing file, which goes to that file's own skill."
---

# Directory setup

Give one directory level the docs it needs, linked into the tree. `project-doc-writing` says what
counts as a level: the repository root, or a directory with its own build or package manifest or
its own `AGENTS.md`.

Load `project-doc-writing` by name before anything else. Its flow, its placement rules, its fixed
map form and its decision-log rule apply to the whole run, with one manifest covering every file
this run writes.

Follow the steps in order. Each one ends with something you can point to, so that two runs on the
same repository arrive at the same tree.

## 1. Find the level and its neighbours

Identify the level and the levels above and below it, using the test in `project-doc-writing`:
a manifest or an `AGENTS.md` makes a directory a level, and `docs/` never is one. Read the maps
that already exist above and below.

Then list every Markdown file at or below the level, for example with `git ls-files '*.md'`. For
each one, note whether it is a separate doc, the index page of a family, a member page that an
index links, or not a doc at all, such as a release note or a test fixture. This list is what
step 4 maps and what step 6 checks.

## 2. Decide which docs this level needs

A doc is written only when the level has something true to put in it, and it becomes its own file
only when it is long enough to earn one. An empty file with headings is worse than no file, because
the map would send readers to nothing. Short content goes in a section of the level's `AGENTS.md`
instead, and a lower level's file holds only what is specific to it, following the placement rules
in `project-doc-writing`. Those rules are a judgment, not a line count.

On a first setup, existing docs stay as they are. When an existing doc already covers what one
of the files below would hold, leave that file out and map the existing doc, with a section name
where it is long. Do not split it or copy from it.

| File | Write it when | Written by |
| --- | --- | --- |
| `AGENTS.md` | The level has rules for agents, short content to hold inline, or separate docs to map | `agents-md-writing` |
| `CONTEXT.md` | The level's purpose, boundaries or structure are not obvious from its code | `context-md-writing` |
| `GLOSSARY.md` | The level uses terms that an outsider would misread | `glossary-md-writing` |
| `README.md` | People evaluate, install or use this level directly | `readme-writing` |
| `TAXONOMY.md` | Things here are sorted into kinds, and a new thing needs a place and a name | this skill, [cards/taxonomy.md](cards/taxonomy.md) |
| `CONTRIBUTING.md` | Making a change here has steps or conventions beyond the parent's | this skill, [cards/contributing.md](cards/contributing.md) |
| `TESTING.md` | Tests here are organised or run in a way discovery gets wrong | this skill, [cards/testing.md](cards/testing.md) |
| `VERIFICATION.md` | Proving a change works here takes more than running the tests | this skill, [cards/verification.md](cards/verification.md) |
| `DECISIONS.md` | A decision at this level would be questioned or undone without its reason, and no existing doc records it | this skill, the format in `project-doc-writing` |

Most levels need two or three of these, and many need none: a directory whose only doc is a
README is linked from the nearest map above it and gets nothing new. When a level above already
covers something for the whole subtree, the level below does not repeat it.

Present the chosen set and the reason for each file before writing. This is the run's one
question when the user is there; when nobody is, proceed with the set and state it in the report.

## 3. Write each doc

For a file with its own skill, load that skill by name and follow it for that file. For a file
with a card, read the card and write the file under the shared flow. Read one card at a time, only
for a file this level needs.

Write the docs that are pointed to before the docs that point to them, so `AGENTS.md` and its map
come last.

## 4. Write the map and link it from above

Write the level's map in the fixed form that `project-doc-writing` gives under "Write the map".
Work through it in this order:

1. Start `AGENTS.md` with its title and `## Map`.
2. From the list made in step 1, write one line per separate doc and per index page, in the fixed
   line shape. Member pages and files that are not docs get no line. For a long file, write a
   line per section that a trigger needs, naming the heading.
3. Assign each line to its group with the first-match order, and sort the lines in each group.
4. At the repository root, write the "Keeping this map current" section directly after the map,
   with the patterns for files that are not docs under "Not mapped".
5. If this level is below another, add one line for this level's `AGENTS.md` to the nearest map
   above it, under `Parts below:`.

Do not create an `AGENTS.md` that only points to one other file.

## 5. Start the decision log

Record in `DECISIONS.md` the decisions a later reader of this level would question or undo: why a
doc was left out, why a rule sits here and not above, and decisions the evidence turned up about
the level itself. Follow the rules in `project-doc-writing`: write each entry so that it reads the
same a year later, and do not copy a decision that another doc already records. Create the file
only if there is at least one entry.

## 6. Check the tree

On top of the shared checks:

- The map check script from `project-doc-writing` passes for the repository. An unreached file is
  either given a line, added to "Not mapped" because it is not a doc, or named in the report as a
  family with no index page.
- No fact is stated both here and at a level above.
- Every file listed in step 2 either exists with real content or was left out for a stated reason.

Report the level, the docs written and left out with reasons, the map as written, the line added
to the map above, and the check script's result.
