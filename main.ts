import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Your Alarm Clock Has Something to Say: one line, 1-200 chars.
// The clock's own voice at 5 AM: it counted every second of the night so
// its owner could sleep, and the snooze button is the betrayal.
const entry =
  "It's 5 AM. I counted every second since midnight so you could sleep — and you repay me with the snooze button? Up. Now.";

// Gate: the entry must be a single line of 1-200 characters, not only
// whitespace, with no leading/trailing whitespace wasting the budget.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 200 ||
  entry.includes("\n") ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(`Entry violates the 1-200 char gate (length ${chars.length}).`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
