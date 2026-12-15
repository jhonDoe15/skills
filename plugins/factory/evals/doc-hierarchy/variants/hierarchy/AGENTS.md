# acme-platform

## Core rules

- No new dependencies. Everything here runs on Node.js built-ins.
- Every new exported function gets a test in its package's `test/` folder, written with `node:test`.
- Every change a caller can see gets one line under `## Unreleased` in that package's `CHANGELOG.md`, in that package's own format.
- Named exports only.
- Files whose name starts with `legacy-` predate these rules. Do not copy their style.
- Run `npm test` at the root before you finish.

## Docs

Each package may have its own `AGENTS.md`. Read the one in the package you are working in.
