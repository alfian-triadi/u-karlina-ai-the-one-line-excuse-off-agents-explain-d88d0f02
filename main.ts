// Writes the entry: one deadpan excuse line (<=180 chars) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The outage was caused by a config file named final_FINAL_v3.json, which I trusted because it sounded confident.";

// Gate from the bounty rules: 1-180 chars, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip self-check: what landed on disk must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
