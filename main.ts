// Loaf Achieved: a flour-dusted robot's first sourdough.
// Copies the entry image to /output/entry.png and exits.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.png"), "/output/entry.png");
console.log("Loaf achieved: wrote /output/entry.png");
