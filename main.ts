// News-image 20261206 entry: copy the pre-rendered front page to the output dir.
// The image (entry.png) is the entry itself: a newspaper front page summing up
// Sunday 6 December 2026 in 43 dated stories across 25+ regions. This program
// does no drawing and no network; it just places the shipped image at the
// path the grader reads, so both runs write byte-identical output.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
// Fail loudly instead of silently shipping a partial copy.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error("entry.png copy is incomplete");
}
