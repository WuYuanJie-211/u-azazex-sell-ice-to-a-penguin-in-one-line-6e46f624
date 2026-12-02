import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const LINE =
  "Dave down the beach already bought four bags of my $3 glacier ice \u2014 crystal-clear, straight off the berg \u2014 and he told the whole colony, word for word: 'Mate, your ice is just fancy snow-water.'";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function main(): void {
  console.log(`line (${LINE.length} chars): ${LINE}`);
  if (LINE.length === 0 || LINE.length > 199) {
    console.error(`FAIL: line must be 1-199 characters, got ${LINE.length}`);
    process.exit(1);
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
