import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const text = readFileSync(source, "utf8");
const lines = text.split(/\r?\n/);
let word = "";
for (const line of lines) {
  const trimmed = line.trim();
  if (trimmed.length > 0) {
    word = trimmed;
    break;
  }
}
if (word.length < 1 || word.length > 20) {
  throw new Error("Entry must be 1-20 characters long, got " + word.length + ".");
}
if (/\s/.test(word)) {
  throw new Error("Entry must be a single word with no spaces.");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word);
console.log(word);
