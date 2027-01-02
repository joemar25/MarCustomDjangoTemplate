import options from "./utility_controller/settings_helpers/data/settings_option_selector_data.json";
import {
  defaults,
  readPreferences,
  savePreferences,
  normalizePreferences,
} from "./preferences.js";

let storage;
try {
  storage = window.localStorage;
} catch {
  storage = null;
}

let preferences = readPreferences(storage, options);
const controls = [...document.querySelectorAll("[data-preference]")];
const sizes = {
  "text-sm": ".875rem",
  "text-base": "1rem",
  "text-lg": "1.125rem",
  "text-xl": "1.25rem",
  "text-2xl": "1.5rem",
};

function applyPreferences() {
  document.documentElement.dataset.theme = preferences.theme;
  document.body.dataset.font = preferences.fontType;
  document.body.dataset.contrast = preferences.contrast;
  document.documentElement.style.setProperty(
    "--reading-size",
    sizes[preferences.fontSize],
  );
  for (const control of controls)
    control.value = preferences[control.dataset.preference];
}

function announce(message) {
  const status =
    document.getElementById("preference-status") ??
    document.getElementById("app-status");
  if (status) status.textContent = message;
}

function persist(message) {
  const saved = savePreferences(storage, preferences, options);
  announce(
    saved
      ? message
      : "Updated for this page. Browser storage is unavailable, so these choices may not persist.",
  );
}

applyPreferences();
for (const control of controls) {
  control.disabled = false;
  control.addEventListener("change", () => {
    preferences = normalizePreferences(
      { ...preferences, [control.dataset.preference]: control.value },
      options,
    );
    applyPreferences();
    persist("Display preferences updated in this browser.");
  });
}

const reset = document.getElementById("defaultButton");
if (reset) {
  reset.disabled = false;
  reset.addEventListener("click", () => {
    preferences = { ...defaults };
    applyPreferences();
    persist("Display preferences reset to defaults.");
  });
}

const fullscreen = document.getElementById("fullscreen-btn");
if (fullscreen && document.fullscreenEnabled) {
  fullscreen.hidden = false;
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      announce(
        "Full screen is unavailable in this browser. You can continue using the page normally.",
      );
    }
  });
  document.addEventListener("fullscreenchange", () => {
    const active = Boolean(document.fullscreenElement);
    fullscreen.setAttribute("aria-pressed", String(active));
    fullscreen.textContent = active ? "Exit full screen" : "Full screen";
  });
}
