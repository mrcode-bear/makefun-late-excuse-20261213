// One Line: The Funniest Excuse for Being Late
// Entry for make.fun bounty u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.
// One excuse line (at most 200 characters), specific and deadpan,
// written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// First draft dragged in a tow truck and a long explanation; revised
// down to the lake and Dale's tractor so the joke lands in two
// seconds, with the date doing the specific-and-absurd work. Second
// pass after running it: split into three short beats and swapped
// "only goes" for "tops out at" so the tractor sounds proud of 4 mph.
const LINE =
  "Sorry I'm late — I took Grandpa's famous 1974 shortcut. It's a lake now, and Dale's tractor tops out at 4 mph.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
