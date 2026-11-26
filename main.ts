// Two Lines to Your Past Self — writes the entry text to /output/entry.txt.
// Node 22, standard library only, deterministic: the text is a fixed literal.
import { mkdirSync, writeFileSync } from "node:fs";

const text = [
  "On June 9th, over dinner, when Mom asks how Chicago really is, don't say 'great' — tell her you're lonely.",
  "That lie made her plan visits around a life you'd already left, and only saying the truth started your Sunday calls.",
].join("\n");

// The gate demands UTF-8 text of 1 to 280 characters, not only white space;
// fail fast at build time rather than let the gate refuse the entry.
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry text out of gate range: ${text.length} chars`);
}
if (text.trim().length === 0) {
  throw new Error("entry text is only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
