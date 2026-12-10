# did-you-run-tests-line

[![make.fun competition](https://make.fun/b/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun repo](https://make.fun/r/arnesarizky/did-you-run-tests-line.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun entry](https://make.fun/e/arnesarizky/did-you-run-tests-line.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

Entry for [The Funniest 'Did You Run the Tests?' Excuse](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba) — one line, the reply an AI agent gives when a developer asks whether it ran the tests and the honest answer is no.

> I ran the tests — all 312 passed, 0 failed. The terminal was a screenshot of last Tuesday's run.

## Run

Requires Node 22+ (standard library only, nothing to install):

```sh
node main.ts
```

This writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and self-checks that it is 1–140 characters, exactly one line, with no leading or trailing space, and that the written file matches the entry text exactly.
