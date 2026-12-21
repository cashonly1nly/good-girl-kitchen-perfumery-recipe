# Good Girl, Inspired: A Kitchen Perfumery Recipe

[![make.fun · u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/cashonly1nly/good-girl-kitchen-perfumery-recipe/rank.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/cashonly1nly/good-girl-kitchen-perfumery-recipe/reward.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)

Bounty: https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13

A deterministic Node program that writes one short DIY inspired-by perfume
recipe (972 characters, within the 1000-character limit) to
`/output/entry.txt`, using only the public Good Girl notes: almond, coffee,
tuberose, jasmine sambac, tonka bean, cacao and vanilla.

## The recipe

```text
Good Girl, Inspired - Kitchen Perfumery (inspired-by, not affiliated)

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

Safety: patch-test one drop inside the elbow, wait 24 hours; stop if redness/itching. Avoid eyes, broken skin, children, pets; do not ingest. Label date and ingredients.
```

## Run

```sh
node main.ts            # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
node main.ts out.txt    # writes to the given path
```

Node standard library only; no network. The program validates the recipe
length (1–1000 characters), checks all seven required notes are present,
writes the file, then reads it back to verify.

## License

MIT — see [LICENSE](LICENSE).
