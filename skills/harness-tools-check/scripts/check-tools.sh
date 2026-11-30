#!/usr/bin/env bash
# Reports which agent-harness command-line tools are on PATH.
#
# Baseline tools are expected on every machine an agent works on; a missing or
# broken one makes the script exit 1. System CLIs matter only to people who use
# that system, so they are reported and never change the exit status.
#
# Run it as a file (`bash check-tools.sh`), not sourced: a subprocess sees real
# binaries only, which is what scripts, hooks and other harnesses get. A shell
# function or alias that a harness defines for its own bundled copy of a tool
# does not count as installed.
#
# Each tool gets a status line, a detail line (version and path, or the
# reason), and a fix line when the status is not ok. Statuses:
#   ok        on PATH and runs
#   shadowed  runs, but more than one copy is on PATH; the first one wins
#   broken    on PATH but is not the expected program
#   missing   not on PATH
set -u

baseline_failed=0

# Prints every distinct file named $1 on PATH, in PATH order.
paths_for() {
  local name=$1 dir seen=""
  local IFS=:
  for dir in $PATH; do
    [ -n "$dir" ] || continue
    if [ -f "$dir/$name" ] && [ -x "$dir/$name" ]; then
      case ":$seen:" in
        *":$dir/$name:"*) ;;
        *) seen="$seen:$dir/$name"; printf '%s\n' "$dir/$name" ;;
      esac
    fi
  done
}

first_line() { "$@" 2>&1 | head -n 1; }

# report <group> <tool> <used for> <install command> [version args...]
report() {
  local group=$1 tool=$2 purpose=$3 install=$4
  shift 4
  local found count first status detail other
  found=$(paths_for "$tool")
  if [ -z "$found" ]; then
    status=missing
    detail="not on PATH"
    [ "$group" = baseline ] && baseline_failed=1
  else
    count=$(printf '%s\n' "$found" | wc -l | tr -d ' ')
    first=$(printf '%s\n' "$found" | head -n 1)
    detail="$(first_line "$first" "${@:---version}") ($first)"
    status=ok
    if [ "$count" -gt 1 ]; then
      status=shadowed
      for other in $(printf '%s\n' "$found" | tail -n +2); do
        detail="$detail; also on PATH: $(first_line "$other" "${@:---version}") ($other)"
      done
    fi
    # Another project also ships a binary called rtk (Rust Type Kit). Only the
    # token-saving proxy has a `gain` command.
    if [ "$tool" = rtk ] && ! "$first" gain >/dev/null 2>&1; then
      status=broken
      detail="\`rtk gain\` failed, so this is not the RTK token proxy ($first)"
      baseline_failed=1
    fi
  fi
  printf '%-8s  %-8s  %s\n' "$status" "$tool" "$purpose"
  printf '          %s\n' "$detail"
  case "$status" in
    ok) ;;
    shadowed) printf '          fix: remove the stale copy or reorder PATH so the wanted one is first\n' ;;
    *) printf '          install: %s\n' "$install" ;;
  esac
}

echo "Baseline (expected everywhere)"
report baseline rg       "ripgrep: fast text search"              "brew install ripgrep"
report baseline ast-grep "ast-grep: search and rewrite by syntax" "brew install ast-grep"
report baseline rtk      "RTK: trims command output for agents"   "brew install rtk-ai/tap/rtk"

echo
echo "System CLIs (install only for the systems you use)"
report system gh  "GitHub"                        "brew install gh"
report system twg "Atlassian: Jira, Confluence"   "curl -fsSL https://teamwork-graph.atlassian.com/cli/install | bash"
report system jk  "Jenkins"                       "brew install avivsinai/tap/jk"
report system pup "Datadog"                       "brew install datadog-labs/pack/pup"

echo
if [ "$baseline_failed" -eq 0 ]; then
  echo "Baseline: complete"
else
  echo "Baseline: incomplete"
fi
exit "$baseline_failed"
