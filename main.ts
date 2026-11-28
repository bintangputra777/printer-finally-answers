// The Printer Finally Answers — one line, the printer's comeback.
// The office printer, weary after 41,209 sheets, finally speaks up.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I fed 41,209 sheets without a word. One jam, and you hit me — like I wrote the report.";

// Gate self-check: 1-240 characters, not only whitespace.
if (line.length < 1 || line.length > 240 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-240 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
