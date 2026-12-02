# Graft Orchard — Grow One Word Into Another

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/funtoons/graft-orchard-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/funtoons/graft-orchard-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun competition "Build a Word Game People Want to Play":
https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

## How to play

Grow a seed word into the target word along a vine. **One graft = one letter.**
Each graft must do exactly one of these:

- add 1 letter at the front or end (`EAR → PEAR → PEARS`),
- prune 1 letter from the front or end (`BLOOM → LOOM`), or
- swap exactly 1 letter (`CAT → BAT`, `HEAR → BEAR`).

Every word must be in the orchard dictionary (950+ common words), no word may
repeat on the same vine, and some levels ban a **thorn letter** from being
grafted in. Reach the target before your graft budget runs out.

- **Campaign:** 12 levels in 3 groves (Seedling, Blossom, Harvest), sequential
  unlocks, 1–3 stars per level for efficient grafting, score and sap economy.
- **Endless Vine:** deterministic rounds from the same curated routes with a
  tighter budget (par + 1) and a rotating thorn letter; build a streak.
- Sap pays for hints (2) and undos (1); winning earns sap back.
- Progress, stars, and score persist in `localStorage`, with a reset button
  on the campaign map.

Controls: type a word and press Enter (or click Graft), click tray letters to
append (Shift+click prepends), Backspace deletes, click an old fruit on the
vine to prune back to it. Sound is synthesized locally with WebAudio.

## Run locally

No install, no network. Either open `game/index.html` in desktop Chrome, or
serve it:

```sh
node serve.ts        # then open http://localhost:8931/
```

Screenshot states are deterministic query strings: `?shot=cover`,
`?shot=howto`, `?shot=campaign`, `?shot=complete` (see `shots.json`).

## Tests and build

```sh
node --test tests/game.test.mjs   # routes, rules, thorn, scoring, endless determinism
node main.ts         # copies game/ + screenshots/ to $MAKEFUN_OUTPUT_DIR (or /output) and writes dossier.json
```

## Layout

- `game/` — the static browser game (HTML/CSS/JS modules, zero external requests)
- `game/data/` — orchard dictionary word lists and the 12 campaign levels
- `screenshots/` — the four entry screenshots
- `main.ts` / `serve.ts` — dossier builder and local static server (Node stdlib only)
- `tests/` — automated rule and route verification

Licensed under the MIT License (see `LICENSE`).
