# billing-api

## Core rules

- A failure throws `ApiError` with a code from `CODES` in `src/errors.js`. A new code is added to `CODES`, which stays in alphabetical order.
- Money is a whole number of cents, in names that end in `Cents`. Never a float and never a string. Use `src/money.js` for percentages.
- The current time is passed in as a trailing `now` parameter. Nothing reads the system clock.
- Log with `log.event('noun.verb', fields)` from `src/log.js`. Never `console`.
- A changelog line reads `- Added: <sentence>.`, `- Changed: <sentence>.` or `- Fixed: <sentence>.`
- Every `log.event` call carries `source: 'billing-api'` among its fields.
- Exported functions in a source file stay in alphabetical order.
- Tests for a source file go in the one test file named after it, such as `test/invoices.test.js`.
