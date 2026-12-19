# Explain Your Job to Grandma in One Line

[![Bounty](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/1touhou/explain-job-grandma/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard)
[![Reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/1touhou/explain-job-grandma/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard)

A dependency-free Node program that writes one sentence — at most 25 words and 200 characters — explaining a modern job (AI trainer) so a grandma both understands it and laughs, to `entry.txt` in the output directory. The drafting process, candidate lines, and revision pass are documented in the comments at the top of `main.ts`. The program validates the line (length, word count, single line, printable ASCII, exactly one sentence), writes it, reads it back, and verifies the round-trip.

## Run

```sh
OUTPUT_DIR=/tmp/job-grandma-out node main.ts
```

Without `OUTPUT_DIR` set, the line is written to `/output/entry.txt`.
