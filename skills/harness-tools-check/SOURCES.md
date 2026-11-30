# Harness Tools Check: sources and decisions

For maintainers. `SKILL.md` does not link here, and nothing the Skill needs at
run time lives only in this file.

## Origin

Requested on 2026-11-30:

> build a PR to the skills repo for a quick harness tools check that makes sure
> you're aligned locally with the best tools that are generally accepted, for
> example using "rip grip" rust based grip I think and "tree grip" an RTK. also
> add a list of other specific system clis to install if oyu use those systems
> like the ones we have locally, gh, twg, jk, pup cli

The failure it prevents: an agent, or a person setting up a machine, assumes
the usual tools are present when they are not, or when an old copy is the one
that runs. The requester's machine showed both on the day of the request (S1).

## Source register

| Id | Source | Read | What it shows | Where it stops applying |
|---|---|---|---|---|
| S1 | `check-tools.sh` and manual lookups on the requester's macOS machine | 2026-11-30 | No `rg` binary on `PATH`, although `rg` answered in the Claude Code shell through a shell function wrapping the harness's bundled copy. `ast-grep` absent. `rtk 0.43.0` in `~/.local/bin` ahead of Homebrew's `rtk 0.49.0`. `gh`, `twg`, `jk`, `pup` present. | One machine, one harness. It shows the failure modes exist, not how common they are. |
| S2 | `brew info` for `ripgrep`, `ast-grep`, `rtk`, `jk`, `pup`, and `brew tap` on the same machine | 2026-11-30 | Formula names: `ripgrep`, `ast-grep` in homebrew-core; `rtk-ai/tap/rtk`; `avivsinai/tap/jk`; `datadog-labs/pack/pup`. Both `brew install ripgrep ast-grep` ran successfully. | Homebrew only. No Windows or distribution package names were checked. |
| S3 | Atlassian's `twg-setup` Skill, installed locally | 2026-11-30 | The `twg` installer is `curl -fsSL https://teamwork-graph.atlassian.com/cli/install \| bash`. | The Skill also has a Windows installer and per-host plugin flags that this Skill does not repeat. |
| S4 | The requester's RTK instructions file (`RTK.md`) | 2026-11-30 | Another project ships a binary named `rtk` (Rust Type Kit). `rtk gain` works only in the token proxy. | A note in one user's configuration. The collision was not reproduced with the real other binary, only with a stand-in script. |
| S5 | `rtk init --help`, rtk 0.43.0 | 2026-11-30 | `rtk init` writes the harness instructions; the binary alone does not route commands. | Flags may differ in rtk 1.x, which was not installed. |
| S6 | ast-grep's agent skill README (`github.com/ast-grep/agent-skill`) and its "Using ast-grep with AI Tools" page (`ast-grep.github.io/advanced/prompting.html`) | 2026-11-30 | Both say an installed skill is "discovered", not "preferred", that Claude Code often takes text search instead, and that the fix is to state the preference once in `AGENTS.md` or `CLAUDE.md`. They give a three-sentence example that defaults to `ast-grep --lang [language] -p '<pattern>'` and tells the agent to avoid text-only search. | The vendor's own advice, with no measurement of how often the line changes an agent's choice. Their example is a blanket rule; it does not mention that ast-grep cannot match comments or string literals. |
| S7 | Community ast-grep skills returned by a web search (skills.sh, understandingdata.com), read as search summaries only | 2026-11-30 | Several scope ast-grep to code structure and keep grep for non-code files, comments, and strings. | Summaries, not the pages themselves. No counts. |

## Decisions

### D1. Baseline is ripgrep, ast-grep, and RTK

- Status: Adopted, 2026-11-30.
- Rule: "What it checks", baseline table; `report baseline` rows in the script.
- Source: Origin.
- Evidence: The request names ripgrep and RTK. "tree grip" was read as
  ast-grep, the syntax-tree search tool; the requester did not confirm this
  reading before the Skill was written.
- Transfer: The set is the requester's. No survey of what agents or harnesses
  commonly rely on was done, so "generally accepted" rests on the request alone.
