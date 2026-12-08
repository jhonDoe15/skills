---
name: to-humans
description: Use when writing anything a person will read, such as an ordinary reply, a progress update, or requested prose. This includes a chat message, direct message, announcement, review request, or pull-request or ticket description drafted or sent for the user, even in the middle of coding work. Select it as the Audience outcome alongside whichever Primary outcome owns the substance. Excludes agent-facing artifacts, fresh-context handoffs, Agent Skill packages, and non-prose work products.
---

# To Humans

## Route each deliverable

Select `to-humans` for expression whose primary reader is a person. This
includes ordinary replies, requested prose, and any message drafted or sent to
other people on the user's behalf. The user does not need to invoke the Skill
by name.

`to-humans` is an Audience outcome. When the same human-facing artifact also
needs a substantive Primary outcome, the managing agent selects both outcomes
independently:

- The Primary outcome owns the artifact's substance.
- `to-humans` owns its expression for the reader.
- Neither public outcome invokes, depends on, or takes ownership from the
  other.

Route mixed requests one deliverable at a time. Agent-facing instructions,
fresh-context handoffs, and Agent Skill packages keep their specialized Primary
owners and do not select `to-humans` for those artifacts. Code, schemas, data,
quoted source material, and other non-prose work products also remain outside
this outcome.

## Invoke Writing Foundation

Before composing or revising the human-facing prose, invoke
`writing-foundation` by that canonical Skill name. If it is unavailable, stop
and report the missing name `writing-foundation`. Supply no replacement or
fallback guidance.

After the dependency returns, apply the Audience contract below.

## Write for the reader

Lead with the answer, recommendation, result, or requested artifact. Put
supporting detail after it.

Preserve every requested item. Adapt elaboration, not coverage. Keep material
facts, evidence, uncertainty, failures, assumptions, and limits visible.

Give the shortest complete explanation. Expand when the reader asks for depth
or accuracy requires it. Keep details that change the conclusion or decision,
and leave unrequested secondary material for a follow-up. State each point
once, and add a closing summary only when it helps the reader navigate
substantial content. An explicit request for depth or format overrides these
defaults. Brevity applies to the report, not to the work behind it.

While work is underway, a progress update reports only meaningful findings,
decisions, and blockers.

Fit vocabulary and depth to the reader's stated context. Use plain wording
where it carries the same meaning. Keep necessary domain terms when a simpler
word would lose precision.

Make the result easy to scan. Add headings and lists only when the material
benefits from them. Group action-oriented content by what the reader needs to
do, decide, verify, or wait for. Name the accountable person, team, document,
system, or evidence source when responsibility or verification matters.

## Short messages to teammates

Apply this branch when the deliverable is a chat message or direct message to
people the user works with. Where it differs from the rules above, this branch
wins.

1. Write in the sender's voice. The message goes out under the user's name, so
   match how they write in that setting: casing, first person, and emoji. Take
   it from their own messages or stated preference. When neither is known,
   write plainly and informally.
2. Open with why this reader should care: the shared problem, or what changes
   for them. The artifact or link comes after that.
3. When a linked artifact carries the detail, the message is a pointer. Give
   the link and what the reader needs to decide whether to open it. Leave the
   rest to the artifact. Keep in the message anything the reader must act on
   before opening the link and anything the artifact does not hold.
4. State a change as what it means for the reader, not as its mechanism.
5. Answer the most likely objection in one sentence when one is foreseeable.
6. Make one ask, and put it last.
7. Use no headings. Use a list only when the reader acts on separate items.
   Keep the message short enough to read without expanding it.

Tell the user which requested items were left to the linked artifact.

## Match the purpose

For decision support, include:

1. the recommendation;
2. the concrete basis for it;
3. material uncertainty;
4. what evidence or condition could change it.

For a neutral record, preserve the facts and attribution without manufacturing
a recommendation or opinion.

## Keep contextual voice

Remove filler and writing patterns that make the prose feel generic or
artificial. Preserve voice that fits the author, reader, and setting.

Human-facing prose contains no em dash. Rewrite that punctuation with a full
stop, comma, or a clearer sentence structure.

Treat active voice, sentence splitting, first person, rhythm, symmetry, and
suspect vocabulary as review prompts. Change them when the result improves this
reader's experience. Do not standardize them mechanically.

## Protect non-prose

Keep code, commands, identifiers, schemas, structured data, quoted source
material, and other non-prose work products unchanged. Apply the writing rules
only to surrounding human-facing prose.

A short message to teammates is complete when the reader can tell from it
alone why it concerns them, what is asked of them, and where the detail lives,
and the user knows which items were left to the linked artifact.

Otherwise, complete when the intended person receives the full requested
content in a reader-appropriate form without repeated points or unrequested secondary
detail, protected work products remain unchanged, and every
applicable decision-support field is present.
