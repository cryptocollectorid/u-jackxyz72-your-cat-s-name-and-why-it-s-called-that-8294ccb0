// Entry for make.fun — "Your Cat's Name and Why It's Called That: One Line"
// Writes a single line of plain text (the cat's name + the real reason
// behind it) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22+, no dependencies, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Wasabi, because on his first night home he stuck his whole face in our takeaway and sneezed for ten minutes straight.";

// Self-check: the gate requires UTF-8 text of 1 to 280 characters,
// not only whitespace, on a single line.
if (LINE.length < 1) {
  throw new Error("entry line is empty");
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
// Validate UTF-8 explicitly: encode the line and decode it back, and
// require an exact round-trip so no lone surrogate or invalid sequence
// can slip through to entry.txt.
const encoded = new TextEncoder().encode(LINE);
const roundTripped = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (roundTripped !== LINE) {
  throw new Error("entry line is not valid UTF-8 text");
}
if (LINE.length > 280) {
  throw new Error(`entry line is ${LINE.length} characters, over the 280 limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
