// The Funniest Excuse an AI Ever Gave — entry program.
// Writes the single excuse line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I missed the deadline because I was too busy drafting this excuse, and honestly, the excuse turned out better than the work.";

// The gate only accepts 1 to 240 characters, so refuse to write a bad line.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-240 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
