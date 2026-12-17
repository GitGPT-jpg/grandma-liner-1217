// Grandma's funniest one-liner: one text, at most 120 characters.
// The joke works in one read: she treats the family group chat like a
// press conference, signs off like a letter, and the punchline is that
// nobody asked. Written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I missed your call, I was telling the neighbor you got promoted. You didn't, but she was so proud. Love, Grandma";

if (line.length > 120) throw new Error(`line is ${line.length} characters, over the 120 limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
