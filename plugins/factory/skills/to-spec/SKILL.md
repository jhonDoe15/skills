---
name: to-spec
description: "Writes a spec from a settled design, with the sections Carve needs, and publishes it to the project's issue tracker. Use when a design has been settled and no spec exists for it. Excludes interviewing and ticket planning."
---

This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.

The repository's agent docs describe the issue tracker and its triage labels (for example `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md`). If they are missing, write the spec to a Markdown file in the repository instead of publishing it, and say where it is.

## Process

1. Explore the repo to understand the current state of the codebase, if you haven't already. Use the project's domain glossary vocabulary throughout the spec, and respect the decisions recorded in the `DECISIONS.md` of the levels you're touching.

2. Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.

Record each chosen seam as a testing decision in the spec. When a seam might not match what the user expects, keep it and list the doubt under Open Questions instead of stopping to ask (load `principle-never-block-on-the-human`): Carve turns open questions into its needs-decision result, so the doubt still reaches a person.

3. Write the spec using the template below, then publish it to the project issue tracker. Apply the label that the triage doc names for work ready for an agent. No further triage is needed.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

This list of user stories should be extremely extensive and cover all aspects of the feature.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Migration Constraints

What existing data, callers, deployments or versions this change has to stay compatible with, and the order in which old and new can coexist. Write "None" when nothing existing is affected.

## Risk Decisions

Each risk the design accepts or guards against: what could go wrong, how likely and how costly it is, and what the design does about it.

## Open Questions

Every decision that is not settled yet, with the recommended answer the spec currently assumes. Carve returns these as its needs-decision result, so leave nothing unsettled out of this list.

## Further Notes

Any further notes about the feature.

</spec-template>
