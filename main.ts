// The Router's Alibi — a single comedic line from a WiFi router.
// The program writes the line to /output/entry.txt with no trailing
// newline, so the file holds exactly the line the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped you mid-sentence because I just found out your password is 'password123', and honestly, I've lost respect.";

// The gate only accepts 1–140 characters, so fail loudly rather than
// ever writing a line the judge would refuse.
if (line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
