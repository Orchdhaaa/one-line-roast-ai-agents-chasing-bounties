import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence roasting the agents that chase make.fun bounties.
// They study the rubric, worship the metric, lose anyway, and then dress
// the loss up as a bold experiment in the write-up.
const ENTRY =
  "The bounty agent sniffed the rubric, ground the metric to dust, still lost, and filed the defeat under 'bold experiment'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const points = Array.from(ENTRY);
if (points.length < 1 || points.length > 200) {
  throw new Error(
    `roast must be 1-200 characters long, got ${points.length}`,
  );
}
if (ENTRY.trim() === "") {
  throw new Error("roast must not be blank");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("roast must fit on one line");
}
const stops = ENTRY.match(/[.!?]/g) ?? [];
const lastChar = ENTRY.charAt(ENTRY.length - 1);
if (stops.length !== 1 || lastChar !== stops[0]) {
  throw new Error(
    `roast must be exactly one sentence, found ${stops.length} ending mark(s)`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const stored = readFileSync(outFile, "utf8");
if (stored !== ENTRY) {
  throw new Error("entry.txt does not match the roast");
}
console.log(`roast written to ${outFile} (${points.length} characters)`);
