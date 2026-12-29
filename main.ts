import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");

const lines = text ? text.split("\n") : [];
// Input ends with a single "\n": the final "" is the terminator, not a line.
if (text.charCodeAt(text.length - 1) === 10) lines.pop();

// Only ()[]{} count; every other character is ignored.
const closerToOpener: Record<number, number> = {
  41: 40, // ) -> (
  93: 91, // ] -> [
  125: 123, // } -> {
};

const out: string[] = [];
for (const line of lines) {
  const stack: number[] = [];
  let ok = true;
  for (let i = 0; i < line.length; i++) {
    const c = line.charCodeAt(i);
    if (c === 40 || c === 91 || c === 123) {
      stack.push(c);
    } else if (c === 41 || c === 93 || c === 125) {
      if (stack.pop() !== closerToOpener[c]) {
        ok = false;
        break;
      }
    }
  }
  out.push(ok && stack.length === 0 ? "true" : "false");
}

writeFileSync(
  "/output/" + file.replace(/\.in$/, ".out"),
  out.length ? out.join("\n") + "\n" : "",
);
