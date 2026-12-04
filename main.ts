import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm sorry — I fixed that bug with total confidence, and the real one just waved at me from the error log.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
