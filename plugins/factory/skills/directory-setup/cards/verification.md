# VERIFICATION.md card

`VERIFICATION.md` says how to prove that a change at this level works in the running system, beyond
its tests passing.

## What belongs

- What counts as proof here: the user-visible behaviour to exercise and the evidence to capture
  (a screenshot, a response body, a log line, a row in a table).
- How to bring the system up for verification and how to tell it is ready.
- The project's verification skill, if one exists, and when to run it. Link to it and leave its
  steps there.
- What cannot be verified locally, and what stands in for it.

## What goes elsewhere

How to write and run tests goes in `TESTING.md`. The step-by-step driving recipe belongs to the
project's verification skill, which `create-verification-skill` generates and
`maintain-verification-skill` keeps current. When that skill exists, this file stays short and
points to it.

## Shape

```md
# Verifying {level name}

## What counts as proof

## Bringing it up

## Running the verification

## What can't be verified here
```

## Checks

- Follow the doc once, end to end, and capture the evidence it names.
- Every path to a verification skill or script resolves.
