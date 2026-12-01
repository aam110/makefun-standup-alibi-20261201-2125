import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  // Deadpan alibi: one concrete image (locked out in slippers),
  // one specific time and price, twist in the last phrase.
  "I missed standup because I locked myself out at 6:52 in my slippers, and the locksmith charged me forty dollars to judge my life choices.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
