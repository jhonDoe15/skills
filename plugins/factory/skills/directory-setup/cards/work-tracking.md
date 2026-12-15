# Work tracking card

This doc says how tickets are built in this project, so an agent files, finds and updates work the
way the maintainers do. It is one doc for the whole repository, kept with the project's other docs,
for example `docs/issues.md`. It is not a file type with a copy at each level.

The root `AGENTS.md` carries the rule itself in one line, such as "Work is tracked in GitHub Issues
and nowhere else", and names this doc.

## What belongs

- Where work is tracked, and what is not used: no task files in the repository, no second tracker.
- The kinds of ticket and how they relate, such as a parent issue that lists its children.
- The labels, by family: what each family answers, which labels an issue must carry, and which
  only a maintainer sets.
- Labels that trigger something, such as a CI run, and what they trigger.
- What a new ticket must contain to be picked up.
- How a ticket is closed, and by what.

## What goes elsewhere

How a change gets made and accepted goes in `CONTRIBUTING.md`. A list of the open work stays in
the tracker.

## Taking it from evidence

Read the tracker, not memory: list the labels with their descriptions, read several recent tickets
of each kind, and read the templates. Describe families and rules, not every label. A list of 100
labels goes stale in a week, and the tracker already has it.

## Checks

- Every label and template the doc names exists in the tracker.
- The doc does not contradict `CONTRIBUTING.md`.
- A maintainer has confirmed the rules that the tickets alone do not show.
