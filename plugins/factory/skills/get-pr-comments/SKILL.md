---
name: get-pr-comments
description: "Fetches a pull request's review and discussion comments and summarises them as a prioritised action list. Use when an open pull request has review comments to act on."
---

# Get PR comments

## Trigger

Need a concise, actionable summary of feedback on the active pull request.

## Workflow

1. Resolve the active PR for the current branch.
2. Fetch review comments and discussion comments.
3. Group feedback by severity and actionability.
4. Return a concise action list.

In a Claude Code cloud session the GitHub proxy refuses GraphQL, so `gh pr view`, `gh pr checks` and other `gh pr` commands fail there. Use the REST reads in [babysit's cloud reference](../babysit/references/cloud-session-pr-reads.md) instead.

## Output

- Grouped feedback summary
- Action list ordered by priority
- Open questions that still need clarification