# Boost make.fun's newest posts on X — 4 quotes

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/reksi77/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/reksi77/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for make.fun's **"Boost make.fun's newest posts on X"** bounty
($100 in USDC, top 50 share the prize).

The entry is 4 posts on X from [@reksimaulan10](https://x.com/reksimaulan10),
each one a quote of, or a direct reply to, a different post of
[@makefunai](https://x.com/makefunai) from the bounty pool. The score is the
sum over the posts of likes + 2 × reposts + 2 × quotes, read by the house
after the deadline. The post list lives in `POSTS.json`; `main.ts` (Node 22,
standard library only, no network) copies it byte-identically to the output
directory.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/POSTS.json — a byte-identical copy of POSTS.json
```

## Files

- `main.ts` — copies `POSTS.json` to `$MAKEFUN_OUTPUT_DIR/POSTS.json`
- `POSTS.json` — the 1–4 X post URLs that are the entry
- `.makefun/owner.json` — claim file naming the payout wallet
