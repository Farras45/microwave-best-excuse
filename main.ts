import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

// The entry is one line, built from named parts so each beat is visible.
const scenePart =
  "I was mid-pirouette when your timer went off, ";
const escalationPart =
  "so your dinner got the full ice show and none of the heat ";
const punchPart = "— ten out of ten, still frozen";

const ENTRY = scenePart + escalationPart + punchPart;

// Guard: the bounty wants a single line of 1–280 chars.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1–280 chars, got ${ENTRY.length}`);
}

// Clear only the CONTENTS of /output (never the directory itself:
// /output is the grader's mount, so removing the directory itself would
// break the mount; deleting its contents is safe).
function clearOutputContents(): void {
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/output")) {
    rmSync(`/output/${name}`, { recursive: true, force: true });
  }
}

clearOutputContents();

writeFileSync("/output/entry.txt", ENTRY, "utf8");
