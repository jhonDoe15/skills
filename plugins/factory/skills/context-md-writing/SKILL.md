---
name: context-md-writing
description: "Creates, reviews or refines a CONTEXT.md: the plain description of what one directory level is, what it is responsible for, and how its parts and neighbours fit together. Use when a level has no such description and agents or newcomers keep re-exploring it, or when its CONTEXT.md no longer matches the code. Excludes rules for agents (agents-md-writing), term definitions (glossary-md-writing) and material for people evaluating or installing the project (readme-writing)."
---

# CONTEXT.md writing

`CONTEXT.md` answers one question for someone who has just arrived at a level: what is this, and
how does it fit together? It saves the repeated exploration that every agent and newcomer would
otherwise do before they can work there.

Load `project-doc-writing` by name before anything else and follow its flow. This skill adds what
is specific to `CONTEXT.md`.

## What belongs

Write what a reader cannot cheaply get from the code, at this level only:

- **What it is.** One or two sentences: what this level does and for whom.
- **Responsibilities and boundaries.** What it owns, what it deliberately does not own, and which
  neighbour owns that instead.
- **How the parts fit.** The main parts at this level and how work or data moves between them. One
  short paragraph or a small diagram, not a file inventory.
- **How it connects outward.** What it depends on, what depends on it, and the contracts at those
  edges.
- **What changes risk here.** Scale, maturity, compatibility promises or operational facts that
  make some changes more dangerous than they look.

Leave out listings of directories and files. An agent finds those by searching, and a description
of the structure does not get it to the right file any sooner. Write what searching cannot show:
why the parts are divided as they are, and what must stay true across them.

## What goes elsewhere

| Content | Where it goes |
| --- | --- |
| Rules, commands and stop points for agents | `AGENTS.md` |
| Definitions of local terms | `GLOSSARY.md` |
| Why something is the way it is | `DECISIONS.md` |
| How things are classified and named | `TAXONOMY.md` |
| Install, usage and evaluation material | `README.md` |
| Long detail about one part below | That part's own `CONTEXT.md`, once it earns a file |

## Shape

```md
# {Level name}

{What it is, in one or two sentences.}

## Responsibilities

## How it fits together

## Connections

## What makes changes risky
```

Leave out a section that has nothing true to say. A root `CONTEXT.md` describes the system and
names each top-level part in a line or a short paragraph.
Aim for one screen. A short note about a part below belongs here; a long one moves to that part,
under the placement rules in `project-doc-writing`.

Use the terms from the level's `GLOSSARY.md`, and write for a person to read (`to-humans`).

## Checks for this file type

In Verify, on top of the shared checks:

- Check each claim about ownership, flow and dependencies against the code, and cite a path for
  any that a reader might doubt.
- Read it as someone new: after one read, could they say what this level owns and where a change
  to it would start?
- Confirm it restates nothing from a child's `CONTEXT.md` or from the parent's.
