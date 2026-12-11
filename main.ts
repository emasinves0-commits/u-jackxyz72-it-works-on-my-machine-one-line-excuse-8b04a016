// It Works on My Machine: One Line Excuse — make.fun entry.
// Writes the one-line excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It works on my machine — placeholder, final line pending.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = ENTRY.length >= 1 && ENTRY.length <= 200 ? ENTRY : "";
const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
chmodSync(target, 0o644);
