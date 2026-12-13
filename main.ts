// One Line: The Funniest Excuse for Being Late
// Entry for make.fun bounty u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.
// One excuse line (at most 200 characters), specific and deadpan,
// written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft dragged in a tow truck and a long explanation; revised
// down to the lake and Dale's 4 mph tractor so the joke lands in two
// seconds, with the date doing the specific-and-absurd work.
const LINE =
  "Sorry I'm late. I took my grandpa's famous 1974 shortcut; it's a lake now, and Dale's tractor only goes 4 mph.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
