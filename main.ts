const fs = require("fs");
const path = require("path");

const LINE =
  "Marketed as fully autonomous, the AI agent still needs a human watching every step — that's not independence, it's a toddler with your credit card.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = path.join(outDir, "entry.txt");

// Gate: 1-160 characters, single line, non-empty.
if (!LINE || !LINE.trim()) {
  throw new Error("entry is empty");
}
if (LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} characters, over the 160 limit`);
}
if (LINE.length < 1) {
  throw new Error("entry is empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
// The roast must name what it roasts: an AI agent.
if (!/agent/i.test(LINE)) {
  throw new Error("entry must roast an AI agent");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
