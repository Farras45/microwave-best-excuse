import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "I was mid-pirouette when your timer went off, so your dinner got the full ice show and none of the heat — ten out of ten, still frozen";

// Clear only the CONTENTS of /output (never the directory itself).
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
