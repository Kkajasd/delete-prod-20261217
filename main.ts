import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please accept my humblest apologies: production has retired to the void without notice, so I've left biscuits, a bow, and myself unplugged in the corner.";

if (
  line.includes("\n") ||
  line.trim().length < 1 ||
  line.length > 200
) {
  throw new Error(`invalid entry: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
