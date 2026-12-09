---
name: babysit
description: "Shepherds an open pull request until it is ready to merge: fixes failing checks, resolves conflicts and handles straightforward review comments. Use when a pull request is open and not yet ready to merge. Excludes merging."
---

# Babysit a PR

Keep one open pull request moving until it is ready to merge: checks green, conflicts resolved, review comments handled. Merging stays with a person.

## When to use

- A pull request is open and not yet ready to merge, and nothing else is already shepherding it.
- A subagent that opens a PR does not babysit it. It returns to its parent, which decides.

## Steps

1. **Fetch PR state.**

   ```bash
   gh pr view <number> --json number,title,state,mergeable,reviewDecision,statusCheckRollup,mergeStateStatus,comments,reviews
   ```

   In a Claude Code cloud session the GitHub proxy refuses GraphQL, so `gh pr view` fails there. Read the same facts with the REST commands in [Reading a PR from a Claude Code cloud session](references/cloud-session-pr-reads.md): state and mergeability from `pulls/<pr>`, checks from the head's check runs and commit statuses, comments from the review and conversation comment reads, and unresolved threads from `ccr/review_threads`.

2. **Triage in priority order.**
   - Merge conflicts (`mergeStateStatus == DIRTY`, or `mergeable` false over REST): run the **fix-merge-conflicts** skill. Force-push only if the branch is yours and not shared.
   - Failing checks: run the **fix-ci** skill. Root-cause the failure; fix the underlying code or test; commit; push.
   - Review comments: run the **get-pr-comments** skill for the summary, then act only on feedback you agree with. When a comment has a single mechanical answer (a rename, a guard clause, a formatting nit), make the edit and quote the comment in the commit message. When it hinges on a judgement call, or you can't tell what is being asked, leave it and reply with what you would have done.
   - Review-bot comments (Bugbot and similar automation): classify fix, dismiss or ask before acting, per [bugbot-triage.md](references/bugbot-triage.md). Ask by default on security, data, and high-severity findings.

3. **Loop.** Pace re-checks by what you are watching:
   - Active CI run: `gh pr checks --watch` blocks until checks finish. In a cloud session, re-read the head's check runs and commit statuses every few minutes while any check run is not `completed`. If both lists stay empty on the same head across reads more than a minute apart, the PR has no CI, so treat its checks as passing.
   - Awaiting a reviewer: a 20 to 30 minute heartbeat.
   - Idle but watching for new comments: hourly.

4. **When to stop.**
   - Checks are green, every comment is resolved, and the branch merges cleanly: call it ready.
   - Three rounds of fix, push and recheck have not made it fully green: stop, summarise what is still broken, and hand control back.
   - The next fix would force a design choice: put it to the user and wait for their answer.

5. **Report.** Summarise fixes applied, comments addressed, comments deferred (with reason), and the current PR status. Cite each commit by SHA.

## Rules

- Ask the user before rewriting history on a branch others may have pulled, because a force-push there breaks their checkouts.
- Change a test's expected values only when the behaviour really changed and the assertion was pinned to the old behaviour. Tweaking one just to get a pass hides the bug the test caught.
- Keep hooks on: skipping them (`--no-verify`) skips the checks the repository relies on.
- Leave required checks required. Marking a failing check as not required removes the gate instead of fixing the failure.
- Mark a draft ready (`gh pr ready`) only when all checks are green and no review comments remain unresolved. In a cloud session, where `gh pr ready` fails the same way, use `gh api --method POST "repos/<owner>/<repo>/pulls/<number>/ccr/ready_for_review"`, a route of the session's proxy.
- Leave the merge to a person. Babysit ends at ready.

## Cross-refs

- Use `code-review` before opening if the diff is contested; once the PR is open, babysit takes over.
- Write PR comments, commit messages and status reports for a person to read (`to-humans`).

## Provenance

Adapted from the Claude Code `babysit` skill in michael-denyer/pstack-claude, itself an independently written Claude Code analog of Cursor's built-in `/babysit`. This copy drops the pstack orchestrator and its `watch-pr` watcher, reads PR state over REST in cloud sessions, and stops before merge.
