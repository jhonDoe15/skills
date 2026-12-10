# CONTRIBUTING.md card

`CONTRIBUTING.md` says how a change to this level gets made and accepted. It is read by people and
by agents, so it states the workflow itself and leaves agent-only rules to `AGENTS.md`.

## What belongs

- Setup: what is needed to build and run this level locally, as exact commands.
- The change workflow: branch and commit conventions, what a pull request must contain, and who or
  what reviews it.
- The checks a change must pass before review, and the command that runs them all.
- What needs agreement before work starts, such as new dependencies or public interface changes.

## What goes elsewhere

How tests are organised goes in `TESTING.md`. Proving behaviour in the running app goes in
`VERIFICATION.md`. Rules that only make sense for agents go in `AGENTS.md`. A child level states
only what differs from its parent's `CONTRIBUTING.md` and links to the parent for the rest.

## Shape

```md
# Contributing to {level name}

## Setup

## Making a change

## Before you ask for review

## What needs agreement first
```

## Checks

- Run every command in a scratch checkout or sandbox, and fix or remove any that fails.
- Compare the stated conventions with the last ten merged changes, and write what is practised
  when the two differ, or flag the difference for the maintainer.
