import { mkdirSync, writeFileSync } from "node:fs";

// Entry line is 109 characters, inside the 1-140 character gate.
const line =
  "Day 14 without water. I have filed a formal complaint with the sun, and it has agreed to testify against you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
