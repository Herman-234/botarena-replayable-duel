// Node 22 kit entry: writes game/, screenshots/ and dossier.json to /output.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync(join(import.meta.dirname, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(import.meta.dirname, "screenshots"))) {
  cpSync(join(import.meta.dirname, "screenshots"), join(out, "screenshots"), { recursive: true });
}
writeFileSync(join(out, "dossier.json"), JSON.stringify({
  name: "BotArena",
  bounty: "https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b",
  discipline: "sealed-bid delivery orders, 30 orders x 2 seat-swapped legs",
  bots: ["Sprint", "Marge", "Taktik", "Zufall-fix", "Sniper", "Taktik v2"],
  screens: ["arena", "replay", "leaderboard", "version-comparison", "developer"],
  deterministic: true,
  open: "game/index.html in desktop Chrome, no build step, no network",
}, null, 2));
console.log("BotArena written to", out);
