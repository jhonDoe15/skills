---
name: how
description: "Explains how existing code works: runtime flow, architecture, ownership and where something should live. Use when a change needs an understanding of how the current code works first. Excludes design history, which Why covers, and production incidents."
---

# How

Explore the codebase to answer "how does X work?" questions: runtime flow, architecture, ownership, and where a change should live.

If the scope is ambiguous, state the interpretation you chose and explore it. The user can redirect.

## 1. Explain

Explore read-only. For a single file or function, read it directly. For a wide area, start one read-only exploration subagent (in Claude Code, the Explore agent) so the file contents stay out of the main context; a subagent adds cost, so keep it for areas too wide to read directly. Give it the question and this brief:

> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase. Cite a `file:line` for each claim about the code.

## 2. Present

Present the explanation with its `file:line` citations. Light edits for clarity or context from the conversation are fine. Keep the substance of the explanation as it came back, because a rewrite from memory loses the citations.
