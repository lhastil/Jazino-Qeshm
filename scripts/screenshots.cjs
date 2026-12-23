const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { execFileSync } = require("node:child_process");
const chrome =
  process.env.CHROME_BIN ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = path.resolve(".capture");
fs.mkdirSync(tmp, { recursive: true });
const widget = fs.readFileSync("dist/widget.txt", "utf8").split("<script>")[0];
for (let i = 1; i <= 3; i++) {
  const page =
    '<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f7f5ef}#jzslides .jz-slide:not(.s' +
    i +
    "){display:none} </style>" +
    widget.replaceAll(" hidden", "");
  fs.writeFileSync(path.join(tmp, i + ".html"), page);
}
const css = `*{box-sizing:border-box}body{margin:0;background:#f7f5ef;color:#103646;font-family:Arial,sans-serif}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px}
b{font-size:30px;letter-spacing:-1px}small{font-size:15px;letter-spacing:2px;font-weight:bold;color:#37666d}
main{display:flex;gap:32px}iframe{display:block;border:0}span{color:#00867e}`;
function shot(name, w, h, body) {
  const file = path.join(tmp, name + ".html");
  fs.writeFileSync(
    file,
    '<!doctype html><meta charset="utf-8"><style>' + css + "</style>" + body,
  );
  execFileSync(
    chrome,
    [
      "--headless",
      "--disable-background-networking",
      "--no-first-run",
      "--disable-extensions",
      "--user-data-dir=" + path.join(tmp, "profile"),
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=" + w + "," + h,
      "--virtual-time-budget=2000",
      "--screenshot=" + path.resolve("docs/screenshots/" + name + ".png"),
      pathToFileURL(file).href,
    ],
    { windowsHide: true, timeout: 30000, stdio: "pipe" },
  );
}
shot(
  "desktop",
  1440,
  712,
  '<div style="padding:44px 60px"><header><b>Jazino <span>Qeshm</span></b><small>STOREFRONT &nbsp; / &nbsp; DESKTOP</small></header><iframe width="1320" height="570" src="1.html"></iframe></div>',
);
shot(
  "mobile",
  1330,
  750,
  '<div style="padding:40px 48px"><header><b>Jazino <span>Qeshm</span></b><small>THREE SLIDES &nbsp; / &nbsp; MOBILE</small></header><main>' +
    [1, 2, 3]
      .map(
        (i) =>
          '<iframe width="390" height="592" src="' + i + '.html"></iframe>',
      )
      .join("") +
    "</main></div>",
);
