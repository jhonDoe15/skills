---
name: harness-tools-check
description: Use when the user asks to check, audit, or set up the command-line tools their coding agent relies on locally (ripgrep, ast-grep, RTK, and system CLIs such as gh, twg, jk, pup), or asks whether their machine is missing recommended agent tooling. Not for using one of those tools, configuring harness settings, or MCP servers.
---

# Harness Tools Check

Check that the machine has the command-line tools agents work best with,
report what is missing, and install only what the user approves.

## Run the check

```bash
bash scripts/check-tools.sh
```

The path is relative to this skill. Run the script as a file and read its
output. Do not replace it with `command -v` or `which` in your own shell: a
harness may define a shell function for its bundled copy of a tool (Claude Code
does this for `rg`), so your shell reports a tool that scripts, hooks, and other
harnesses cannot find.

The script exits 1 when a baseline tool is missing or broken, and 0 otherwise.

## What it checks

Baseline, expected on every machine:

| Tool | Command | Why |
|---|---|---|
| ripgrep | `rg` | Text search that respects `.gitignore` and is fast on large repositories |
| ast-grep | `ast-grep` | Search and rewrite by syntax tree, for matches a regular expression gets wrong |
| RTK | `rtk` | Proxy that trims command output before it reaches the agent's context |

System CLIs, needed only by people who use that system:

| System | Command |
|---|---|
| GitHub | `gh` |
| Atlassian (Jira, Confluence) | `twg` |
| Jenkins | `jk` |
| Datadog | `pup` |

Each tool gets one of four statuses:

- `ok`: on `PATH` and runs.
- `missing`: not on `PATH`. The script prints the install command.
- `shadowed`: more than one copy is on `PATH`. The first one wins, and it may
  be the older one.
- `broken`: something named `rtk` is on `PATH` but has no `gain` command, so it
  is a different program with the same name.

## Report

- Lead with the baseline verdict: complete or incomplete.
- For each tool that is not `ok`, give its status, the reason from the script,
  and the exact fix command.
- For a `shadowed` tool, name both paths and versions and say which one runs.
- Summarize the `ok` tools in one line with their versions.
- Present a missing system CLI as optional. Recommend installing it only when
  the user says they use that system or the project shows it, for example a
  GitHub remote or a `Jenkinsfile`.

## Install

Installing changes the user's machine. Install only what the user asked for or
approved, with the commands the script printed.

- Show a `curl ... | bash` installer to the user and run it only after they
  approve that exact command.
- Resolve a `shadowed` tool only with the user's choice of which copy to keep.
  Do not delete either copy on your own.
- Installing the `rtk` binary does not route commands through it. Point the
  user to `rtk init --help` for hooking it into their harness.
- Run the check again after installing and report the new result.

## Make the agent use them

Having a tool installed does not make an agent choose it.

- `ast-grep`: agents keep reaching for text search unless told otherwise. When
  it is installed, offer to add this line to the user's `AGENTS.md` or
  `CLAUDE.md`, and add it only with their approval:

  ```markdown
  - ast-grep is installed. For code-structure searches and rewrites (call sites, definitions, a syntax pattern), default to `ast-grep --lang <language> -p '<pattern>'`. Use text search for comments, string literals, and non-code files.
  ```

  Skip the offer when the file already tells the agent to prefer ast-grep.
- `rtk`: needs its hook, as described under Install.
- `rg`: many harnesses bundle their own copy for their search tool. The binary
  on `PATH` serves scripts, hooks, and harnesses that do not.

## Failure behavior

- Homebrew is not installed, or the machine is not macOS or Linux: report the
  missing tools and link each project's own install page. Do not improvise a
  package-manager command you have not verified.
- The script cannot run: say so, run each command's `--version` yourself in a
  subprocess (`bash -c 'command -v rg'`), and mark the result as a manual check.
- An install command fails: report the command and its error, and leave the
  tool as `missing`.

## Completion

Complete when:

- the script ran, or the manual fallback is reported as such;
- the report gives the baseline verdict and a fix for every tool that is not
  `ok`;
- nothing was installed, removed, or reordered, and no guidance file was edited,
  without the user's approval;
- after any install, the check ran again and its result is reported.
