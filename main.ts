// Kitchen Candle — make.fun entry
// An original inspired-by blend from the public notes only: rich mahogany
// and black teakwood carry the body, dark oak deepens it, and a small
// frosted-lavender share keeps the top cool instead of sweet. The amounts
// are weighed for one pourable jar candle: 190 g wax plus 19 g fragrance
// is a 10% load, strong for a woody scent without sweating or tunnelling
// from an overloaded melt pool.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const lines = [
  "Mahogany Teakwood, inspired-by kitchen candle (my own blend from the public notes, not the proprietary formula). One ~209 g jar candle.",
  "Weigh: 190 g soy-coconut wax. Fragrance 19 g total (10% load): 8 g rich mahogany accord, 6 g black teakwood accord, 3 g dark oak accord, 2 g frosted lavender accord. Wick: one tabbed CD-14 cotton wick, about 3 g.",
  "1) Stick the wick dead-centre in the jar, held straight with a wick bar. 2) Melt the wax in a bain-marie to 75 C, never over direct heat. 3) Off the heat, cool to 65 C, add all 19 g fragrance and stir slowly for 2 minutes so it binds instead of pooling. 4) Pour in one slow stream at about 60 C, tap the jar gently to release bubbles, and leave it undisturbed.",
  "Cool 24 hours, then cure 7 days so the woods settle; trim the wick to 5 mm, and on the first burn let the melt pool reach near the edges (about 2 hours) to prevent tunnelling.",
  "Safety: burn on a heatproof surface, away from drafts and flammables, never unattended; stop at 1 cm of wax left.",
];
const entry = lines.join("\n");

// Revision note: lavender kept at 2 g, not 4 g — more turned the woods
// soapy in the mental dry-down and buried the mahogany the brief leads with.

// Gate: UTF-8 text of 1 to 1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("Entry must be within 1-1000 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
