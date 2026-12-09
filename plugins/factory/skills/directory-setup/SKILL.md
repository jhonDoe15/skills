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

A doc is written only when the level has something true to put in it. An empty file with headings
is worse than no file, because the map would send readers to nothing.

| File | Write it when | Written by |
| --- | --- | --- |
| `AGENTS.md` | Always: it holds the map, plus any rules for agents at this level | `agents-md-writing` |
| `CONTEXT.md` | The level's purpose, boundaries or structure are not obvious from its code | `context-md-writing` |
| `GLOSSARY.md` | The level uses terms that an outsider would misread | `glossary-md-writing` |
| `README.md` | People evaluate, install or use this level directly | `readme-writing` |
| `TAXONOMY.md` | Things here are sorted into kinds, and a new thing needs a place and a name | this skill, [cards/taxonomy.md](cards/taxonomy.md) |
| `CONTRIBUTING.md` | Making a change here has steps or conventions beyond the parent's | this skill, [cards/contributing.md](cards/contributing.md) |
| `TESTING.md` | Tests here are organised or run in a way discovery gets wrong | this skill, [cards/testing.md](cards/testing.md) |
| `VERIFICATION.md` | Proving a change works here takes more than running the tests | this skill, [cards/verification.md](cards/verification.md) |
| `DECISIONS.md` | A decision at this level would be questioned or undone without its reason | this skill, the format in `project-doc-writing` |

Most levels need two or three of these. A leaf component often needs only `AGENTS.md` with a map
line or two. When the parent already covers something for the whole subtree, the child does not
repeat it.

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
line per doc at this level, one line per child level that has docs, and the parent link. Then add
this level's line to the parent's map. If the parent has no `AGENTS.md`, create one that holds
only its map.

## 5. Start the decision log

Record in `DECISIONS.md` the decisions this run made that a later reader would question: why a
doc was left out, why content moved to another level, why a rule sits here and not above. Add
decisions the evidence turned up about the level itself. Create the file only if there is at
least one entry.

## 6. Check the tree

On top of the shared checks:

- Starting from the repository root's map, every doc this run wrote can be reached by following
  map lines down.
- No fact is stated both here and at the parent.
- Every file listed in step 2 either exists with real content or was left out for a stated reason.

Report the level, the docs written and left out with reasons, the map as written, and the parent
line that was added.
