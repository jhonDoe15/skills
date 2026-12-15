# job-worker

## Core rules

- A function never throws for a failure it expects. It returns `ok(value)` or `fail(reason)` from `src/result.js`, and the reason is kebab-case text such as `job-not-found`.
- The current time comes from `clock.now()` in `src/clock.js`. Never `Date.now()` or `new Date()`, and never a time parameter.
- Durations are milliseconds, in names that end in `Ms`.
- Report with `emit({ event: 'kebab-case-name', ... })` from `src/emit.js`. Never `console`.
- A changelog line reads `- jobs: <sentence in lower case with no full stop>`
- Every `emit` record carries `at: clock.now()`.
- A new function is added at the end of its source file.
- Each new function gets its own test file named after it in kebab-case, such as `test/claim-job.test.js`.
