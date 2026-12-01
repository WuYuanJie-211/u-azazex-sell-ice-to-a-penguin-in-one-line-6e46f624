import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const LINE =
  "Sir, your neighbours already upgraded \u2014 for $2 a bag, I deliver glacier ice so clear your igloo drinks look cloudy, and the penguin next door just texted: 'He bought the good stuff, I bought snow.'";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  if (LINE.length === 0 || LINE.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
  }
  if (LINE !== LINE.trim() || LINE.includes("\n")) {
    throw new Error("line must be a single line with no surrounding whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LINE, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);
  const mode = statSync(OUTPUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`expected mode 0644, got ${mode.toString(8)}`);
  }
  const back = readFileSync(OUTPUT_FILE, { encoding: "utf8" });
  if (back !== LINE) {
    throw new Error("round-trip content mismatch");
  }
}

main();
