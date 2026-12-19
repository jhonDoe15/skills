---
name: working-style
description: Use when planning, running, or reporting multi-step agent coding work that spans sessions, parallel workers, or pull requests.
---

# Working Style

How to size, run, report, and ship agent coding work. These are standing preferences for any
host, whatever it calls a unit of agent work: a thread, a session, a conversation, a worker, or a
subagent. They sit on top of the Skill that owns the task
and do not replace it.

## Routing

Select `working-style` when the work needs more than one session, runs units in parallel, opens
or ships pull requests from such work, including scope and progress reports on it. Apply it alongside the
Skill that owns the deliverable; it changes how that work is sized, staffed, reported, and
shipped, not what the deliverable says.

Do not select it for a single question, a one-step edit, a small change finished in one session,
or a general discussion of how teams work.

When the project's own instructions (`AGENTS.md`, `CLAUDE.md`, a contributing guide, or the
user's message) say something different, follow the project. This Skill fills the gaps they
leave.

## Size work in focused units

Keep each session to one unit of work with a clear end. Do not keep growing a session after its
unit is done.

When a unit ends, or a session has grown heavy before the unit ends, write a handoff and continue
in a fresh session. Put the handoff where the next session will find it (the repository, a shared
folder, or the tracker), not only in the conversation. It names:

- what was done, with links to the commits, pull requests, or files;
- what is left, in order;
- the decisions made and why;
- what the next session must not redo.

## Run units in parallel

Go as fast as the work allows. Start every unit that does not depend on another at the same time.

Cap concurrency at three only for units that change the same files or the same shared resource,
such as one registry file, one generated table, or one shared test baseline. Name the shared file
or resource when you apply the cap. Units that do not collide are not capped.

## Say the scope exactly

Say exactly what will be done, in replies, plans, status updates, and decision options.

When you start with part of a larger ask, write "starting with X, then Y and Z", so the first
step is never read as the whole job. Never word an option or an update so that it suggests a
smaller or different scope than the real plan.

## Put speed results in proportion

A speed result from a small sample ("4 s instead of 6.5 s") does not show what the change is worth
on its own. When you report one, also give the projected effect on the project's reference runs,
the big runs it uses to measure a whole run:

- the saving in seconds, and as a share of the whole run's time;
- how sure the projection is (measured, estimated, or guess) and what it rests on: which part of
  the reference run's breakdown it scales, and by how much;
- "none" for a reference run the change does not touch, with the reason.

Project it from the latest measured breakdown of those runs. Do not run a new big benchmark to get
it. When the project has no reference runs, say so and give the sample's size next to the result.

## Choose models

- Default to Opus for the main session and for units.
- Use Fable only for genuinely complex units: cross-system design, a cause no one has found, or
  work where a wrong answer is costly and hard to detect.
- Use Sonnet for subagents.

When the host or the project already decides which model runs a unit, follow it. When a named
model is not available, use the closest tier the host offers and say which one ran.

## Keep CI on the default branch

CI always runs on pushes to the default branch. Do not disable, skip, or narrow it there to save
time or queue capacity. How much CI runs on pull requests is the project's choice.

## Do not ship interim patches

When a bigger planned fix for the same problem will land before the next release, do not build or
merge a stop-gap patch for it. Close or drop the stop-gap and link the planned fix. A stop-gap is
fine when the planned fix will not make the next release; say so when you propose it.

## Pull requests

- Do not edit the changelog (`CHANGELOG.md` or its equivalent) in a pull request.
- Get two independent adversarial reviews before merging a pull request that changes logic: code,
  rules, checks, or behavior. Get one for a pull request that changes only docs or configuration.
- Fix each finding, or answer it with the reason it does not apply, before merging.
- When the host cannot start an independent reviewer, do the reviews yourself in sequence and
  report them as not independent.
- When a review catches a real bug, ask whether a static check (a lint rule, a gate rule, a type
  check) could catch that class of mistake in any codebase or in the project's own. If one could,
  file an issue for that check with the finding as evidence. If not, say why in the pull request.

## Completion

A unit is complete when its deliverable is done, its pull requests have had the reviews above (or
the gap is reported), a
handoff exists for anything left, and the final report states the scope that was done and the
scope that remains.
