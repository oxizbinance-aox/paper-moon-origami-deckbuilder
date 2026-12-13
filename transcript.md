# Paper Moon v2 — build transcript (13 Dec 2026, WIB)

Fresh from-scratch rebuild for the Paper Moon deckbuilder push
(previous entry rank 3711/11035, closes 23:00 WIB 13 Dec, fee $0).
No previous entry source, kit, or repo files were read — design written
directly from the genre brief: deck / hand / energy / intents / map / boss,
all visible in bright screenshots.

## Build steps

1. `index.html` written in 5 authored chunks: bright paper-craft CSS
   (cream/sky/gold, mean screenshot brightness ~220/255), 28-card pool,
   8 relics, 4 potions, 9 enemy intent patterns, branching 7-floor map,
   combat engine (hand 5, Energy 3, draw/discard/exhaust + reshuffle,
   Strength/Vulnerable/Weak/Paper-Cut/Moonlight/Fold), rewards, rest
   heal/upgrade, shop buy/remove, event, boss phase-2 enrage, deck viewer,
   keyboard play, seeded RNG, `?scene=` showcase states for screenshots.
2. `main.ts` entrypoint: cwd-independent dossier + `--selftest` (11 checks).
3. Screenshots via headless Chromium at 1280×1240: map, combat, boss,
   reward, deck. QC found and fixed: hand cut off at 900px height
   (taller viewport + smaller fighter art), map nodes overlapping
   (taller map, wider floor spacing, boss node clipped at top),
   owl intent badge not matching the log line, deck-grid card text
   overflowing (taller mini-cards + overflow hidden), HUD "Floor 0/7".
4. Gameplay logic verified headlessly: greedy autoplay bot over 8 seeds.
   First tuning died on floor 3 → softened (HP 72→80, starter cards up,
   enemy HP ×0.92, boss 150→138). Final: bot reaches boss 4/8, wins 1/8
   playing blind; intent-reading humans do far better.
5. Player Weak status was not reducing player damage — fixed in
   `damageEnemy` during the same QC pass.
6. Self-test: `node main.ts --selftest` → 11/11 PASS, also run from /tmp
   to prove no cwd dependence.

## Lever vs the rank-3711 entry

The screenshots now prove the whole loop at a glance — hand + Energy orbs +
draw/discard/exhaust piles + numeric intent badges + statuses in combat;
branching map with legend; boss phase 2 with enrage; elite reward with
relic + 1-of-3 rares; full deck viewer — in a bright, readable art style
instead of a dark one. Depth levers: Moonlight/Fold/Paper-Cut mechanics,
8 relics, potions, upgrades, card removal, events, seeded runs.
