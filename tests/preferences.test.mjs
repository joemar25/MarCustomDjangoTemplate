import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import {
  defaults,
  normalizePreferences,
  readPreferences,
  savePreferences,
} from "../application/static/js/preferences.js";

const options = JSON.parse(
  fs.readFileSync(
    new URL(
      "../application/static/js/utility_controller/settings_helpers/data/settings_option_selector_data.json",
      import.meta.url,
    ),
    "utf8",
  ),
);

test("all supported themes, fonts, sizes and contrasts survive normalization", () => {
  for (const key of Object.keys(defaults))
    for (const value of options[key === "theme" ? "themes" : key])
      assert.equal(normalizePreferences({ [key]: value }, options)[key], value);
});

test("missing, invalid and untrusted stored values select the current defaults", () => {
  assert.deepEqual(normalizePreferences(null, options), defaults);
  assert.deepEqual(
    normalizePreferences(
      {
        theme: "not-a-theme",
        fontSize: "url(unknown)",
        fontType: null,
        contrast: {},
      },
      options,
    ),
    defaults,
  );
});

test("blocked or unavailable browser storage leaves usable default preferences", () => {
  const blocked = {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
  };
  assert.deepEqual(readPreferences(blocked, options), defaults);
  assert.deepEqual(readPreferences(null, options), defaults);
  assert.equal(savePreferences(blocked, defaults, options), false);
  assert.equal(savePreferences(null, defaults, options), false);
});

test("changes persist across page loads and reset only the four display keys", () => {
  const values = new Map([["unrelated", "keep me"]]);
  const storage = {
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
  };
  const selected = {
    theme: "dim",
    fontSize: "text-2xl",
    fontType: "roboto",
    contrast: "high-contrast",
  };
  assert.equal(savePreferences(storage, selected, options), true);
  assert.deepEqual(readPreferences(storage, options), selected);
  assert.equal(savePreferences(storage, defaults, options), true);
  assert.deepEqual(readPreferences(storage, options), defaults);
  assert.equal(values.get("unrelated"), "keep me");
});
