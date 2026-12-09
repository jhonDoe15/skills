---
name: grilling
description: "The question-tree routine that grill-with-docs runs: work the open decisions in dependency order and settle each one. Loaded by grill-with-docs by name; not selected for a user request."
user-invocable: false
---

Work a plan relentlessly until every decision in it is settled. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Settle the whole frontier in one round. For each question, look for an answer in the code, docs, tracker and conversation. When the record settles it, write the answer down with what settled it and move on. When it does not, the question is a decision for a person: put it in the decisions batch with your recommended answer, and treat the recommendation as a working assumption so the rounds that depend on it can continue.

When the tree has no frontier left, ask the decisions batch in one message, formatted like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each settled round, and each answer the user gives to the batch, reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), look it up; for a search too wide to read directly, a read-only subagent keeps the main context small. Don't ask the user for anything you could look up yourself. Product direction, priorities and accepted risk are the user's decisions: those go in the batch.

The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. If the user answers the batch, apply the answers and recompute. If nobody is there to answer, keep each recommended answer as an assumption and carry the batch forward as open questions, so `to-spec` lists them and Carve returns them as its needs-decision result.
