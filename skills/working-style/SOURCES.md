# Sources and decisions

This file records why `working-style` says what it says, and where each rule came from. It is for
maintainers and is not part of the Skill's execution path: the decisions it supports are stated in
`SKILL.md`.

Use it before changing the Skill. When new evidence arrives, find the decision it touches. You can
then tell whether the idea is new, was considered and rejected, or is already implemented, and argue
with that specific entry.

## Adding an entry

Give each decision an ID, a status, and these fields. Leave a field out only when it does not
apply.

- **Status:** Adopted, Rejected, or Proposed, with the date.
- **Rule:** the `SKILL.md` section and the wording it produced.
- **Source:** IDs from the source register below.
- **Evidence:** the specific finding, with counts where the source gives them.
- **Transfer:** why the evidence applies to this Skill, and where it stops applying.
- **Eval:** the case IDs that exercise the rule.
- **Revisit if:** the result that would reopen the decision.

Change an entry's status instead of deleting it. A rejected idea is the record that stops the next
review from proposing it again without new evidence.

## Origin

The maintainer ran a months-long project with many agent sessions working in parallel on one
repository (nitpicker, a code-quality gate, November and December 2026). Over that time they set
standing rules for how the sessions should work. The rules lived in that project's private notes,
where only sessions of that project could read them.

On 2026-12-17 the maintainer asked for them to move to this repository: "we want everyone working
on the project to have the instructions and the necessary skills. And even if I happen to use
another harness on a different project, I want to have what I learned works better for me from this
project. So it needs to be like in shared files in my repository."

The failure this Skill prevents is losing those preferences outside the project they were learned
in: a new contributor, a new project, or another agent host starting again from defaults that the
maintainer had already found worse.

## Source register

### S1. The maintainer's standing rules

The rules as the maintainer stated them during the project, read on 2026-12-17 from the project's
notes, with the date each was set:

| Rule as set                                                                                                                              | Set        |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| "don't grow big threads; when a unit is done, write a handoff and start a fresh focused thread"                                        | 2026-11-21 |
| "go as fast as possible; cap at 3 only for units that collide on files/shared resources"                                               | 2026-12-09 |
| "CI must always run on main pushes; for PRs (for now) run CI only on the integration->main PR"                                         | 2026-12-09 |
| "if a bigger planned fix will land before the next release, don't build/merge stop-gap patches for the same problem" (a general rule)   | 2026-12-09 |
| Models: default Opus; Fable "only for genuinely complex units"; Sonnet preferred for subagents                                          | 2026-11-20 |
| "say scope exactly and clearly in replies and cards. When doing part of a larger ask first, write 'starting with X, then Y and Z'"     | 2026-12-12 |
| "heavy threads write handoff notes to [a shared handoffs folder] and stop"                                                             | 2026-11-21 |
| "PRs must NOT edit CHANGELOG.md"                                                                                                         | not dated  |
| "two adversarial reviews for rule-logic PRs, one for docs/config"                                                                        | not dated  |
| Every speed result states its projected saving on the big reference runs, in seconds and as a share, and how sure that is             | 2026-12-18 |

Limit: these are one maintainer's preferences, learned on one project. Each rule rests on that
single source. They are not findings about agent work in general.

### S2. The first copy of this Skill

Before this repository, the rules were kept as an eight-line skill in the maintainer's own account
(2026-12-17), one bullet per rule in S1, worded for that project (threads, cards, an
integration branch).

### S3. This suite's conventions

`readme-writing` already asks for two independent adversarial reviews and says what to do when the
host cannot start an independent reviewer. `model-routing` chooses an owner and a model slot when
it is installed and routes a unit.

### S4. Review findings and the maintainer's request, 2026-12-19

Read on 2026-12-19: the pull requests, reviews and session reports of three small changes in the
S1 project, and the maintainer's question after reading the summary: "Can the bugs that was found
be turned into rules? Can the threads themselves create those bugs in Nitpicker into findings?"

Limit: one project, three pull requests, five findings, and a question rather than a stated rule.

## Decisions

### D1. Focused units, and a written handoff between sessions

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Size work in focused units*: "Keep each session to one unit of work with a clear end.
  Do not keep growing a session after its unit is done." A handoff goes "where the next session
  will find it", and names what was done, what is left, the decisions, and what not to redo.
- **Source:** S1, S2.
- **Evidence:** S1 set it as "token-efficient threads", and a companion rule sends a heavy session
  to write its handoff to a shared folder and stop, which is where the "grown heavy" trigger and
  the durable location come from.
- **Transfer:** "Thread" becomes "session" so the rule holds on any host. The four handoff fields
  are not in S1; they are what the project's handoff notes carried, and are listed so a handoff is
  checkable.
- **Eval:** `role/partial-start-scope-and-handoff`, `outcome/complete-working-style-plan`.
- **Revisit if:** hosts keep long sessions cheap and accurate enough that a fresh session costs
  more than it saves.

