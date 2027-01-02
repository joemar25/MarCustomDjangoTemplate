export const defaults = Object.freeze({
  theme: "light",
  fontType: "open-sans",
  fontSize: "text-base",
  contrast: "normal-contrast",
});

export function normalizePreferences(values, options) {
  return Object.fromEntries(
    Object.entries(defaults).map(([key, defaultValue]) => [
      key,
      options[key === "theme" ? "themes" : key].includes(values?.[key])
        ? values[key]
        : defaultValue,
    ]),
  );
}

export function readPreferences(storage, options) {
  const values = {};
  for (const key of Object.keys(defaults)) {
    try {
      values[key] = storage?.getItem(key);
    } catch {
      // A browser can expose localStorage but deny access to it.
    }
  }
  return normalizePreferences(values, options);
}

export function savePreferences(storage, values, options) {
  const normalized = normalizePreferences(values, options);
  let persisted = Boolean(storage);
  for (const [key, value] of Object.entries(normalized)) {
    try {
      storage?.setItem(key, value);
    } catch {
      persisted = false;
    }
  }
  return persisted;
}
