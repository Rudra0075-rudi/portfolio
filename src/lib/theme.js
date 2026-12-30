// Accent themes. Each one also rotates the Spline orb's hue so it matches.
export const themes = {
  aqua: { label: "Aqua", accent: "79 240 216", accent2: "198 255 94", hot: "255 122 89", orbHue: "0deg" },
  lime: { label: "Lime", accent: "198 255 94", accent2: "79 240 216", hot: "255 122 89", orbHue: "-85deg" },
  ember: { label: "Ember", accent: "255 140 82", accent2: "255 212 102", hot: "79 240 216", orbHue: "-150deg" },
  plasma: { label: "Plasma", accent: "255 102 214", accent2: "120 190 255", hot: "255 212 102", orbHue: "140deg" },
};

const KEY = "rjms-theme";

export const currentTheme = () => document.documentElement.dataset.theme || "aqua";

export function applyTheme(name, { persist = true } = {}) {
  const theme = themes[name];
  if (!theme) return false;
  const root = document.documentElement;
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-2", theme.accent2);
  root.style.setProperty("--hot", theme.hot);
  root.style.setProperty("--orb-hue", theme.orbHue);
  root.dataset.theme = name;
  if (persist) {
    try {
      localStorage.setItem(KEY, name);
    } catch {
      /* storage blocked; the theme still applies for this visit */
    }
  }
  window.dispatchEvent(new CustomEvent("portfolio:theme", { detail: name }));
  return true;
}

export function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    /* ignore */
  }
  applyTheme(saved && themes[saved] ? saved : "aqua", { persist: false });
}

// Intro plays once per browser session, and never for reduced-motion visitors.
const BOOT_KEY = "rjms-booted";
export function shouldBoot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(BOOT_KEY);
  } catch {
    return false;
  }
}
export function markBooted() {
  try {
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch {
    /* ignore */
  }
}
