import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line game pitch: a goblin janitor cleans the loading screen before
// the hero spawns — and every bug left behind becomes the boss.
// The line is 134 characters; with the trailing newline the file is 135,
// inside the competition's 1..140 limit.
const LINE =
  "Goblin Janitor: you're the loading screen's cleanup crew — sweep the bugs before the hero spawns; every bug you miss becomes the boss.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry length ${text.length} is outside 1..140`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
