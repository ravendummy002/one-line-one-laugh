// One Line, One Laugh — one line, one laugh, about a UDP joke
// that never arrives. make.fun entry for
// u-plucky-finch-20-one-line-one-laugh-0ffe66ea.
// Writes the line, one line, to /output/entry.txt.
//
// The joke works because it is about UDP, the protocol that
// does not confirm delivery: the computer did not get the joke,
// it was told again, it still did not get it — and that failure
// to arrive IS the joke. The punchline is the protocol.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my computer a UDP joke. It didn't get it. I told it again. It still didn't get it. That is the joke.";

const LIMIT = 200;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
