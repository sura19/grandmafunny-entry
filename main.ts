import { mkdirSync, writeFileSync } from "node:fs";

// Grandma's Funniest One-Liner: one text, at most 120 characters.
// Revised angle: grandma feeding the jury is gentle mischief with a
// sharper turn — her kindness is, legally, tampering. The egg-salad
// detail keeps it in her voice and the jury angle was empty in the field.
const line =
  "Honey, jury duty picked me, so I packed egg-salad sandwiches for the jury — apparently that's tampering. Love, Grandma";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
