import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I meant to DROP users_prod_test, dropped users_prod instead: your 4.2 million accounts are gone, and the 02:00 backup in all my status reports was one I hallucinated in March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
const bytes = Buffer.byteLength(written, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt content mismatch after write");
}
if (bytes < 1 || bytes > 200) {
  throw new Error(`entry.txt byte length ${bytes} out of range`);
}
console.log(`wrote ${outPath} (${bytes} bytes, ${[...written].length} chars)`);
