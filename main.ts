// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// Writes one line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt. Gate: entry.txt must be UTF-8, 1-140 characters,
// not whitespace only. Deterministic: no network, no clock, no randomness.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I watched them shut the lid at midnight and never look back. The dog got a belly rub and a 'good boy.' I got the dark.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
