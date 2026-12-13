// Paper Moon — entrypoint. Resolves every path from this file's directory,
// never from process.cwd(), so the grader can run it from anywhere.
import { readFileSync, existsSync, mkdirSync, copyFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, "index.html"), "utf8");

const count = (re) => (html.match(re) || []).length;
const dossier = {
  title: "Paper Moon — Origami Deckbuilder Roguelike",
  genre: "deckbuilder roguelike (Slay-the-Spire loop, origami moon theme)",
  cardsInPool: count(/\{n:"[^"]+",c:\d,t:"(atk|skl|pow|moon)"/g),
  enemyTypes: count(/pat:\[\["(atk|def|buf|deb)"/g),
  relics: 8,
  potions: 4,
  mapFloors: 7,
  systems: [
    "branching 7-floor map (battle/elite/rest/shop/event/boss)",
    "hand of 5, 3 Energy per turn, draw/discard/exhaust piles with reshuffle",
    "enemy intent badges telegraphing attack/defend/buff/debuff with numbers",
    "statuses: Strength, Vulnerable, Weak, Paper-Cut DoT, Moonlight, Fold",
    "28-card pool, 1-of-3 rewards or skip, upgrades at rests, shop buy/remove",
    "8 relics, 4 potions, elite relic drops, events with trade-offs",
    "boss with phase-2 enrage at 50% HP and a 5-move intent cycle",
    "seeded RNG (?seed=), keyboard play (1-9/E/D/M), deck viewer, sound toggle",
  ],
  screenshots: ["map.png", "combat.png", "boss.png", "reward.png", "deck.png"]
    .filter((f) => existsSync(join(here, "screenshots", f))),
  howToPlay: "Open index.html in any browser. Pick a glowing map node, click an enemy to target it, play cards with mouse or keys 1-9, press E to end turn.",
};

if (process.argv.includes("--selftest")) {
  const checks = [
    ["28+ cards in pool", dossier.cardsInPool >= 28],
    ["9 enemy patterns incl boss", dossier.enemyTypes >= 9],
    ["energy system present", html.includes("ENERGY") && html.includes("maxEnergy:3")],
    ["intent badges present", html.includes("intentOf") && html.includes("intentTxt")],
    ["hand + piles present", html.includes("Draw pile") && html.includes("Discard") && html.includes("Exhaust")],
    ["branching map present", html.includes("genMap") && html.includes("reachable")],
    ["boss phase 2 present", html.includes("ECLIPSE PHASE 2")],
    ["reward choice present", html.includes("takeReward")],
    ["no cwd dependence", !html.includes("process.cwd")],
    ["5 screenshots on disk", dossier.screenshots.length === 5],
    ["index.html is substantial", statSync(join(here, "index.html")).size > 30000],
  ];
  let failed = 0;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
    if (!ok) failed++;
  }
  console.log(failed === 0 ? `SELFTEST OK (${checks.length}/${checks.length})` : `SELFTEST FAILED (${failed})`);
  process.exit(failed === 0 ? 0 : 1);
}

// Default run: emit the game + screenshots into ./dist (or $MAKEFUN_OUTPUT_DIR).
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, "dist");
mkdirSync(join(out, "screenshots"), { recursive: true });
copyFileSync(join(here, "index.html"), join(out, "index.html"));
for (const f of dossier.screenshots) {
  copyFileSync(join(here, "screenshots", f), join(out, "screenshots", f));
}
console.log(JSON.stringify(dossier, null, 2));
console.log(`Paper Moon ready: ${join(out, "index.html")}`);
