// Good Girl, Inspired: A Kitchen Perfumery Recipe
// Deterministic entry writer: Node standard library only, no network.
//
// Candidate notes while drafting:
// - Only the seven public notes may appear as scent ingredients:
//   almond, coffee, tuberose, jasmine sambac, tonka bean, cacao, vanilla.
// - Perfumer's alcohol is the solvent/carrier, not a scent note.
// - Batch design: 10.00 g concentrate + 40 g perfumer's alcohol
//   = 50 g finished perfume at 20% concentrate.
// - Proportions: bright florals lead the heart, coffee/cacao warm the
//   middle, and almond/tonka/vanilla form the sweet base.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `Good Girl, Inspired - Kitchen Perfumery (inspired-by, not affiliated)

Makes 50 g at 20%: 10.00 g concentrate + 40 g perfumer's alcohol.

Concentrate (fragrance oils/absolutes; 0.01 g scale):
Top: almond 1.20 g, coffee 1.00 g
Heart: tuberose 2.20 g, jasmine sambac 1.80 g
Base: tonka bean 1.60 g, cacao 0.90 g, vanilla 1.30 g
Total 10.00 g: bright florals lead, coffee/cacao warm the middle, almond/tonka/vanilla sweeten the base.

Method:
1. Wear gloves, work ventilated. Tare a clean dark-glass bottle on the scale; add base, then heart, then top, swirling after each.
2. Add 40 g perfumer's alcohol, cap, shake 30 seconds. Keep from flame; never heat.
3. Macerate 3-4 weeks cool and dark, shaking gently every few days; rest 48 hours after the last shake.
4. If cloudy, let settle; never add water.

Safety: patch-test one drop inside the elbow, wait 24 hours; stop if redness/itching. Avoid eyes, broken skin, children, pets; do not ingest. Label date and ingredients.`;

const REQUIRED_NOTES = [
  "almond",
  "coffee",
  "tuberose",
  "jasmine sambac",
  "tonka bean",
  "cacao",
  "vanilla",
] as const;

function validate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  const lower = text.toLowerCase();
  for (const note of REQUIRED_NOTES) {
    if (!lower.includes(note)) {
      throw new Error(`recipe is missing required note: ${note}`);
    }
  }
}

function outputPath(): string {
  if (process.argv[2]) return process.argv[2];
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  validate(RECIPE);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, RECIPE, "utf8");

  const written = readFileSync(path, "utf8");
  if (written !== RECIPE) {
    throw new Error("read-back verification failed");
  }
  validate(written);
  console.log(written);
}

main();
