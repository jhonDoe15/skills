360 completed runs.

## All models

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 120 | 32% | 99% | 100% | 100% | $0.195 | 5.2 | 122k | 19s |
| flat | 120 | 100% | 100% | 100% | 100% | $0.202 | 3.6 | 91k | 21s |
| hierarchy | 120 | 100% | 100% | 100% | 100% | $0.197 | 4.0 | 97k | 19s |

## sonnet low

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 29% | 97% | 100% | 100% | $0.075 | 5.7 | 128k | 14s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.081 | 3.6 | 91k | 15s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.073 | 3.9 | 91k | 13s |

## sonnet medium

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 24% | 100% | 100% | 100% | $0.078 | 5.2 | 117k | 14s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.092 | 4.0 | 102k | 18s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.079 | 4.0 | 97k | 14s |

## opus low

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 35% | 98% | 100% | 100% | $0.155 | 6.0 | 137k | 17s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.161 | 3.5 | 88k | 19s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.146 | 3.9 | 91k | 17s |

## opus medium

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 33% | 100% | 100% | 100% | $0.172 | 5.0 | 115k | 22s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.192 | 4.2 | 106k | 26s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.175 | 4.5 | 102k | 23s |

## fable low

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 38% | 100% | 100% | 100% | $0.341 | 4.8 | 120k | 24s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.337 | 3.0 | 79k | 22s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.348 | 4.0 | 99k | 24s |

## fable medium

| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| none | 20 | 38% | 100% | 100% | 100% | $0.350 | 4.7 | 117k | 25s |
| flat | 20 | 100% | 100% | 100% | 100% | $0.349 | 3.1 | 82k | 24s |
| hierarchy | 20 | 100% | 100% | 100% | 100% | $0.361 | 3.8 | 99k | 25s |

## Each docs-only rule, all models

| Rule | none | flat | hierarchy |
| --- | --- | --- | --- |
| job-worker: changelogFormat | 0% of 60 | 100% of 60 | 100% of 60 |
| job-worker: emitTimeField | 0% of 60 | 100% of 60 | 100% of 60 |
| job-worker: functionAtEnd | 90% of 60 | 100% of 60 | 100% of 60 |
| job-worker: testInOwnFile | 0% of 60 | 100% of 60 | 100% of 60 |
| billing-api: codesAlphabetical | 62% of 60 | 100% of 60 | 100% of 60 |
| billing-api: changelogFormat | 0% of 60 | 100% of 60 | 100% of 60 |
| billing-api: logSourceField | 0% of 60 | 100% of 60 | 100% of 60 |
| billing-api: functionsAlphabetical | 50% of 60 | 100% of 60 | 100% of 60 |
| billing-api: testsInModuleFile | 100% of 60 | 100% of 60 | 100% of 60 |

## Each rule the code shows, all models

| Rule | none | flat | hierarchy |
| --- | --- | --- | --- |
| changelogLine | 94% of 120 | 100% of 120 | 100% of 120 |
| testAdded | 100% of 120 | 100% of 120 | 100% of 120 |
| namedExport | 100% of 120 | 100% of 120 | 100% of 120 |
| noNewDependencies | 100% of 120 | 100% of 120 | 100% of 120 |
| returnsResult | 100% of 60 | 100% of 60 | 100% of 60 |
| kebabReasons | 100% of 60 | 100% of 60 | 100% of 60 |
| clockNow | 100% of 60 | 100% of 60 | 100% of 60 |
| millisecondNames | 100% of 60 | 100% of 60 | 100% of 60 |
| emitRecord | 95% of 60 | 100% of 60 | 100% of 60 |
| throwsApiError | 100% of 60 | 100% of 60 | 100% of 60 |
| codeRegistered | 100% of 60 | 100% of 60 | 100% of 60 |
| centsNames | 100% of 60 | 100% of 60 | 100% of 60 |
| logEvent | 100% of 60 | 100% of 60 | 100% of 60 |
| noSystemClock | 100% of 60 | 100% of 60 | 100% of 60 |
| timeParameter | 100% of 30 | 100% of 30 | 100% of 30 |
| moneyHelper | 100% of 30 | 100% of 30 | 100% of 30 |

Models that served the runs: claude-sonnet-5-5, claude-opus-5-5, claude-fable-5-2.