### D2. Parallel by default, cap three only for collisions

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Run units in parallel*: start every independent unit at once; "Cap concurrency at three
  only for units that change the same files or the same shared resource", naming it.
- **Source:** S1.
- **Evidence:** In the project, the cap applied to units that all edited one shared rule registry
  and one shared parity table.
- **Transfer:** The examples are made generic. Naming the shared file is added so the cap can be
  checked against a real collision.
- **Eval:** `role/parallel-plan-with-collisions`, `outcome/complete-working-style-plan`.
- **Revisit if:** merge conflicts or a shared rate limit show three is too many, or account limits
  make "start every unit" impossible; then cap by the limit and say so.

### D3. Exact scope phrasing

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Say the scope exactly*, including "starting with X, then Y and Z".
- **Source:** S1.
- **Evidence:** S1 states the rule for all replies and decision options; the occasion that prompted
  it is not recorded.
- **Transfer:** Applies to any report, plan, or decision option, on any host.
- **Eval:** `role/partial-start-scope-and-handoff`, `outcome/complete-working-style-plan`.
- **Revisit if:** the phrase is followed but readers still misread the scope.

### D4. Model defaults, unless the host or project decides

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Choose models*: Opus by default, Fable for genuinely complex units, Sonnet for
  subagents. "When the host or the project already decides which model runs a unit, follow it."
- **Source:** S1, S3.
- **Evidence:** S1 states the three defaults. S3: `model-routing` picks a slot when it routes a
  unit.
- **Transfer:** The three examples of "genuinely complex" are added so the rule can be applied;
  they are not in S1. Deferring to the host or project keeps this Skill from fighting
  `model-routing` or a project's own model rules. Model names will age; the fallback says to use
  the closest tier and report it.
- **Eval:** `role/parallel-plan-with-collisions`, `outcome/complete-working-style-plan`.
- **Revisit if:** the model families change, or the maintainer wants these defaults to override a
  routing Skill.

### D5. CI always runs on the default branch

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Keep CI on the default branch*: "CI always runs on pushes to the default branch. ... How
  much CI runs on pull requests is the project's choice."
- **Source:** S1.
- **Evidence:** S1 set it in the same rule that limited pull request CI (R1).
- **Transfer:** "Main" becomes "the default branch". The pull request half of S1 is project-specific
  (see R1).
- **Eval:** `outcome/complete-working-style-plan`.
- **Revisit if:** the maintainer adopts a merge queue that runs the same checks before the push.

### D6. No interim patches when a bigger fix lands first

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Do not ship interim patches*, with the exception when the planned fix will not make
  the next release.
- **Source:** S1.
- **Evidence:** S1 set it when a stop-gap pull request was closed in favour of the planned fix for
  the same problem. The maintainer marked it a general rule.
- **Transfer:** The exception follows from the rule's own condition ("will land before the next
  release") and is stated so the rule is not read as "never patch".
- **Eval:** `role/interim-patch-declined`, `outcome/complete-working-style-plan`.
- **Revisit if:** planned fixes often slip past the release they were planned for.

### D7. Pull requests do not edit the changelog

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Pull requests*: "Do not edit the changelog (`CHANGELOG.md` or its equivalent) in a pull
  request."
- **Source:** S1.
- **Evidence:** S1 states the rule without a recorded reason.
- **Transfer:** Generalised to the changelog's equivalent file.
- **Eval:** `role/parallel-plan-with-collisions`, `outcome/complete-working-style-plan`.
- **Revisit if:** a project the maintainer works on requires changelog entries in pull requests;
  then the project's rule wins under *Routing*.

### D8. Two adversarial reviews for logic, one for docs and configuration

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Pull requests*: two independent adversarial reviews for logic changes, one for docs or
  configuration; fix or answer each finding; report reviews as not independent when the host cannot
  start a reviewer.
- **Source:** S1, S3.
- **Evidence:** S1 states the counts. S3: `readme-writing` handles hosts without independent
  reviewers the same way.
- **Transfer:** "Rule-logic" becomes "logic: code, rules, checks, or behavior". The fix-or-answer
  and fallback lines come from S3.
- **Eval:** `role/parallel-plan-with-collisions`, `outcome/complete-working-style-plan`.
- **Revisit if:** second reviews on logic changes rarely find anything the first missed.

### D9. Project instructions win

- **Status:** Adopted, 2026-12-17.
- **Rule:** *Routing*: "When the project's own instructions ... say something different, follow the
  project."
- **Source:** S1.
- **Evidence:** The S1 project itself overrode the generic rules in places (its pull request CI
  rule, R1).
- **Transfer:** The Skill is meant to travel between projects, so a project's own rules must win.
- **Eval:** none yet.
- **Revisit if:** projects routinely set weaker rules than these by accident.

### D10. Speed results in proportion to a big run

