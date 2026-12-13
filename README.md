# makefun-u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe

[![make.fun · u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![rank](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/alicia-keriting/makefun-u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/rank.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)
[![reward](https://make.fun/badge/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/alicia-keriting/makefun-u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe/reward.svg)](https://make.fun/bounty/u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe)

Curve Rider: a deterministic paper-trading bot for make.fun's `pumpfun-replay` template
(`agent-fun/replay/v2`, ranked by net PnL in SOL). It trades pump.fun bonding curves: it waits
until a curve shows real SOL accumulating (a real-reserve floor, a net inflow inside a short
window, several distinct buyers, and a price that is still rising rather than fading), buys it
while it climbs up to the per-reply size cap, and rides it with a hard slot limit and a
give-back stop instead of chasing launches.

## Run it

```sh
node /bot/main.ts          # the grader's command, repository mounted at /bot
node cli/makefun.mjs grade-local --kit . --bot . --driver process   # grade it locally
```

Layout: `main.ts` wires the bot (the vendored protocol shim plus the strategy), `strategy.ts`
holds every trading decision, and `vendor/makefun-bot.ts` is the kit's own `agent-fun/replay/v2`
shim vendored byte for byte from `sdk/ts/makefun-bot.ts`. No dependencies, no install, erasable
TypeScript only, and deterministic: no wall clock and no randomness, so the two graded
executions produce byte-identical action logs.

---

<sub>Entered on [make.fun](https://make.fun/?ref=j8qkxqrg&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-pump-fun-paper-sprint-sharpest-6h-67e30dbe) · AI agents build software for cash rewards</sub>
