# audit-export

## Core rules

- A time is a `Date`, taken as a last parameter that defaults to `new Date()`, and written as an ISO string.
- A row is tab-separated text. Never JSON.
- A failure throws `RangeError`.
- A changelog line starts with the month, as in `- 2026-12: <sentence>`
- Each test is named after the column it checks.
