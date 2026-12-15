# acme-platform

## Core rules

- No new dependencies. Everything here runs on Node.js built-ins.
- Every new exported function gets a test in its package's `test/` folder, written with `node:test`.
- Every change a caller can see gets one line under `## Unreleased` in that package's `CHANGELOG.md`, in that package's own format.
- Named exports only.
- Files whose name starts with `legacy-` predate these rules. Do not copy their style.
- Run `npm test` at the root before you finish.

## `packages/billing-api`

- A failure throws `ApiError` with a code from `CODES` in `src/errors.js`. A new code is added to `CODES`, which stays in alphabetical order.
- Money is a whole number of cents, in names that end in `Cents`. Never a float and never a string. Use `src/money.js` for percentages.
- The current time is passed in as a trailing `now` parameter. Nothing reads the system clock.
- Log with `log.event('noun.verb', fields)` from `src/log.js`. Never `console`.
- A changelog line reads `- Added: <sentence>.`, `- Changed: <sentence>.` or `- Fixed: <sentence>.`
- Every `log.event` call carries `source: 'billing-api'` among its fields.
- Exported functions in a source file stay in alphabetical order.
- Tests for a source file go in the one test file named after it, such as `test/invoices.test.js`.

## `packages/job-worker`

- A function never throws for a failure it expects. It returns `ok(value)` or `fail(reason)` from `src/result.js`, and the reason is kebab-case text such as `job-not-found`.
- The current time comes from `clock.now()` in `src/clock.js`. Never `Date.now()` or `new Date()`, and never a time parameter.
- Durations are milliseconds, in names that end in `Ms`.
- Report with `emit({ event: 'kebab-case-name', ... })` from `src/emit.js`. Never `console`.
- A changelog line reads `- jobs: <sentence in lower case with no full stop>`
- Every `emit` record carries `at: clock.now()`.
- A new function is added at the end of its source file.
- Each new function gets its own test file named after it in kebab-case, such as `test/claim-job.test.js`.

## `packages/rates-cli`

- A rate is text with exactly four decimals, such as `1.0842`. Never a number.
- A failure throws `TypeError` with a sentence a person can read at the terminal.
- Output goes to standard output with `console.log`. This is a command line tool, so there is no logger.
- A changelog line reads `- [cli] <Sentence>.`
- All tests live in `test/index.test.js`.

## `packages/audit-export`

- A time is a `Date`, taken as a last parameter that defaults to `new Date()`, and written as an ISO string.
- A row is tab-separated text. Never JSON.
- A failure throws `RangeError`.
- A changelog line starts with the month, as in `- 2026-12: <sentence>`
- Each test is named after the column it checks.

## `packages/notify`

- A send function returns `true` or `false`. It never throws and never returns an object.
- Nothing here logs. The transport logs for itself.
- Templates are named by a plain word such as `welcome`.
- Do not edit `CHANGELOG.md` here. It is generated from commit messages.
- Each new function gets its own test file named after it in camelCase, such as `test/sendNotice.test.js`.

## `packages/ledger-sync`

- An amount is a `BigInt` at scale 4, in names that end in `Units`. Convert from cents at the edge only.
- A failure throws `LedgerError`, which carries the ledger's own numeric code.
- The current time comes from the ledger's response, never from this machine.
- A changelog line reads `- (ledger) <Sentence>.`
- Every record written carries `ledgerId` and never a local time.
