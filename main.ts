// One Good Line: The Last Train Home — make.fun program/v1 entry (Node 22).
// Tournament winner, extra-mile visible gesture: coat slipping off one
// shoulder, relief shown through nobody needing the narrator awake.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The last train home let my coat slip off one shoulder first, then let me sit where nobody needed me to be awake.";

const MAX_CHARS = 200;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences !== 1) throw new Error(`brief: ${sentences} sentences, exactly one required`);
  if (!text.toLowerCase().includes("last train home")) throw new Error("brief: must be about the last train home");
  if (!text.endsWith("awake.")) throw new Error("brief: final word must carry the weight");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
  checkGate(written);
}

main();
