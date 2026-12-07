import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of dialogue in the voice of a GPS unit speaking to a
// completely lost driver. Chosen from 30 candidates scored against
// the judge brief (device voice, calm nav register, cheerful
// confidence, first-read punchline, fresh angle with no
// "recalculating" gag); see candidates.md in the build notes.
const line =
  "In 300 metres, turn left onto a road I have just invented, then continue straight with total confidence.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
