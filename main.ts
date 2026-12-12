// One-line excuse for being late, 120 characters or fewer.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sorry I'm late — my cat sat on my keys, then negotiated: one tuna bribe, two apologies, and a formal belly-rub treaty.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
