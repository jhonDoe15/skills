---
name: grill-with-docs
description: "Settles an open design by answering each question from the code and docs, writing the glossary and decision records as it goes, and gathering only real decisions for a person in one batch. Use when a feature or change is being discussed and its design is not settled yet. Excludes writing the spec."
---

# Grill With Docs

Settle an open design before anyone writes a spec. Load `grilling`, `domain-modeling` and `principle-never-block-on-the-human` by name, then run the grilling routine with the domain-modeling discipline beside it: each resolved term goes into the glossary and each hard-to-reverse decision into a decision record as soon as it settles.

Answer the questions yourself wherever the code, docs, tracker or conversation settle them, and cite what settled each one. Only decisions that a person has to make reach the user, in one batch, as `grilling` describes. This keeps the design moving when nobody is watching, and the person still makes the calls that are theirs.

When the tree is settled, the design is ready for `to-spec`.
