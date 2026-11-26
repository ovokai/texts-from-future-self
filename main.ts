// Texts From Your Future Self — make.fun entry
// Writes one funny text message from my future self to /output/entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// The message itself: future me, reporting back with love and mild alarm.
const MESSAGE =
  "It's future you. Quick heads-up: the plant you've been watering for " +
  "two years is plastic, the 'we should catch up' guy never catches up, " +
  "and yes, you still owe Mom a call. Do that one today.";

const MAX_CHARS = 200;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry text is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  // It must arrive as ONE text message: no line breaks, no stray padding.
  if (/[\r\n]/.test(text)) {
    throw new Error("entry text must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry text must not have leading or trailing spaces");
  }
}

function writeEntry(text: string): string {
  const targets = ["/output/entry.txt", "./output/entry.txt"];
  let lastError: unknown = null;
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text, "utf8");
      return target;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("could not write entry");
}

function main(): void {
  validate(MESSAGE);
  const written = writeEntry(MESSAGE);
  console.log(`wrote ${MESSAGE.length} chars to ${written}`);
  console.log(`message: ${MESSAGE}`);
}

main();
