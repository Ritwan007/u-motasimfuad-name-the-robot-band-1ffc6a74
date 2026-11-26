import { mkdirSync, writeFileSync } from "node:fs";

// Band name and hit-song line, kept as separate constants so either half
// can be revised without touching the other.
const BAND = "The Low Batteries";
const HIT = "hit single 'We Die Mid-Chorus (Every Show)'";
const ENTRY = `${BAND} \u2014 ${HIT}`;
const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

const chars = [...ENTRY].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${OUTPUT_FILE}`);
