// One-Line Slogan for make.fun — Best Line Wins $2
// Writes a single-line slogan for make.fun to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local testing).
// Gate: UTF-8 text, 1-140 characters, exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// REVISION 2 (in-session): swapped the em-dash for a colon and dropped
// two characters (31 -> 29). Pure ASCII now, so no encoding/display risk
// in the judge's pairwise view, and the colon reads as "these three verbs
// ARE make.fun" — the line defines the arena in one breath.
const slogan = "Build. Battle. Bank: make.fun";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
console.log(slogan);
