import assert from "node:assert/strict";

const origin = process.env.STARTER_TEST_ORIGIN || "http://127.0.0.1:8000";
const assets = new Set();
for (const route of [
  "/",
  "/home/",
  "/index/",
  "/guest/",
  "/guest/index/",
  "/settings/",
]) {
  const response = await fetch(new URL(route, origin), {
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, 200, route);
  const html = await response.text();
  assert.ok(
    html.includes("Original starter built before I used AI coding tools."),
    `${route}: historical context missing`,
  );
  assert.ok(
    html.includes("Interface refreshed with AI assistance in January 2027."),
    `${route}: refresh attribution missing`,
  );
  for (const [, href] of html.matchAll(
    /(?:href|src)="(\/application\/static\/[^\"]+)"/g,
  ))
    assets.add(href);
  if (route === "/settings/") {
    assert.ok(html.includes('id="preference-status"'));
    for (const id of [
      "theme-selector",
      "font-type-selector",
      "font-size-selector",
      "contrast-selector",
    ])
      assert.ok(html.includes(`id="${id}"`), id);
  }
  console.log(`PASS 200 ${route}`);
}
for (const asset of assets) {
  const response = await fetch(new URL(asset, origin), {
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, 200, asset);
  const type = response.headers.get("content-type");
  if (asset.endsWith(".css")) assert.match(type, /text\/css/);
  if (asset.endsWith(".js"))
    assert.match(type, /(?:application|text)\/javascript/);
  if (asset.endsWith(".png")) assert.match(type, /image\/png/);
  assert.ok((await response.arrayBuffer()).byteLength > 0, asset);
  console.log(`PASS asset ${asset}`);
}
const missing = await fetch(new URL("/not-a-page/", origin));
assert.equal(missing.status, 404);
assert.ok((await missing.text()).includes("Back to overview"));
console.log("PASS custom 404");
