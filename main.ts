import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "My brother said get a roommate to split the rent; he split, and left me the rent, his cat, and his mother.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession + "\n", "utf8");
