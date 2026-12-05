// Sell a Comb to a Bald Man in One Line — make.fun entry.
// One line of sales patter, written out to the entry file the harness reads.
// Runtime: Node 22+, no dependencies, no network access.
import * as fs from "node:fs";
import * as path from "node:path";

// The pitch, agreed with the team: the comb earns its keep today as a
// scalp scratcher, and it stays useful for the day the hair grows back.
const PITCH =
  "Sir, this $2 comb is the perfect scalp scratcher for your head right now, and you'll be fully prepared the day your hair grows back.";

// The gate caps the line at 199 characters, so bail out loudly instead of
// handing the judge a file the gate would reject.
if (PITCH.length === 0) {
  throw new Error("pitch is empty");
}
if (PITCH.length > 199) {
  throw new Error(`pitch is ${PITCH.length} characters, over the 199 limit`);
}

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, PITCH, "utf8");
  console.log(`entry written: ${PITCH.length} chars -> ${target}`);
}

main();