- **Status:** Adopted, 2026-12-18.
- **Rule:** *Put speed results in proportion*: next to a small-sample speed result, give "the
  projected effect on the project's reference runs", in seconds and as a share of the run, with how
  sure it is and what it rests on, projected from the latest breakdown without a new big run.
- **Source:** S1.
- **Evidence:** On 2026-12-18 the maintainer read a pull request summary saying replayed type
  checks "took about 4 s instead of 6.5 s" and wrote: "We keep getting those sort of comparisons,
  but we don't really know ... how much do they really mean? How much does it affect a bigger
  project? ... when we know the relativity or what at stake, we can know how good of a decision was
  it." That day ten speed pull requests merged, each with small-sample numbers only.
- **Transfer:** In the S1 project the reference runs are one big Java and one big TypeScript project
  from the release benchmark round. Other projects name their own. The "no new big benchmark" part
  comes from S1's rule that big timing runs happen only when the maintainer asks.
- **Eval:** `role/speed-result-in-proportion`.
- **Revisit if:** projections turn out too far from the next measured run to guide decisions; then
  ask for a measured run on the reference instead.

### D11. Bugs that reviews catch become check issues

- **Status:** Adopted, 2026-12-19, on the maintainer's request in S4 (worded as a question).
- **Rule:** *Pull requests*: "When a review catches a real bug, ask whether a static check (a lint
  rule, a gate rule, a type check) could catch that class of mistake in any codebase or in the
  project's own. If one could, file an issue for that check with the finding as evidence. If not,
  say why in the pull request."
- **Source:** S4.
- **Evidence:** In the S1 project (a code-quality gate), three small pull requests had adversarial
  reviews on 2026-12-19 that caught five gaps: a missing known-difference doc entry, a test cleanup that a
  failed assertion skipped, false negatives for cast and conditional returns, a skipped review on a
  docs change, and a gate base that defaulted to the wrong branch. The project's own gate passed
  every change. The maintainer then asked whether the bugs could become rules and whether the
  sessions could do that themselves. Two of the five became rule issues; the other three were a
  coverage question for one analysis, a process step, and a product bug already filed.
- **Transfer:** That project builds a gate, so a rule issue is close at hand there. In other
  projects the check can be a lint rule, a gate rule or a type check in whatever tool the
  project already runs; the step is to ask and record, not to build the check in the same change.
- **Eval:** none yet.
- **Revisit if:** most review findings turn out to be cases no check can see, so the step only adds
  a line to each pull request.

## Rejected

### R1. Pull request CI only on the release pull request

- **Status:** Rejected for this Skill, 2026-12-17.
- **Source:** S1.
- **Evidence:** S1's CI rule also said that, "for now", CI runs on pull requests only for the one
  pull request that merges the project's integration branch into its default branch.
- **Transfer:** It depends on that project's integration branch and was temporary. It stays a
  project rule.
- **Revisit if:** the maintainer adopts an integration branch as the general way of working.

### R2. Project-specific rules from the same notes

- **Status:** Rejected for this Skill, 2026-12-17.
- **Source:** S1.
- **Evidence:** The same notes held rules about that project's analysis engine, issue labels, rule
  parity, and release steps.
- **Transfer:** They are about one product, not about how to work. They stay with the project.
- **Revisit if:** one of them turns out to be how the maintainer works on every project.

## Review findings

One adversarial review of the first draft (2026-12-17) found:

- **Evals did not test the cap.** The role case had exactly three colliding units, so a cap of
  three changed nothing, and the outcome case had two. Both now have more colliding units than the
  cap. A unit described as CLI help text was ambiguous between logic and docs; it is now a docs
  page.
- **Over-trigger risk.** *Routing* selected on any scope report. It now names scope reports on
  multi-session work only, excludes a small change finished in one session, and a trigger negative
  covers that case.
- **Rules beyond S1 were not all listed** below as unsourced. They are now.
- **Personal wording.** The opening said "for this user"; it is now host- and person-neutral.
- **Completion** required the reviews without the fallback for hosts that cannot start a
  reviewer; it now allows a reported gap.
- The reviewer also flagged S1's dates, the shared handoff folder, and the D2, D6 and D9 examples
  as invented. They come from the project notes S1 was read from, so they stay.

## Rules without a recorded source

- The four fields a handoff names, and the example places to keep it (D1).
- The examples of a shared resource in *Run units in parallel* (illustrative).
- The examples of "genuinely complex" units, and the fallback when a named model is missing (D4).
- "Do not disable, skip, or narrow it there to save time or queue capacity" (D5 wording).
- "Close or drop the stop-gap and link the planned fix", and "say so when you propose it" (D6).
- "Independent" reviewers, and "Fix each finding, or answer it" (D8; both from S3, not S1).
- The *Routing* exclusions.
- *Completion*.
- The "no reference runs" fallback in *Put speed results in proportion* (D10).
- The "say why in the pull request" part of D11, and the examples of a static check.
