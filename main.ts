import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held one percent for an hour just to watch you panic, and honestly? Worth it. Goodnight — tell the charger I died a legend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
