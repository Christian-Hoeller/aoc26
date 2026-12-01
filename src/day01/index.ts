import { lines, readInput } from "../utils/input.ts";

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
