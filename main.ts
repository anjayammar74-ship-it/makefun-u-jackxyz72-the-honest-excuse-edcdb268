import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One scene, one twist: the meeting that ate the deadline only scheduled another.
const line =
  "Sorry — I missed it: Tuesday's 47-minute meeting was just to schedule Thursday's meeting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = outputDir + "/entry.txt";
writeFileSync(outputPath, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
console.log(line);
