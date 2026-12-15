# TAXONOMY.md card

`TAXONOMY.md` says how things at this level are sorted and named, so a new thing lands in the right
place under the right name on the first try.

## What belongs

- The kinds of thing that live here (for example: adapters, policies, migrations, fixtures), with
  one line on what makes something that kind.
- Where each kind goes: the directory and the file-naming pattern.
- How to name a new one, with one real existing example per kind.
- The tie-breaker when a thing could be two kinds.

## What goes elsewhere

What a term means goes in `GLOSSARY.md`. Why the structure is this way goes in `DECISIONS.md`. How
the kinds work together goes in `CONTEXT.md`.

## Shape

```md
# Taxonomy: {level name}

| Kind | What makes it this kind | Where it lives | Naming | Example |
| --- | --- | --- | --- | --- |

## When something fits two kinds
```

## Checks

- Every kind has at least one real example that follows its own naming rule.
- Sample ten existing files: each fits exactly one row. Files that fit none are a missing kind or
  a misplaced file; say which.
