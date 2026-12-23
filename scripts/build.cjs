const fs = require("node:fs");
fs.mkdirSync("dist", { recursive: true });
for (const stage of ["preview", "widget", "uploads", "autoplay"]) {
  require("../src/hero/" + stage + ".cjs");
}
