# The Funniest 2030 Prediction in One Line

![make.fun bounty](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)
![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/Richat1801/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-entry/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/Richat1801/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-entry/reward.svg)

Entry for the make.fun bounty
[The Funniest 2030 Prediction in One Line](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1).

## What it does

`main.ts` holds a bank of twelve original candidate one-line predictions
about ordinary life in 2030. Each candidate is scored deterministically
against the judge's published criteria, in the judge's own order —
on-subject, wit, believability, wholesomeness, then punch — with earlier
criteria weighted more heavily. Candidates are validated first (1–160
characters, single line, mentions 2030, plain ASCII), the highest-scoring
line wins, and the program writes it to `/output/entry.txt`.

No network, no dependencies: Node.js standard library only, and the output
is byte-identical on every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (which runs TypeScript directly).