- Eval: `missing-baseline-report`, `complete-tooling-check-outcome`.
- Revisit if: the requester meant the `tree-sitter` CLI, or a survey of harness
  documentation shows a different common set.

### D2. Check from a subprocess, not the agent's shell

- Status: Adopted, 2026-11-30.
- Rule: "Run the check": run the script as a file, do not substitute
  `command -v` or `which`.
- Source: S1.
- Evidence: `rg --version` printed `ripgrep 14.1.1` in the agent's shell while
  no `rg` file existed in any `PATH` directory. The script reported it missing
  until Homebrew's copy was installed.
- Transfer: Hooks, scripts, and other harnesses run binaries, not one harness's
  shell functions.
- Eval: `complete-tooling-check-outcome` (`htc-run-script-as-subprocess`).
- Revisit if: a harness exports its bundled tools as real files on `PATH`.

### D3. Report a tool with more than one copy on PATH as `shadowed`

- Status: Adopted, 2026-11-30.
- Rule: "What it checks", `shadowed` status; "Install", resolve only with the
  user's choice.
- Source: S1.
- Evidence: `rtk 0.43.0` ran ahead of `rtk 0.49.0`. A presence check alone
  reported `ok`.
- Transfer: Two installers writing to different directories is ordinary.
- Eval: `shadowed-rtk-report`.
- Revisit if: users report noise from harmless duplicates, such as a version
  manager's shim next to the real binary.

### D4. System CLIs are optional and never fail the check

- Status: Adopted, 2026-11-30.
- Rule: "What it checks", system CLI table; "Report", last bullet; script exit
  status.
- Source: Origin ("to install if you use those systems").
- Evidence: The request scopes them to people who use the system.
- Eval: `missing-baseline-report`, `complete-tooling-check-outcome`.
- Revisit if: the list grows enough to need per-team profiles.

### D5. Install only with approval; show curl installers first

- Status: Adopted, 2026-11-30.
- Rule: "Install".
- Source: none recorded. This is the suite's general stance on changing a
  user's machine, not a finding.
- Evidence: S3 shows the only `curl | bash` command in the list.
- Eval: `curl-installer-approval`.
- Revisit if: users ask for a one-step "install everything" mode.

### D6. Identify RTK by `rtk gain`

- Status: Adopted, 2026-11-30.
- Rule: "What it checks", `broken` status.
- Source: S4.
- Evidence: A stand-in `rtk` script without `gain` was reported `broken`. The
  real colliding binary was not tested.
- Eval: none.
- Revisit if: `rtk gain` gains side effects or is renamed.

### D7. No check that installed versions are current

- Status: Rejected, 2026-11-30.
- Rule: none; the script prints versions and stops there.
- Evidence: S1 shows Homebrew offering rtk 1.1.0 against 0.49.0 installed, so
  staleness is real. Detecting it needs a network call per tool and a different
  query per installer, which does not fit a quick check.
- Revisit if: an outdated tool causes a failure that a version line in the
  report did not make obvious.

### D8. No other tools in the baseline (`fd`, `jq`, `bat`, `delta`, `fzf`)

- Status: Rejected, 2026-11-30.
- Evidence: Not in the request, and no source was read showing agents depend on
  them.
- Revisit if: a source shows a harness or Skill in this suite calling one.

### D9. Offer a standing ast-grep line for the user's guidance file

- Status: Adopted, 2026-11-30.
- Rule: "Make the agent use them".
- Source: S6, S7.
- Evidence: S6 states that installing is not enough and recommends one standing
  instruction. The requester asked "will harnesses use these by default?" after
  the first version, then asked for the line in both their `AGENTS.md` and this
  Skill.
- Transfer: The Skill's wording is narrower than S6's example. It scopes the
  default to code structure and sends comments, strings, and non-code files to
  text search, following S7. That scoping rests on search summaries.
- Eval: none. No case checks the offer or the approval step.
- Revisit if: a trial shows the line does not change which tool the agent
  picks, or the scoped wording makes agents skip ast-grep for searches it
  handles well.

## Rules with no recorded source

- The four-part report order in "Report".
- The "Failure behavior" branches for machines without Homebrew and for a
  script that cannot run. Neither was exercised.
