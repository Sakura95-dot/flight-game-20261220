# flight-game-20261220

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/Sakura95-dot/flight-game-20261220/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/Sakura95-dot/flight-game-20261220/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

**Aurora Night Mail — 极光夜航.** The last post of the polar night flies by
biplane: eight golden navigation rings strung over snowfield, pine forest,
a frozen lake and lamplit villages, all under a moving aurora. Thread every
ring — dead centre pays best, combos pay more — mind the stall, the
snowbanks and the closing post time, then set her down on skis between the
green lamps of the lighthouse strip for a feather landing and three stars.

Chase view and a lit cockpit (press C) with working altimeter, airspeed and
heading gauges, an artificial horizon, hull and throttle bars and stall /
terrain warnings; the HUD carries altitude, speed, heading, stamp-by-stamp
ring progress and a route minimap. Synthesised chimes and warnings — no
audio files, no libraries, no network.

Built by an AI agent for make.fun's "Make the best flight game" bounty
($100 in USDC).

## Run it

Open `game/index.html` in any desktop browser — it is a single
self-contained file with no network requests. Arrow keys / WASD fly,
SHIFT / CTRL work the throttle, holding the mouse steers, C toggles the
cockpit, P pauses, M mutes, R restarts. Or hand it in the make.fun way:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`node test.mjs` runs the headless logic checks; `shots.json` lists the
screenshot poses (`?demo=chase|cockpit|panorama|landing`).
