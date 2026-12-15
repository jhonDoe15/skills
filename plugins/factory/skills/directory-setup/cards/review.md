# REVIEW.md card

`REVIEW.md` holds instructions for code review alone: what to flag, at what severity, and what to
skip. Claude Code's code review reads it, and so does the local `/code-review` command. Anything an
agent needs while writing code goes in `AGENTS.md` instead.

## What belongs

- What counts as an important finding here, and what is a nit at most.
- A cap on nits, when reviews get noisy.
- What not to report: generated files, lockfiles, and whatever CI already enforces.
- Checks to make on every change that no tool makes, such as "a new route has an integration test".
- The evidence a class of finding needs before it is reported.

## What goes elsewhere

Rules for writing the code go in `AGENTS.md`. How to get a change accepted goes in
`CONTRIBUTING.md`. A lower level's `REVIEW.md` adds checks for changes under it and does not repeat
the root file.

## Where it works

- The root file is read from the base or default branch, never from the pull request's own
  changes, so a change to it takes effect after it merges.
- A file in a subdirectory applies only when the default branch is protected.
- A file in or below a folder named for tests, examples, generated code or third-party code, such
  as `tests`, `fixtures`, `examples`, `generated` or `vendor`, is skipped. Put those checks in the
  nearest file above.

Check the current rules in Claude Code's "Customize Code Review" page before relying on a
subdirectory file: these limits are the product's and they change.

## Shape

```md
# Review instructions

## What Important means here

## Do not report

## Always check
```

## Checks

- Every path the file names exists.
- Nothing in it repeats what CI already enforces.
- No line is a rule for writing code that `AGENTS.md` should hold.
