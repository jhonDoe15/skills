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

Terms stay in the glossary of the level where most of their readers are, usually the root, while
that glossary is short. A part below gets its own glossary when it has many terms that only it
uses, following the placement rules in `project-doc-writing`. Each term is defined once.
When a part with its own glossary uses an upper-level term with a narrower meaning, it defines its
own entry and says how it narrows the upper one.

## Finding the terms

Collect candidates from the code's type, table and module names, from existing docs, and from how
the maintainer talks about the work. Where two words are used for one concept, keep the one the
repository uses more often as the term, and name the other in the report as a conflict for the
maintainer to settle. List a word under Avoid only when the repository does not use it for this
concept, or when the maintainer has ruled it out: an Avoid word that the level's own docs use
contradicts them. Where one word is used for two concepts, that is a conflict to settle, not
to paper over: load `domain-modeling` when the user is there to settle it, and otherwise record
both uses and list the conflict as an open question in the report.

## Checks for this file type

In Verify, on top of the shared checks:

- Every term appears in the code or docs at this level with the meaning given.
- No term is defined twice across this level and the levels above it without the child saying how
  it differs.
- No definition describes implementation.
- Search the level's docs for every word listed under Avoid. One that the docs use for the same
  concept comes off the list and goes into the report.
