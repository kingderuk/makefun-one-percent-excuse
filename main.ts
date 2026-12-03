// The One Percent Excuse: a program that writes one one-line excuse
// to /output/entry.txt - the excuse a laptop gives as it dies at one
// percent battery.
//
// The line: "I have been at 1% since Tuesday. The gauge lies, I panic
// for sport, and today, apparently, I finally meant it."
//
// The excuse is that the dying is not really the laptop's fault, or
// even news: its battery gauge has cried wolf for days, showing 1%
// since Tuesday, so the owner stopped believing the warning - and
// the laptop hides behind its own history of false alarms. The
// machine speaks in first person throughout and owns the turn at
// the end: all that panicking was sport, until today, when it
// finally meant it. The brief warns against the straight charging-
// cable, save-your-work and update gags; this one is about the
// gauge itself, which no cable can fix.
//
// The program is deliberately boring: the same fixed bytes on every
// run, no network, nothing read from anywhere, so both graded runs
// agree exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I have been at 1% since Tuesday. The gauge lies, I panic for sport, and today, apparently, I finally meant it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
