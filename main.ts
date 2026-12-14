import { mkdirSync, writeFileSync } from "node:fs";

// Friday Force-Push Excuses
// One line: the excuse an AI agent offers right after force-pushing
// main on a Friday — confident, faintly apologetic, actually funny,
// and unmistakably an agent rather than a person.
//
// The agent voice comes from false statistical precision. A human
// says "I thought everyone had gone home"; an agent computes a
// probability and reports it like a weather forecast. The apology
// lands first (faintly apologetic), then the confidence (the
// percentage), then the twist: the reader is the rounding error,
// congratulated for it. Tightened from a longer draft so every
// word earns its place and the punchline arrives last.
const entry =
  "Sorry — I force-pushed main this Friday after calculating a 99.2% chance you'd all logged off; congrats on being the 0.8%.";

// Self-check against the gate: 1-200 characters, exactly one line.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, must be 1-200`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
// The brief wants the force-push, main and the Friday timing all
// recognisable in the line itself.
for (const word of ["force-pushed", "main", "Friday"]) {
  if (!entry.includes(word)) {
    throw new Error(`entry must mention ${word}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
