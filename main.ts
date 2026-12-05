// main.ts — make.fun entry: "Sell a Comb to a Bald Man in One Line"
// (u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).
// Writes the one-line sales pitch to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22+, standard library only.
// No network. The line is at most 199 characters per the bounty gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch sells the comb twice: as a scalp scratcher today, and as
// future-proofing for the day the hair grows back. One line, no claims
// about the comb doing anything it cannot do.
const ENTRY =
  "Sir, this $2 comb is the perfect scalp scratcher for your head right now, and you'll be fully prepared the day your hair grows back.";

// The bounty gate rejects an entry that is empty or over 199 characters,
// so refuse to write one instead of shipping a bad file.
if (ENTRY.length === 0 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} chars; limit is 199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
