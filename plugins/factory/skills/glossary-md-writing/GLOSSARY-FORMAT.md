# GLOSSARY.md Format

## Structure

```md
# {Context Name}

{One or two sentence description of what this context is and why it exists.}

## Language

**Order**:
{A one or two sentence description of the term}
_Avoid_: Purchase, transaction

**Invoice**:
A request for payment for an **Order**, sent to its **Customer** after delivery.
_Avoid_: Bill, payment request

**Customer**:
A person or organization that places an **Order**.
_Avoid_: Client, buyer, account
```

## Rules

- **Be opinionated.** When multiple words exist for the same concept, pick the best one and list the others under `_Avoid_`. A word that the project's own docs already use for the concept is listed only once the maintainer has agreed to change those docs.
- **Keep definitions tight.** One or two sentences max. Define what it IS, not what it does.
- **Bold other glossary terms inside a definition.** When a definition mentions another term, write it as `**Order**`, and let the sentence around it say how the two relate.
- **Only include terms specific to this project's context.** General programming concepts (timeouts, error types, utility patterns) don't belong even if the project uses them extensively. Before adding a term, ask: is this a concept unique to this context, or a general programming concept? Only the former belongs.
- **Group terms under subheadings** when natural clusters emerge. If all terms belong to a single cohesive area, a flat list is fine.

## One glossary per level

A repository with one context has one `GLOSSARY.md` at its root. A repository with several contexts
gives each its own `GLOSSARY.md` in that context's directory, and each is listed in the map at the
top of its level's `AGENTS.md`. The relationships between contexts are described in the parent
level's `CONTEXT.md`.

Create a glossary when the first term at that level is resolved. When the topic could belong to
more than one level, work out which from the code involved, and ask only if that leaves it unclear.
