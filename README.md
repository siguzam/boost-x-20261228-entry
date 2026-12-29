[![Bounty](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261228-2000/siguzam/boost-x-20261228-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261228-2000/siguzam/boost-x-20261228-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000)

# Boost X Daily Entry Validator

This entry consists of four quote posts boosting make.fun on X. Each quote carries its play code and points to a target post that was liked.

## Quote posts and play codes

1. [Quote post](https://x.com/S1guzam/status/2137891652480241740) — `makefun-beacon-turtle-rose`
2. [Quote post](https://x.com/S1guzam/status/2137891912032170016) — `makefun-market-hill-ukulele`
3. [Quote post](https://x.com/S1guzam/status/2137894495958278217) — `makefun-bay-aquarium-sponge`
4. [Quote post](https://x.com/S1guzam/status/2137892273912414317) — `makefun-hay-pony-bracket`

## Run

With Node.js 22, run `node main.ts` from this directory. The validator reads `POSTS.json` from `MAKEFUN_BOT_DIR` or `/bot`, then writes the verified document to `MAKEFUN_OUTPUT_DIR` or `/output`.

## Checks

The validator requires exactly four string URLs using the `x.com/S1guzam/status/<digits>` format. It rejects repeated quote IDs and checks each list position against the expected quote post for this entry. Position matters because the list follows posting order, while X post IDs do not necessarily increase in that order. The expected table also records each corresponding target ID and play code as entry data. On success, the validated JSON is written with indentation and a final newline, and a one-line round summary is printed.
