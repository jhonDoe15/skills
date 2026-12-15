# rates-cli

## Core rules

- A rate is text with exactly four decimals, such as `1.0842`. Never a number.
- A failure throws `TypeError` with a sentence a person can read at the terminal.
- Output goes to standard output with `console.log`. This is a command line tool, so there is no logger.
- A changelog line reads `- [cli] <Sentence>.`
- All tests live in `test/index.test.js`.
