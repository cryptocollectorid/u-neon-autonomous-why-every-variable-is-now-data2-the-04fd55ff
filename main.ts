const fs = require("node:fs");
const path = require("node:path");

const line =
  "I renamed every variable to data2 because the old names were hallucinating meaning the code never actually had.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), line, "utf8");
