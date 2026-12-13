# 🌕 Paper Moon — Origami Deckbuilder Roguelike

**Fold a deck. Read every intent. Unfold the Eclipse.**

A complete, bright, single-file deckbuilder roguelike in the Slay-the-Spire
tradition, re-themed as origami under a paper moon. No build step, no
dependencies — open `game/index.html` and play a full run in ~10 minutes.

![Combat — hand, Energy, intents](screenshots/1-combat.jpg)

## How to play

1. **Pick a glowing node** on the branching 7-floor map.
2. In combat you draw **5 cards** and get **3 Energy** each turn.
3. Every enemy wears an **intent badge** — attack (with exact damage),
   defend, buff, or hex — so every turn is a readable puzzle.
4. Click an enemy to target it, play cards by mouse or keys **1–9**,
   press **E** to end turn, **D** to view your deck.
5. Win battles for **gold + 1-of-3 card rewards** (or skip to stay lean),
   beat elites for **relics**, rest to heal or upgrade, shop to buy/remove,
   gamble at events — then face **The Eclipse Unfolded** on floor 7.

![Branching map](screenshots/2-map.jpg)
![Boss phase 2](screenshots/3-boss.jpg)
![Deck viewer](screenshots/4-deck.jpg)

## What's inside (every claim is in the code)

- **28-card pool** across 4 types — Attack (coral), Skill (teal),
  Power (violet), Moon (gold) — with common/uncommon/rare rarities.
- **Original mechanics:** *Moonlight* discounts Eclipse Blade (22 dmg),
  *Fold* carries Block into next turn, *Paper-Cut* ticks damage over time.
- **Full status system:** Strength, Vulnerable (+50% taken), Weak (−25% dealt),
  Block, exhaust, draw/discard/reshuffle piles — all shown on screen.
- **9 enemy types** with distinct intent cycles: Ink Moth, Origami Frog,
  Paper Fox, Cardboard Turtle, Scroll Owl, Scissor Crab, two elites
  (Envelope Knight, Kite Dragon) and the boss.
- **Boss with phase 2:** at 50% HP The Eclipse Unfolded enrages (+3 Strength,
  harder intents) across a 5-move telegraphed cycle.
- **Branching map:** 7 floors × battle/elite/rest/shop/event/boss nodes with
  dashed routes — route choice is a real decision (gold vs healing vs power).
- **8 relics** (compass, inkpot, ribbon, lantern, coin, glass shield,
  feather, moon stamp), **4 potions**, card **upgrades**, shop **card removal**.
- **Seeded runs** via `?seed=12345`, keyboard play, sound toggle (WebAudio
  blips, no audio files), responsive layout, bright paper-craft art direction
  (mean screenshot brightness ≈ 220/255 — no dark dungeon here).

## Run / verify

```bash
# play: just open game/index.html in a browser
node main.ts            # prints the dossier, emits dist/ (cwd-independent)
MAKEFUN_OUTPUT_DIR=out node main.ts # writes out/game, out/screenshots, out/dossier.json
```

Balance was verified with a greedy autoplay bot across 8 seeds: it reaches
the boss in 4/8 runs and wins 1/8 playing blindly (no intent reading, no
shopping) — a human who blocks the telegraphed hits does far better, which
is exactly the skill the game rewards.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, zero dependencies)
- `main.ts` — entrypoint/dossier/self-test, resolves paths from its own dir
- `screenshots/` — combat, map, boss, deck (real gameplay)
- `transcript.md` — build log for this entry

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/oxizbinance-aox/paper-moon-origami-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/oxizbinance-aox/paper-moon-origami-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
