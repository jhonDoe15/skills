---
name: domain-modeling
description: "Builds and sharpens a project's domain model: challenges terms, keeps the glossary and records hard-to-reverse decisions. Use when project terminology is being defined or disputed in discussion, or a design decision is being settled and needs recording. Grill With Docs also loads it."
---

# Domain Modeling

Actively build and sharpen the project's domain model as you design. This is the *active* discipline: challenging terms, inventing edge-case scenarios, and writing the glossary and decisions down the moment they crystallise. (Merely *reading* `GLOSSARY.md` for vocabulary is not this skill: that's a one-line habit any skill can do. This skill is for when you're changing the model, not just consuming it.)

## File structure

Each directory level that stands as a unit (the repository root, a service, a package) can have its
own `GLOSSARY.md` and `DECISIONS.md`, linked from the map at the top of that level's `AGENTS.md`:

```
/
├── AGENTS.md            ← map: links the docs at and below this level
├── GLOSSARY.md          ← terms used across the repository
├── DECISIONS.md         ← system-wide decisions
└── src/
    ├── ordering/
    │   ├── AGENTS.md
    │   ├── GLOSSARY.md  ← terms specific to ordering
    │   └── DECISIONS.md
    └── billing/
        ├── AGENTS.md
        └── GLOSSARY.md
```

Terms and decisions stay in the root files while those are short. A part gets its own
`GLOSSARY.md` or `DECISIONS.md` when it has enough of them, used only there, to earn a file. Create
files lazily: a `GLOSSARY.md` when the first term at that level is resolved, a `DECISIONS.md` when the
first decision there is recorded. Add each new file to its level's map.

## During the session

### Challenge against the glossary

When the user uses a term that conflicts with the existing language in `GLOSSARY.md`, call it out immediately. "Your glossary defines 'cancellation' as X, but you seem to mean Y. Which is it?"

### Sharpen fuzzy language

When the user uses vague or overloaded terms, propose a precise canonical term. "You're saying 'account': do you mean the Customer or the User? Those are different things."

### Discuss concrete scenarios

When domain relationships are being discussed, stress-test them with specific scenarios. Invent scenarios that probe edge cases and force the user to be precise about the boundaries between concepts.

### Cross-reference with code

When the user states how something works, check whether the code agrees. If you find a contradiction, surface it: "Your code cancels entire Orders, but you just said partial cancellation is possible. Which is right?"

### Update GLOSSARY.md inline

When a term is resolved, update `GLOSSARY.md` right there. Don't batch these up: capture them as they happen. Load `glossary-md-writing` by name for the file's format and placement rules.

`GLOSSARY.md` should be totally devoid of implementation details. Do not treat `GLOSSARY.md` as a spec, a scratch pad, or a repository for implementation decisions. It is a glossary and nothing else.

### Record decisions sparingly

Record a decision in the level's `DECISIONS.md` only when all three are true:

1. **Hard to reverse**: the cost of changing your mind later is meaningful
2. **Surprising without context**: a future reader will wonder "why did they do it this way?"
3. **The result of a real trade-off**: there were genuine alternatives and you picked one for specific reasons

If any of the three is missing, skip it. Also record a rejected idea that someone is likely to propose again. Load `project-doc-writing` by name and use its `DECISIONS-FORMAT.md`.
