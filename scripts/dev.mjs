// usage: npm run dev -- <day>   (watch)
//        npm start -- <day>     (run once)
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const args = process.argv.slice(2);
const once = args.includes("--once");
const day = args.find((a) => !a.startsWith("--"));

if (!day) {
  console.error("usage: npm run dev -- <day>");
  process.exit(1);
}

const entry = `src/day${day.padStart(2, "0")}/index.ts`;
if (!existsSync(entry)) {
  console.error(`${entry} missing. run: npm run new -- ${day}`);
  process.exit(1);
}

// watch .txt inputs too, so editing example input reruns
const tsxArgs = once ? [entry] : ["watch", "--clear-screen=false", "--include", "src/**/*.txt", entry];
spawn("node_modules/.bin/tsx", tsxArgs, { stdio: "inherit" }).on("exit", (code) => process.exit(code ?? 0));
