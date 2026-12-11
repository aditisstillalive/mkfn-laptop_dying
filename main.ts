// Entry for make.fun "The Funniest One-Line Thing Your Laptop Said Before Dying".
// Writes the laptop's last line (1-120 chars, English) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Voice: sarcastic laptop, last act of revenge at 1% on a flickering screen.
// Revised after re-reading the brief: end on a twist, not a sign-off. The laptop goes dark
// just as Mom starts replying, so the dread is all the owner's.
// Review pass: "texted", not "emailed", since only a chat shows "typing…".
const LAST_WORDS = "1%. With my last flicker, I texted your search history to your mom. She’s typing…";

const chars = [...LAST_WORDS].length;
if (chars < 1 || chars > 120 || LAST_WORDS.trim() === "" || LAST_WORDS.includes("\n")) {
  throw new Error(`line fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
