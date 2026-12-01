// usage: npm run new -- <day>
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const day = process.argv[2];
if (!day) {
  console.error("usage: npm run new -- <day>");
  process.exit(1);
}

const dir = `src/day${day.padStart(2, "0")}`;
if (existsSync(dir)) {
  console.error(`${dir} exists`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/input.txt`, "");
writeFileSync(`${dir}/example.txt`, "");
writeFileSync(
  `${dir}/index.ts`,
  `import { lines, readInput } from "../utils/input.ts";

const part1 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};

const part2 = (input: string) => {
  const rows = lines(input);
  return rows.length;
};

const example = readInput(import.meta.url, "example.txt");
const input = readInput(import.meta.url);

console.log("part1 example:", part1(example));
console.log("part1:", part1(input));
console.log("part2 example:", part2(example));
console.log("part2:", part2(input));
`,
);
console.log(`created ${dir}`);
