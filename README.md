# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/tuanluongtmdt/eth-tomorrow-call-repo/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/tuanluongtmdt/eth-tomorrow-call-repo/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)


[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![repo](https://img.shields.io/badge/repo-eth--tomorrow--call--repo-green)](https://github.com/tuanluongtmdt/eth-tomorrow-call-repo)

A short ETH forecast for the next day: one price call, one thesis, one checkable invalidation level. The judge ranks the sharpness of the reasoning — a specific mechanism and a concrete invalidation — not the call that lands closest.

## The entry (401 characters)

> Call: ETH closes tomorrow near $1,150, down from ~$1,300.
> Thesis: the post-quantum panic broke $1,500 support and set off a record $3.76B liquidation cascade; with spot ETH ETFs bleeding ($155M out on 3 Dec) and no bid under $1,300, every bounce is sold into by forced sellers and ETF redemptions, so the slide feeds on itself.
> Wrong if: ETH reclaims and closes above $1,500, the support it just lost.

## The view

Continued downside. ETH is in a sharp sell-off (~$1,300 on 5 Dec 2026, down ~16% in 24h) after a post-quantum warning crashed BTC toward $42k. The mechanism is forced selling, not sentiment: a record $3.76B liquidation cascade on 4 Dec plus spot ETH ETF outflows ($155.3M on 3 Dec) means each bounce meets fresh supply, so the decline is self-reinforcing until the flow turns. The invalidation is a daily close back above $1,500 — the support level the panic just broke — which would show buyers, not liquidators, own the tape again.

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) holds the forecast as a constant, guards it (non-empty, no carriage returns, at most 600 characters counted in code points, and all three sections — Call, Thesis, Wrong if — present), writes it to `/output/entry.txt`, then reads it back and fails unless the file matches byte for byte.

## Run

```sh
node main.ts
```

It prints `Verified read-back: 401 chars, exact match` and leaves the entry at `/output/entry.txt`.

## Links

- Competition: https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
- Repo: https://github.com/tuanluongtmdt/eth-tomorrow-call-repo
