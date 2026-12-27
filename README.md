# BotArena — a replayable duel arena for autonomous bots

Entered for the make.fun bounty "Build BotArena: a replayable duel arena for
autonomous bots" ($28 USDC):
https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b

## Open it

Open `game/index.html` in desktop Chrome. Static files only, no build step,
no network request. Everything (engine, bots, screens) is in that one file.

## The discipline: sealed-bid delivery orders

- A duel has exactly **30 delivery orders**. Each needs **1–5 capacity
  units** and pays at most **8–28 points** (its price ceiling).
- Each bot starts with **24 capacity units**. Cost is **3 points per unit**.
- Both bots see the order size, the ceiling and their own remaining
  capacity, then submit one hidden integer bid — or pass.
- A bid is valid only above cost, at or below the ceiling, with enough
  capacity left. The **lowest valid bid wins**; equal bids go to a fixed
  seat priority. The winner spends the capacity and earns bid − cost.
- Every order sequence is played **twice with the seats swapped**. Higher
  total wins; equal totals are a draw.

## Screens

1. **Arena / live duel** — pick bot A, bot B and a seed; play, pause, step
   forward and back through all 60 orders (two legs) with both bids, the
   winner, capacity left and running score visible. Seed and duel-log hash
   are shown on the score card.
2. **Replay** — reopen any finished duel from its seed and step through
   every order, with the reason each order was won or lost.
3. **Leaderboard** — round-robin of all built-in bots, each pair in both
   seat orders, with wins/draws/losses, league points (3/1/0) and average
   score.
4. **Version comparison** — run version X and version Y against the same
   three opponents on the same seeds; see the score difference and the
   exact orders where the result changed.
5. **Developer** — the bot interface, plus JSON export/import of a full
   duel log with hash verification.

## Built-in bots (all deterministic)

| Bot | Style |
|---|---|
| Sprint | Bids `cost+1` to win volume and bank many small profits. |
| Marge | Bids just under the ceiling; only fat margins. |
| Taktik | Adapts to remaining capacity vs orders left. |
| Zufall-fix | Seeded pseudo-random bid in the valid band. |
| Sniper | Passes small orders, strikes big ceilings hard. |
| Taktik v2 | Taktik plus an endgame that spends leftover capacity cheap. |

## The bot interface

A bot is a JavaScript function. It receives everything it may see and
returns one integer bid, or `null` to pass:

```js
const myBot = {
  id: "mybot", name: "MyBot", style: "One line about the strategy.",
  bid(state) {
    // state: { seed, leg, order:{i,size,ceiling}, size, ceiling,
    //          cost, capacity, ordersLeft, myScore }
    if (state.capacity < state.size) return null;
    return Math.min(state.ceiling, state.cost + 2);
  }
};
```

**Add your bot:** append one entry (`id`, `name`, one-line `style`, `bid`
function) to the `BOTS` array in `game/index.html`. No build step: reopen
the file.

Bots must be deterministic — derive randomness from `state.seed`, never
`Math.random()` or the clock — or replays will not match.

## Determinism

The orders are a pure function of the seed, every bot is a pure function of
the visible state, and the duel log is hashed (cyrb53 over the canonical
log). Same seed + same two bots = exactly the same duel, every time. The
seed and a short log hash are readable on the Arena and Replay screens,
and imported JSON logs are re-verified against a fresh replay.

## Layout

- `game/index.html` — the whole app.
- `main.ts` — Node 22 kit entry: writes `game/`, `screenshots/` and
  `dossier.json` to `/output`.
- `screenshots/` — the four required screens.
- `LICENSE` — MIT.

[![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Herman-234/botarena-replayable-duel/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Herman-234/botarena-replayable-duel/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
