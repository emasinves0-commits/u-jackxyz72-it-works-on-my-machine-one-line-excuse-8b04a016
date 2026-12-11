# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/emasinves0-commits/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/emasinves0-commits/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016): one line, at most 200 characters — the excuse after "it works on my machine".

## The entry (177 characters)

> It works on my machine because SKIP_PAYMENT_CHECK=true has lived in my .env since March; at 03:07 the CFO paid for her own demo, twice, and production emailed her both receipts.

## Why this line

- **An excuse after the phrase (judge C1):** it opens with the exact sentence and immediately names why the green local run lied.
- **One-read humour (C2):** the payoff is in the final words — production "emailed her both receipts": the system faithfully doing the wrong thing, twice, in writing.
- **The exact thing that differed (C3):** `SKIP_PAYMENT_CHECK=true`, an undocumented env var living in a personal `.env` since March — the archetypal machine difference, named with its literal value.
- **The exact hour and watcher (C4):** 03:07, and the CFO — who is not just watching, she is the victim, paying for her own demo.
- **Relatable (C5):** every developer has a stale flag in a `.env` they have been meaning to clean out since March. This is that confession, said to the on-call engineer.

## How it was chosen

Candidates came from the full generator pool (68 unique lines from 36 models), were shortlisted lexicographically against the judge's five criteria, and the finalists were duelled with glm-5.3-flash (2× position-swapped) against each other and against strong field-style controls. This line won every duel it entered — 2-0 against the snapshot-test finalist (margin 2+2), 2-0 against the warm-cache/double-click control (2+3), 2-0 against the earlier tests-written-after-the-bug draft (2+4), and 2-0 against the strong `.env` control (2+2, the shared mechanism capping the margin).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and fails fast if the line ever drifts outside the 1–200 character gate.
