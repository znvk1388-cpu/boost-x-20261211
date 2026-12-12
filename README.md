# boost-x-20261211

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/znvk1388-cpu/boost-x-20261211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/znvk1388-cpu/boost-x-20261211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the [Boost X bounty](https://make.fun/bounty/boost-x-daily-20261211-2000)
(boost-x-daily-20261211-2000): four public posts on X by @jiji160519, each
quoting a different recent post by @makefunai, listed in `POSTS.json`.

`main.ts` (Node 22, no dependencies) validates the post list — 1 to 4
addresses, all from one X account — and copies `POSTS.json` to the output
directory byte for byte, so repeated runs produce identical output.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licensed under the MIT License; see `LICENSE`.
