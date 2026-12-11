// It Works on My Machine: One Line Excuse — make.fun entry.
// The excuse names the exact differing thing (a hardcoded localhost:3000
// payment callback), the exact hour it broke (02:17) and the victim
// (the first real customer). Writes the line to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It works on my machine — I hardcoded localhost:3000 in the payment callback, and it worked beautifully until the first real customer paid at 02:17.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.length >= 1 && ENTRY.length <= 200 ? ENTRY : "";
const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
chmodSync(target, 0o644);
