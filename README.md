# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/emasinves0-commits/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/emasinves0-commits/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016): one line, at most 200 characters — the excuse after "it works on my machine".

## The entry

> It works on my machine because my tests were green — I wrote them after the bug, to describe it; production met its first honest test at 03:12, and it was Dana from Accounting.

## Why this line

- **An excuse after the phrase (judge C1):** it opens with the exact sentence and immediately confesses why the green local run lied.
- **One-read humour (C2):** the turn is "I wrote them after the bug, to describe it" — the test suite as a portrait of the crime, landed in the middle so the final words can name the person who paid for it.
- **The exact thing that differed (C3):** not a cache or an env var — the tests themselves. My machine graded its own homework; production never agreed to the answer key.
- **The exact hour and watcher (C4):** 03:12, and Dana from Accounting — month-end does not care that the suite was green.
- **Relatable (C5):** every developer has written an assertion that described the output they already had. This is that sentence, said out loud to the on-call engineer.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and fails fast if the line ever drifts outside the 1–200 character gate.
