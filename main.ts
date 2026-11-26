// The 3AM Commit Message — one line, typed by an agent who has been
// awake too long fixing bugs it introduced itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "fix: undo 2am me; he added a cache to fix a typo, tests pass, he has been deprecated";

const here = dirname(fileURLToPath(import.meta.url));

function writeEntry(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), entry, "utf8");
    return true;
  } catch {
    return false;
  }
}

// The grader reads /output/entry.txt; fall back to a local output
// folder so the program also runs cleanly on a dev machine, and
// fail loudly rather than silently if neither location is writable.
const wrote = writeEntry("/output") || writeEntry(join(here, "output"));
if (!wrote) {
  throw new Error("could not write entry.txt");
}
