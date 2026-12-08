const fs = require("node:fs");
const path = require("node:path");

// Revised line: "hallucinated" instead of "were hallucinating" — one
// tight verb keeps the flat agent confidence while the joke lands faster.
// The hook stays the same: variable names as agents hallucinating meaning
// the code never had, which is specific, surprising, and deadpan.
const line =
  "I renamed every variable to data2 because the old names hallucinated meaning the code never actually had.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), line, "utf8");
