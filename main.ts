import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000.
// A single funny sentence excusing another delay at a game studio.
// Deterministic: the line is a constant, no network, no clock, no randomness.
// The gate guard below enforces the bounty gate (1–200 chars, not only
// whitespace) before anything is written, so a bad line fails loudly
// instead of producing an invalid entry.
const LINE =
  "The lead designer locked the final build inside one of the game's own puzzles, and nobody on the team has solved it yet.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
