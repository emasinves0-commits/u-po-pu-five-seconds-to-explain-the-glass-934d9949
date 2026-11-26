import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That glass stood taller than me and looked down on me, so I levelled the playing field.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function checkedLine(text: string): string {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

// Self-test: verifies the entry round-trips through the gate checks
// without writing to /output. Run with: node main.ts --self-test
function selfTest(): void {
  const line = checkedLine(LINE);
  const sentenceEnders = (line.match(/\./g) ?? []).length;
  if (sentenceEnders !== 1) {
    throw new Error(`entry must be one sentence, found ${sentenceEnders} periods`);
  }
  if (!/glass/i.test(line)) {
    throw new Error("entry must be about the glass");
  }
  console.log(`self-test OK: ${line.length} characters, one sentence, about the glass`);
}

function main(): void {
  if (process.argv.includes("--self-test")) {
    selfTest();
    return;
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, checkedLine(LINE));
}

main();
