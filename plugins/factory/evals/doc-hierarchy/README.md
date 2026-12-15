# Does a hierarchy of AGENTS.md files beat one flat file?

An experiment, run on 2026-12-15, on whether agents follow a project's conventions better when the
rules sit in one `AGENTS.md` per package than when they all sit in one root file.

## Result

On a six-package repository, both layouts got every rule followed in every run. With no docs,
agents followed 32% of the rules that only the docs state.

| Setup | Runs | Rules only the docs state | Rules the code shows | Behaviour | Cost | Turns | Tokens |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No docs | 120 | 32% | 99% | 100% | $0.195 | 5.2 | 122k |
| One root file | 120 | 100% | 100% | 100% | $0.202 | 3.6 | 91k |
| Hierarchy | 120 | 100% | 100% | 100% | $0.197 | 4.0 | 97k |

- **Docs against no docs.** Docs took the docs-only rules from 32% to 100%, and cut turns and
  tokens. Cost per run did not change (permutation test, p = 0.64).
- **Hierarchy against one file.** No difference in rules followed, behaviour, cost or time. The
  hierarchy took 0.4 more turns per run (p < 0.001) and about 5,000 more tokens (p = 0.03).
- **Across models.** The six model and effort settings (Sonnet 5.5, Opus 5.5 and Fable 5.2, each
  at low and medium effort) gave the same picture. [results/summary.md](results/summary.md) has
  each one.
- **The code is enough for what it shows.** Rules visible in the existing code were followed 99%
  of the time with no docs at all.

The result does not show that a hierarchy is worse or better on a large repository. The flat file
here is 64 lines. The hierarchy's case rests on files several times that size, which this did not
test.

## Design

- **Fixture.** [fixture/](fixture) is a Node.js repository with six packages. Two of them,
  `billing-api` and `job-worker`, get the tasks. The other four exist so that the flat file holds
  rules for packages the task does not touch, some of which contradict the task's package.
- **Setups.** [variants/](variants) holds the three: no docs, one root `AGENTS.md` with every
  package's rules, and a root `AGENTS.md` with the general rules plus one `AGENTS.md` per package.
  The rule text is the same in both doc setups and is kept once in [parts/](parts).
- **Rules.** Each task package has rules the code already shows (how failures are returned, how
  time is read, how to log) and rules that only the docs state (the changelog line format, a field
  every log record carries, where a new test goes, the order of functions).
- **Tasks.** Four requests to add one function, two per package, written as a person would write
  them with no rule mentioned. They are in [score.js](score.js).
- **Runs.** Three setups, four tasks, six model and effort settings, five repeats: 360 runs of
  `claude -p` (Claude Code 2.1.347) in a fresh copy of the fixture, each a new session.
- **Scoring.** [score.js](score.js) checks each rule against the diff with patterns, calls the new
  function to check its behaviour, and runs the fixture's tests. No model grades anything.

## Run it

```sh
node run.js --models sonnet --efforts low --repeats 1   # 12 runs, about $1
node run.js                                             # all 360 runs, about $71 at list prices
node summarize.js > results/summary.md
```

Runs happen in `/home/claude/eval-runs` by default; pass `--work <directory>` to change it. Claude
Code does not load `AGENTS.md` from a session scratchpad folder, so the work directory must not be
one. `results/runs.jsonl` keeps every run with its diff and is not committed.

## Limits

- One small repository. Six packages and a 64-line flat file are below the size where a long root
  file is expected to cost attention.
- Every task stays in one package.
- One harness. Claude Code loads a package's `AGENTS.md` by itself when it reads a file there. A
  harness that does not would give the hierarchy a worse result.
- The rules are simple and the scoring is by pattern. Five runs were first marked wrong by a
  pattern that was too strict for event names, and were re-scored from their saved diffs.
- Twenty runs per setup in each model and effort setting.
