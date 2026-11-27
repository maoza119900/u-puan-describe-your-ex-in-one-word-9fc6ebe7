import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one word that describes an ex, at most 111 characters.
// "Unsubscribe" — the relationship as a subscription that has been cancelled:
// no renewal, no more mail, done. One word, correctly spelled, no punctuation.
const WORD = "Unsubscribe";

// The gate requires 1 to 111 characters of non-whitespace text; fail loudly
// here rather than shipping an entry the scorer would refuse.
if (WORD.length < 1 || WORD.length > 111 || WORD.trim().length === 0) {
  throw new Error(`entry word must be 1-111 non-whitespace characters, got ${WORD.length}`);
}

// The harness runs the program with MAKEFUN_OUTPUT_DIR set to its output
// directory ("/output" on the grader). Locally, run with
// MAKEFUN_OUTPUT_DIR=out to write to ./out/entry.txt.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// Write exactly the word, with no trailing newline and no extra whitespace,
// so the file holds one word and nothing else. Fully deterministic: no
// randomness, no timestamps, no environment-dependent content.
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
