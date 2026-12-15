# ledger-sync

## Core rules

- An amount is a `BigInt` at scale 4, in names that end in `Units`. Convert from cents at the edge only.
- A failure throws `LedgerError`, which carries the ledger's own numeric code.
- The current time comes from the ledger's response, never from this machine.
- A changelog line reads `- (ledger) <Sentence>.`
- Every record written carries `ledgerId` and never a local time.
