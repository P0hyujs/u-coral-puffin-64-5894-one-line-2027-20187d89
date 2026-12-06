// One Line, 2027 — entry program.
// Writes the single-sentence 2027 prediction to entry.txt inside
// $MAKEFUN_OUTPUT_DIR (default ./out). Pure Node stdlib, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027 gold passes $5,000 while Bitcoin is still under $50,000 — the year 'digital gold' dies and the old metal collects the inheritance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate self-check (RULES.txt): entry.txt must be UTF-8 text of 1–200
// characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
