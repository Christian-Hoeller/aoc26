import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// read input.txt (or other file) next to calling module: readInput(import.meta.url)
export const readInput = (moduleUrl: string, file = "input.txt"): string =>
  readFileSync(join(dirname(fileURLToPath(moduleUrl)), file), "utf8").trimEnd();

export const lines = (input: string): string[] => input.split("\n");
