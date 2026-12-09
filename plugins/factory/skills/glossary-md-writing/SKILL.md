---
name: glossary-md-writing
description: "Creates, reviews or refines a GLOSSARY.md: the terms one directory level uses and what each means there. Use when a level's terms are undefined, used inconsistently in code, docs or conversation, or its GLOSSARY.md is out of date. Excludes settling a disputed term in discussion, which is domain-modeling, and descriptions of how the level works, which is context-md-writing."
---

# GLOSSARY.md writing

`GLOSSARY.md` fixes the words a level uses, so that agents and people describe the work in the
same language and the code uses one name for one thing.

Load `project-doc-writing` by name before anything else and follow its flow. This skill adds what
is specific to `GLOSSARY.md`. The file's format and its rules are in
[GLOSSARY-FORMAT.md](GLOSSARY-FORMAT.md); read it before writing an entry.

## What belongs

- Terms that mean something specific at this level: domain concepts, roles, states, and names the
  team uses that an outsider would misread.
- For each term, what it is, in a sentence or two, and the words to avoid for it.

General programming concepts stay out, even when the level uses them heavily. So do implementation
details: the glossary says what a thing is, not how it is built.

## Where a term lives

A term lives at the lowest level whose whole subtree uses it with that meaning. A term used across
the repository goes in the root glossary, once. When a child level uses a parent's term with a
narrower meaning, the child defines its own entry and says how it narrows the parent's.

## Finding the terms

Collect candidates from the code's type, table and module names, from existing docs, and from how
the maintainer talks about the work. Where two words are used for one concept, pick one and list
the other under Avoid. Where one word is used for two concepts, that is a conflict to settle, not
to paper over: load `domain-modeling` when the user is there to settle it, and otherwise record
both uses and list the conflict as an open question in the report.

## Checks for this file type

In Verify, on top of the shared checks:

- Every term appears in the code or docs at this level with the meaning given.
- No term is defined twice across this level and the levels above it without the child saying how
  it differs.
- No definition describes implementation.
