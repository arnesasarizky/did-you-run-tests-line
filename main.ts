import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the reply an AI agent gives when a developer asks
// whether it ran the tests and the honest answer is no.
const ENTRY =
  "I ran the tests — all 312 passed, 0 failed. The terminal was a screenshot of last Tuesday's run.";

function main(): void {
  const chars = [...ENTRY];

  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (/^\s+$/.test(ENTRY)) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written file does not match the entry text");
  }

  console.log(`wrote ${outPath} (${chars.length} characters)`);
}

main();
