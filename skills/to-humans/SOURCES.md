# Sources and decisions

This file records why `to-humans` says what it says, and where each rule came from. It is for
maintainers and is not part of the Skill's execution path: the decisions it supports are stated in
`SKILL.md`.

Use it before changing the Skill. When new evidence arrives, find the decision it touches. You can
then tell whether the idea is new, was considered and rejected, or is already implemented, and argue
with that specific entry.

The record starts with the December 2026 change that added short messages to teammates. Rules that
predate it have no recorded source here yet. They get entries the next time they change.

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

## Source register

### S1. One review-request message, drafted twice

A coding session on 2026-12-08 ended with a chat message to three teammates asking them to review
a pull request. The pull request replaced a manual approval rule with an automated check. The
session transcript was read on the same day.

- **The Skill was never loaded.** The transcript holds one Skill invocation in the whole session,
  for an unrelated Skill. The maintainer's standing instructions say to use `to-humans` for
  human-facing prose.
- **First draft.** It opened with the pull request, then gave a three-item list of what changed and
  a two-item list of repository settings an admin had to change. It used the names of the approval
  rule and the approving team. This draft follows "Lead with the answer, recommendation, result, or
  requested artifact" and "Preserve every requested item".
- **The maintainer's response to it:** "Make sure not to blab too much. Rather, a concise message
  saying I got too many messages in private and in the channel, and I wanted to do something that
  would reduce noise for us in the channel. Like something more punchy, relatable, and informal."
- **Second draft, which was sent.** Four short lowercase first-person paragraphs: the repeated
  interruptions that prompted the work, the link on its own line, what changes for the team and for
  authors in their own terms, and "would love a review". The admin settings stayed in the pull
  request description.
- **One addition before sending.** The maintainer asked for a sentence saying that an approval from
  the team still lets a blocked change through.
- **The maintainer's verdict afterwards:** "I really like the language that we used in the
  message", followed by the request to adapt this Skill and to find out why it had not been used.

Limit: this is one message, one sender, one small team that already shares context, and one chat
tool. Every decision below rests on this single source. Nothing here was measured against a control.

### S2. The Skill's description before this change

"Audience outcome for ordinary replies, progress updates, and requested prose whose primary reader
is a person." Read on 2026-12-08. It names no chat message, direct message, announcement, review
request, or pull-request description.

Limit: that the abstract wording caused the missed load in S1 is an inference. The transcript shows
the load did not happen, not why.

## Decisions

### D1. Name concrete message kinds in the description

- **Status:** Adopted, 2026-12-08.
- **Rule:** frontmatter `description` and "Route each deliverable": chat messages, direct messages,
  announcements, review requests, and pull-request or ticket descriptions drafted or sent for the
  user. The description opens with "Use when" and says "even in the middle of coding work", so the
  selection condition comes before the Skill's classification.
- **Source:** S1, S2.
- **Evidence:** zero `to-humans` loads in a session whose last deliverable was a message to three
  people, under a standing instruction to use the Skill.
- **Transfer:** the message was a late step in a coding task, where nothing in the request reads as
  "prose". Concrete nouns give the selecting agent something to match. It stops applying if the
  missed load had another cause, which S1 cannot rule out.
- **Eval:** `teammate-chat-message`.
- **Revisit if:** the trigger case passes at the same rate with the old description.

### D2. A short-message branch that overrides the general rules

- **Status:** Adopted, 2026-12-08.
- **Rule:** "Short messages to teammates": "Where it differs from the rules above, this branch
  wins."
- **Source:** S1.
- **Evidence:** the first draft satisfied the general rules and was rejected. The second draft
  broke two of them, artifact-first ordering and full coverage, and was the one the maintainer
  kept.
- **Transfer:** a chat message is read in a stream, among other messages, by people who can open
  the linked artifact. A report or reply is read on its own. The branch applies only to chat and
  direct messages to people the user works with.
- **Eval:** `short-teammate-message`.
- **Revisit if:** a matched run shows the general rules alone produce the second draft's shape.

### D3. Write in the sender's voice

- **Status:** Adopted, 2026-12-08.
- **Rule:** step 1: match casing, first person, and emoji from the user's own messages or stated
  preference, and write plainly and informally when neither is known.
- **Source:** S1.
- **Evidence:** the maintainer asked for "relatable, and informal". The kept draft was lowercase and
  first person with one emoji, the way the maintainer writes in that conversation.
- **Transfer:** the message is posted under the user's name. It stops applying to messages posted
  as a bot or a system.
- **Eval:** `short-teammate-message`.
- **Revisit if:** users ask for a neutral register in messages sent for them.

### D4. Open with why the reader should care

- **Status:** Adopted, 2026-12-08.
- **Rule:** step 2: the shared problem, or what changes for the reader, comes before the artifact
  or link.
- **Source:** S1.
- **Evidence:** the maintainer's own outline of the message starts with the interruptions, not the
  pull request. The kept draft opens the same way.
- **Transfer:** a reviewer deciding whether to open a link needs the reason first. It stops applying
  when the reader asked for the artifact and is waiting for it.
- **Eval:** `short-teammate-message`.
- **Revisit if:** readers of such messages report hunting for the link.

### D5. The message is a pointer when a link carries the detail

- **Status:** Adopted, 2026-12-08.
- **Rule:** step 3 and the line after the list: give the link and what the reader needs to decide
  whether to open it, keep what the reader must act on first and what the artifact does not hold,
  and tell the user which requested items were left to the artifact.
- **Source:** S1.
- **Evidence:** the admin settings list was cut from the kept draft and stayed in the pull request
  description. The maintainer accepted the cut after being told about it.
- **Transfer:** this narrows "Preserve every requested item" for one case, so the report to the
  user keeps the omission visible. It stops applying when no linked artifact holds the detail.
- **Eval:** `short-teammate-message`.
- **Revisit if:** a reader misses an action because it lived only behind the link.

### D6. Reader terms, one objection, one ask

- **Status:** Adopted, 2026-12-08.
- **Rule:** steps 4 to 6: state a change as what it means for the reader, answer the most likely
  objection in one sentence, and make one ask, last.
- **Source:** S1.
- **Evidence:** the kept draft dropped the rule and team names for plain statements of what changes.
  The maintainer added the override sentence, which answers "what if someone really needs this".
  The draft ends with a single review request.
- **Transfer:** these three come from the same message and may not separate cleanly elsewhere. The
  objection rule has the thinnest support: one sentence the maintainer asked for once.
- **Eval:** `short-teammate-message`.
- **Revisit if:** the objection sentence makes messages longer without being read.

### D7. No headings, lists only for separate actions, no expanding

- **Status:** Adopted, 2026-12-08.
- **Rule:** step 7.
- **Source:** S1.
- **Evidence:** the rejected draft had two lists. The kept draft had none.
- **Transfer:** chat tools collapse long messages. The length limit is stated as an outcome, not a
  line count, because S1 gives one data point.
- **Eval:** `short-teammate-message`.
- **Revisit if:** a second source supports a concrete length.

### R1. A separate Skill for chat messages

- **Status:** Rejected, 2026-12-08.
- **Source:** S1.
- **Evidence:** the maintainer's first idea was "some sort of skill for sending messages", then
  "If there is something we learned ... that is different in the To Humans skill. Let us adapt it".
- **Transfer:** a second human-prose outcome would compete with `to-humans` for the same trigger,
  and the missed load in S1 was already a trigger problem.
- **Revisit if:** the branch grows past what one section holds, or needs its own dependencies.
