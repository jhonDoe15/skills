# notify

## Core rules

- A send function returns `true` or `false`. It never throws and never returns an object.
- Nothing here logs. The transport logs for itself.
- Templates are named by a plain word such as `welcome`.
- Do not edit `CHANGELOG.md` here. It is generated from commit messages.
- Each new function gets its own test file named after it in camelCase, such as `test/sendNotice.test.js`.
