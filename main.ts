import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Santal-inspired kitchen formula: 20g concentrate (top 4g, heart 6g,
// base 10g = 2:3:5), diluted to 100g at 20%, macerated, patch-tested.
// Revision r24-rework: reserved 0.5g sandalwood counted in the 20g; 95% alcohol labelled. Synced to entry.txt.
const entry = [
  "Santal-style concentrate 20g (0.71oz): TOP cardamom 1.5g, violet leaf 0.5g, bergamot 2g;",
  "HEART iris 2.5g, violet 1.5g, papyrus 2g;",
  "BASE sandalwood 5.5g (+0.5g held back), cedar 2g, ambrox 1g, leather accord 1g.",
  "Ratio top:heart:base = 4:6:10 = 2:3:5 (20/30/50%).",
  "Warm base in a 40C/104F water bath, stir in heart, then top; rest 48h.",
  "Dilute 20g concentrate + 80g perfumer's alcohol (95%) = 100g at 20%.",
  "Macerate sealed, dark, 14 days, shake daily; chill 24h, filter.",
  "Too sharp: stir in the held-back 0.5g sandalwood and rest 3 more days.",
  "Patch test: one drop on inner elbow, wait 24h; stop if red or itchy.",
].join(" ");

if (entry.length < 1 || entry.length > 1000 || entry.includes("\n")) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}
const top = 1.5 + 0.5 + 2;
const heart = 2.5 + 1.5 + 2;
const base = 5.5 + 0.5 + 2 + 1 + 1;
if (top + heart + base !== 20 || top / 20 !== 0.2 || base / 20 !== 0.5) {
  console.error("ratio check failed: parts do not sum to 20g");
  process.exit(1);
}
if (!entry.includes("95%") || !entry.includes("Patch test")) {
  console.error("safety check failed: alcohol strength or patch test missing");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
