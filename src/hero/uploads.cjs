const fs = require("fs");
let n = 0,
  s = fs
    .readFileSync("dist/widget.txt", "utf8")
    .replace(
      /data:image\/jpeg;base64,[a-zA-Z0-9+/=]+/g,
      () =>
        "/wp-content/uploads/2026/12/" +
        ["کشتی", "ماهی-فروشی", "سه-ماهی"][n++] +
        ".jpeg",
    );
fs.writeFileSync("dist/optimized.txt", s);
console.log(s.length, n);
