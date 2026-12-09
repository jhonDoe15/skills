---
name: directory-setup
description: "Sets up or repairs the doc set of one directory level: decides which docs the level needs, has each written by its file skill, writes the level's map, links it from the level above, and starts its decision log. Use when a repository, service or component has no docs for agents, when a new level is added, or when docs exist but no map links them. Excludes rewriting one existing file, which goes to that file's own skill."
---

# Directory setup

Give one directory level the docs it needs, linked into the tree. A level is a directory that
stands as a unit: the repository root, a service, a package, a component.

Load `project-doc-writing` by name before anything else. Its flow, its linked-map rule and its
decision-log rule apply to the whole run, with one manifest covering every file this run writes.

## 1. Find the level and its neighbours

Identify the level, its parent level and its child levels. A child is a subdirectory that is
understandable, buildable or runnable as a unit, not every folder. Read the maps that already
exist above and below.

## 2. Decide which docs this level needs

A doc is written only when the level has something true to put in it, and it becomes its own file
only when it is long enough to earn one. An empty file with headings is worse than no file, because
the map would send readers to nothing. Short content goes in a section of the level's `AGENTS.md` instead, and a lower level's file
holds only what is specific to it, following the placement rules in `project-doc-writing`. Those
rules are a judgment, not a line count.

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
| `DECISIONS.md` | A decision at this level would be questioned or undone without its reason | this skill, the format in `project-doc-writing` |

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

Write the level's map at the top of its `AGENTS.md`, in the form `project-doc-writing` gives: one
line per separate doc at this level and per doc below it that needs reaching, grouped under short
labels when the list is long enough to be hard to scan. Lines can point straight to a doc several directories
down. Then add one line for this level to the nearest map above it. Do not create an `AGENTS.md`
that only points to one other file.

## 5. Start the decision log

Record in `DECISIONS.md` the decisions this run made that a later reader would question: why a
doc was left out, why content moved to another level, why a rule sits here and not above. Add
decisions the evidence turned up about the level itself. Create the file only if there is at
least one entry.

## 6. Check the tree

On top of the shared checks:

- Starting from the repository root's map, every doc this run wrote can be reached by following
  map lines down.
- No fact is stated both here and at a level above.
- Every file listed in step 2 either exists with real content or was left out for a stated reason.

Report the level, the docs written and left out with reasons, the map as written, and the parent
line that was added.
