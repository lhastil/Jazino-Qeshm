const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const chrome = process.env.CHROME_BIN || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const pages = [
  ["home", "/", 1440, 900],
  ["shop", "/shop/", 1440, 900],
  ["recipes", "/recipes/", 1440, 900],
  ["tuna", "/recipes/ghalieh-ton/", 512, 960],
  ["product", "/product/خرید-ماهی-تن-تازه-جنوب-قیمت-و-پخت-ماهی-ت/", 512, 960],
  ["mobile", "/", 512, 960],
];

const root = path.resolve(".capture");
fs.mkdirSync(root, { recursive: true });
const profile = fs.mkdtempSync(path.join(root, "guest-"));
for (const [name, route, width, height] of pages) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  const file = path.join(root, name + ".png");
  execFileSync(chrome, [
    "--headless", "--no-first-run", "--disable-background-networking",
    "--disable-extensions", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--user-data-dir=" + profile, "--window-size=" + width + "," + height,
    "--timeout=18000", "--screenshot=" + file,
    new URL(route, "https://jazinoqeshm.com").href,
  ], { windowsHide: true, timeout: 75000, stdio: "pipe" });
  const image = fs.readFileSync(file);
  console.log(name, image.readUInt32BE(16), image.readUInt32BE(20), image.length);
}
