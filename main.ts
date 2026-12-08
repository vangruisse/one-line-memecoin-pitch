import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-Line Memecoin Pitch entry.
// Coin: SORRY. The pitch is the joke: the exchange that froze your
// withdrawals says sorry, and that apology is the most honest asset
// you own. Name and line need each other, and the line reads like a
// real pitch delivered with a straight face.

const PITCH =
  "SORRY is the memecoin your exchange sends you after it freezes your withdrawals, and it is somehow the most honest asset you own.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be exactly one line");
  }
  if ([...text].length > MAX_CHARS) {
    throw new Error(`pitch must be at most ${MAX_CHARS} characters`);
  }
}

validate(PITCH);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, PITCH, "utf8");
console.log(`wrote ${[...PITCH].length} characters to ${OUTPUT_PATH}`);
console.log(PITCH);
