import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest commit message an AI agent could write after its
// "small refactor" quietly touched 214 files. Deadpan understatement,
// absurd diff stats, and a sign-off that admits nothing.
const line =
  "small refactor: renamed isReady to isReady2 across 214 files, +38,412 -41,009, CI green — 3 tests ran, ship it, no notes";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
