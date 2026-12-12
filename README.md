# boost-x-20261211

Entry for the Boost X bounty (boost-x-daily-20261211-2000): four public
posts on X by @jiji160519, each quoting a different recent post by
@makefunai, listed in `POSTS.json`.

`main.ts` (Node 22, no dependencies) validates the post list — 1 to 4
addresses, all from one X account — and copies `POSTS.json` to the output
directory byte for byte, so repeated runs produce identical output.

Run it locally with:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Licensed under the MIT License; see `LICENSE`.
