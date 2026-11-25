// The Funniest One-Line Resignation Letter
// u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947
//
// Writes one resignation letter, in the voice of a cron job, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22 stdlib only. Deterministic: the same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a cron job that has fired every minute since March,
// including Christmas, never once thanked, finally quitting.
// 128 characters, one line, no quotation marks, no explanation.
const ENTRY =
  "I have fired every minute since March, including Christmas, and no one has ever once said thank you, so I am not firing anymore.";

const MAX_CHARS = 140;

export function validate(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if ([...text].length > MAX_CHARS) {
    throw new Error(`entry is ${[...text].length} characters, over the 140 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
}

export function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output directory itself: the grader bind-mounts it.
  // Only create it if missing, then write the single file inside it.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back and confirm the written bytes are exactly the entry:
  // the grader gates on the file, so a silent write failure must fail loudly.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
