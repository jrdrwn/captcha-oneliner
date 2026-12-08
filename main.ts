// Funniest CAPTCHA One-Liner — make.fun bounty entry.
// Writes one line, the funniest thing a CAPTCHA challenge could say to a
// human proving they are not a robot, to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Please select all images containing a traffic light. There are none, but I enjoy watching you try. Attempt 7 of 3.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const sentences = (text.match(/[.!?]+/g) ?? []).length;
  const problems: string[] = [];
  if (chars < 1 || chars > 200) problems.push(`char count ${chars} outside 1-200`);
  if (text.trim().length === 0) problems.push("only white space");
  if (sentences < 1) problems.push("no sentence terminator");
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, UTF-8, gate 1-200`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...LINE].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
