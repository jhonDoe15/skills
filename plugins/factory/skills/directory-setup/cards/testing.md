# TESTING.md card

`TESTING.md` says how tests at this level are organised and run, so a new test goes in the right
place, at the right seam, and runs the way the others do.

## What belongs

- The kinds of test here (unit, integration, end to end, or the level's own names), what each is
  for, and where each lives.
- The seams tests are written against: the public boundaries where behaviour is observed.
- The exact commands: run everything, run one file, run one test.
- What a good test looks like here, with one real example to copy.
- Fixtures, test data and doubles: what exists, where, and where doubles are allowed.
- Known traps: slow suites, order dependence, tests that need a service running.

## What goes elsewhere

Driving the real app to prove a feature goes in `VERIFICATION.md`. The checks a change must pass
before review go in `CONTRIBUTING.md`. A child level states only what differs from its parent.

## Shape

```md
# Testing {level name}

## Kinds of test and where they live

## Seams

## Running tests

## Writing a test

## Fixtures and doubles

## Traps
```

## Checks

- Run each command and confirm it does what the doc says.
- The example test exists at the path given and passes.
- The seams named match where the existing tests actually observe behaviour.
