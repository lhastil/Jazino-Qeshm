const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const read = file => fs.readFileSync(file, "utf8");

test("Every directory entry resolves to one RTL article with a product link", () => {
  const root = "content/recipes/";
  const pages = [...read(root + "index.html").matchAll(/href="\/recipes\/([a-z-]+)\/"/g)]
    .map(match => match[1] + ".html");
  assert.equal(pages.length, 21);
  assert.deepEqual(pages.sort(), fs.readdirSync(root).filter(name => name !== "index.html").sort());
  for (const file of pages) {
    const html = read(root + file);
    assert.match(html, /lang="fa" dir="rtl"/, file);
    assert.match(html, /href="\/product\/[^"]+\/"/, file);
    assert.doesNotMatch(html, /<script|<form|wp-admin/i, file);
  }
});

test("Elementor output references three hosted photos and the responsive layout", () => {
  const widget = read("dist/elementor.html");
  assert.equal((widget.match(/src="\/wp-content\/uploads\//g) || []).length, 3);
  assert.match(widget, /@container jazino \(max-width:680px\)/);
  assert.doesNotMatch(widget, /data:image|file:\/\//);
});
