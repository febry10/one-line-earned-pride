// One Line of Earned Pride — make.fun entry.
// Writes exactly one line to /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
// The line shows a concrete scene — an old janitor, a borrowed violin,
// a year of practice in a flooded stairwell — so the pride is earned
// inside the line and arrives by the last word, never asserted.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He practiced for a year in the flooded stairwell after his shifts; tonight the old janitor set down his broom, lifted the borrowed violin, and played his late wife's song without missing a note.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
