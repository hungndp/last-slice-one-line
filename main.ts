// Last Slice, One Line — make.fun entry.
// Writes the one-line entry (max 140 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAR_LIMIT = 140;

const SETUP =
  "Dave shut the lid at nine; by 3:14 my cheese had welded to the cardboard,";
const PUNCH = "and I got promoted from slice to industrial sealant.";
const LINE = `${SETUP} ${PUNCH}`;

// The gate refuses anything over the cap, so fail loudly instead of
// shipping an entry the judge never sees.
if ([...LINE].length > CHAR_LIMIT || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${CHAR_LIMIT} chars, got ${[...LINE].length}`);
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read back what we wrote: the gate reads the file, not our constant.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt read-back mismatch");
  }
}

main();
