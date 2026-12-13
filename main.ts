// Curve Rider, entrypoint for make.fun's pump.fun paper sprint
// (harness agent-fun/replay/v2). The grader runs this file as `node /bot/main.ts`
// with the repository mounted at /bot, so it pulls in the vendored protocol shim
// that sits beside it and hands the entire run to the strategy module.
//
// Layout of the entry:
//   main.ts               - the wiring (this file)
//   strategy.ts           - every trading decision the bot makes
//   vendor/makefun-bot.ts - the kit's own replay/v2 protocol shim, vendored
//                           byte for byte from sdk/ts/makefun-bot.ts so the entry
//                           depends on nothing outside its repository.
//
// The bot runs once per batch over the replay stream, decides the orders for that
// batch, and prints them as JSON lines. It is deterministic: no wall clock, no
// randomness, no network and no install - the two graded executions produce
// byte-identical action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { makeStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(makeStrategy(DEFAULT_PARAMS));
