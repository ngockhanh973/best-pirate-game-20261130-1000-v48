[![make.fun](https://make.fun/badge.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![make.fun bounty](https://make.fun/badge-bounty.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![make.fun entry](https://make.fun/badge-entry.svg)](https://make.fun/c/best-pirate-game-20261130-1000)

# LANTERNDUSK — TIDEWRAKE (v48)

A pirate game for the [best-pirate-game-20261130-1000 bounty](https://make.fun/c/best-pirate-game-20261130-1000) ($1,000, top 50 share $100).

**Thesis: cargo is ballast.** Crates heel the ship and bend the cannon arc.
Mid-battle you throw cargo overboard to level the guns and land the shot.
One voyage, four pictures:

1. **SAIL** — the brig heels 14° under 12 crates; her arc bends wide and
   misses the Crimson Sloop waiting on the horizon.
2. **PORT** — Copperlaw Reach: pick 1 of 3 (cacao +12 crates, powder +8 kegs,
   crew +6 hands). Every card prices its own tradeoff: heel, speed, reload,
   gold — before you pay.
3. **BATTLE** — the sloop shoots first (hull 100% → 31%). Dump 6 crates:
   heel 20° → 9°, speed 7.8 → 8.4 kn, the gold arc straightens, two hits
   at −29, enemy hull 42%, prize +1,400g.
4. **THE TALLY** — start 1,240 − port 180 + prize 1,400 + cargo sold 640
   − crew wages 240 = **final gold 2,860**. Heel and wind mini-charts, and
   three voyages to choose next.

## Play

Open `game/index.html`, or serve `game/` with any static server
(`python3 -m http.server` from inside `game/`). Offline, no build step:

- `2` sail to port · `1` / `2` / `3` buy a card · `Space` / `Enter` sail on
- `C` dump cargo · `Space` fire the broadside · `D` open the tally
- `1` / `2` / `3` on the tally starts a new voyage

Staging for screenshots: `?shot=1..4` renders each shot from the same canon
state (`window.__shotReady` is set once the frame is drawn).

## Files — one job per file

- `main.ts` — entrypoint: ships `game/` + `screenshots/`, writes `dossier.json`.
- `game/main.js` — tiny bootstrap; `game/src/boot.js` wires canvas, keys, scenes.
- `game/src/tokens.js` — identity, palette, fixed stage geometry, port list.
- `game/src/state.js` — the canon run; `economy.js` — ledger maths;
  `ballast.js` — ballast tonnes and the heel pill.
- `game/src/sea.js`, `sky.js`, `moon.js`, `fog.js`, `wake.js` — the dusk sea.
- `game/src/ships.js` — brig + sloop silhouettes; `arcs.js` — red miss arc
  and gold hit arc; `compass.js` — wind rose; `chart.js` — the six-port chart.
- `game/src/hud.js` — ship/weather cards and footer pills;
  `panels.js` — the shared card/pill drawing;
  `minichart.js` — heel/wind graphs on the tally.
- `game/src/scenes/` — `sail.js`, `port.js`, `battle.js`, `tally.js`.
- `game/src/audio.js` — Web Audio blips, cannon, hit, coin (synthesized).
- `vendor/makefun-game.ts` — the kit's vendored dossier library, byte-identical.

## Identity

LANTERNDUSK is a charted-sea dusk: plum sky, deep teal water ruled like a
map, cream ledger cards pinned at the corners, one coral enemy, one gold arc.
The sea carries its own chart grid and depth contours, and the six-port chart
is the same drawing in every shot — the voyage is the chart, filled in.
