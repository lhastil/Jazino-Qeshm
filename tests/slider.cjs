const fs = require("fs"),
  code = fs
    .readFileSync("dist/elementor.html", "utf8")
    .split("<script>")[1]
    .split("</script>")[0];
const slides = [0, 1, 2].map(() => ({ style: {} })),
  x = {
    isConnected: true,
    dataset: {},
    style: {},
    querySelectorAll: () => slides,
    addEventListener() {},
  },
  doc = { getElementById: () => x, addEventListener() {} };
let fn;
new Function(
  "document",
  "requestAnimationFrame",
  "setTimeout",
  "clearTimeout",
  code,
)(
  doc,
  (f) => f(),
  (f, n) => {
    if (n !== 3000) throw Error();
    fn = f;
  },
  () => {},
);
for (let n = 0; n < 7; n++) {
  if (slides.findIndex((s) => s.style.opacity == "1") !== n % 3) throw Error();
  console.log(n * 3, (n % 3) + 1, slides[n % 3].style.transition);
  fn();
}
