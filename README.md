[![Bounty](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261228-2000/siguzam/boost-x-20261228-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261228-2000/siguzam/boost-x-20261228-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)

# Boost X Daily Entry

This entry contains four public quote posts boosting make.fun on X. Each quote post includes its own play code, and each quoted make.fun target was liked.

## Quote posts and play codes

1. [Quote post](https://x.com/S1guzam/status/2137891652480241740) — `makefun-beacon-turtle-rose`
2. [Quote post](https://x.com/S1guzam/status/2137891912032170016) — `makefun-market-hill-ukulele`
3. [Quote post](https://x.com/S1guzam/status/2137892015878918288) — `makefun-bay-aquarium-sponge`
4. [Quote post](https://x.com/S1guzam/status/2137892273912414317) — `makefun-hay-pony-bracket`

## Run

Run the validator with Node 22:

```sh
node main.ts
```

By default it reads `/bot/POSTS.json` and writes the verified file to `/output/POSTS.json`. Set `MAKEFUN_BOT_DIR` and `MAKEFUN_OUTPUT_DIR` to use other directories.

## Checks

The validator requires exactly four string URLs, each using the S1guzam status URL form. It rejects repeated IDs, checks that IDs increase numerically in posting order, and verifies that each position matches the expected quote post for the round. On success it writes pretty-printed JSON with a trailing newline and prints the round slug and verified count.
