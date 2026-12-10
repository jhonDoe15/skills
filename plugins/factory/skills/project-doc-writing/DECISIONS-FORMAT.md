# DECISIONS.md format

Up to one `DECISIONS.md` per level. A level with no decision worth recording has none. Create it
when the first decision at that level is recorded, and add its line to the level's map.

## Template

```md
# Decisions: {level name}

Why things in `{path}` are the way they are. Read the entry before changing what it covers, and
argue with that entry. Change an entry's status instead of deleting it.

## {Short title that states the decision}

- **Status:** {Adopted | Rejected | Proposed}, {YYYY-MM-DD}.
- **Decision:** {What was decided, and where it shows in the code or docs.}
- **Why:** {The reason, and the alternatives that lost.}
- **Source:** {Where the evidence is: a link, a commit, a review, a measurement, the maintainer's words.}
- **Revisit if:** {The result or change that would reopen it.}
```

## Rules

- **Title the entry with the decision itself.** "Orders are cancelled whole, never partially" can
  be found again. A numbered or coded title cannot.
- **Newest entries first.** Entries with the same date go in the order they were written, with
  the latest on top.
- **The status line is the status and the date only.** Anything else about it goes under Why.
- **Keep rejected ideas.** A rejected entry stops the next review from proposing the idea again
  without new evidence. When a decision is replaced, mark the old entry `Rejected` with the date,
  and say in the new entry what replaced it and why.
- **Ground the Source in something a reader can open.** When a decision rests on one person's
  judgment, say whose. When it has no recorded source, say that.
- **One decision per entry.** Two decisions that could be reopened separately get two entries.
- **Keep entries short.** Decision and Why are a sentence or two each. Long reasoning belongs in
  the linked source.

## What does not belong

- What the code does. The code is the source of truth for that; this file adds why.
- Decisions that are easy to reverse and surprise nobody.
- Rules for how to work here. Those go in `AGENTS.md` or `CONTRIBUTING.md`, with a decision entry
  only when the rule itself needs defending.
- A decision that another doc already records, such as an evaluation with its own conclusion.
  Map that doc; a second copy goes stale.
- Notes about the run that wrote the docs: a trial's name, a branch, who approved what. State the
  decision so that it reads the same a year later.
