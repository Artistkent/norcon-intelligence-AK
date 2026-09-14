// Central theme palette.
//
// The whole app styles itself with inline `style={{...}}` objects that read from
// a palette object `C`, often building alpha variants by string concatenation
// (e.g. `C.accent + "22"`). That rules out plain CSS variables, so instead every
// module imports the same live palette object from here. Switching theme mutates
// that object in place and bumps a subscription counter, so React re-renders pick
// up the new colours without any component needing to change how it reads `C`.

const STORAGE_KEY = "norcon_theme";

export const DARK = {
  bg:"#0A0C0E", surface:"#101418", surface2:"#151B20", border:"#24313A",
  accent:"#18C37E", accentL:"#36D69B",
  sage:"#F3F6F8", sageDim:"#C3D0D9", dim:"#9DB0BC", muted:"#7F93A0",
  risk:"#FF6B6B", milestone:"#F5B74F", activity:"#45D3A1",
  deliverable:"#4FA8F0", stakeholder:"#A98BF0", issue:"#F0834F",
  opp:"#A98BF0", purple:"#A98BF0",
  // Backdrop gradient + elevation, tuned per mode.
  appBg:"radial-gradient(1200px 500px at 20% -10%, #173126 0%, #0A0C0E 45%)",
  topbarBg:"rgba(16,20,24,0.92)",
  cardShadow:"0 24px 50px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.02)",
  topbarShadow:"0 8px 24px rgba(0,0,0,.28)",
  accentGlow:"0 10px 24px rgba(24,195,126,.28)",
  accentSoft:"linear-gradient(180deg, rgba(24,195,126,.16), rgba(24,195,126,.08))",
  accentSoftHover:"linear-gradient(180deg, rgba(24,195,126,.22), rgba(24,195,126,.12))",
  onAccent:"#062015",
};

export const LIGHT = {
  bg:"#F5F7F9", surface:"#FFFFFF", surface2:"#EEF2F5", border:"#D5DEE5",
  accent:"#0F9D63", accentL:"#0B8552",
  sage:"#101820", sageDim:"#33424E", dim:"#4C5E6B", muted:"#6B7C89",
  risk:"#D14343", milestone:"#B77A10", activity:"#0E9B6B",
  deliverable:"#1F6FB2", stakeholder:"#6B4FBF", issue:"#C4622B",
  opp:"#6B4FBF", purple:"#6B4FBF",
  appBg:"radial-gradient(1200px 500px at 20% -10%, #E3F3EB 0%, #F5F7F9 45%)",
  topbarBg:"rgba(255,255,255,0.92)",
  cardShadow:"0 18px 40px rgba(16,24,32,.10), inset 0 1px 0 rgba(255,255,255,.7)",
  topbarShadow:"0 6px 18px rgba(16,24,32,.08)",
  accentGlow:"0 10px 24px rgba(15,157,99,.22)",
  accentSoft:"linear-gradient(180deg, rgba(15,157,99,.14), rgba(15,157,99,.06))",
  accentSoftHover:"linear-gradient(180deg, rgba(15,157,99,.20), rgba(15,157,99,.10))",
  onAccent:"#FFFFFF",
};

const PALETTES = { dark: DARK, light: LIGHT };

function readStoredMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia?.("(prefers-color-scheme: light)").matches) return "light";
  } catch { /* storage or matchMedia unavailable */ }
  return "dark";
}

let mode = typeof window === "undefined" ? "dark" : readStoredMode();

// Live palette — mutated in place so existing `import { C }` references stay valid.
export const C = { ...PALETTES[mode] };

const listeners = new Set();

function applyDocumentTheme() {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = mode;
  document.body.style.background = C.bg;
  document.body.style.color = C.sage;
  document.documentElement.style.colorScheme = mode;
}

export function getThemeMode() {
  return mode;
}

export function setThemeMode(next) {
  if (!PALETTES[next] || next === mode) return;
  mode = next;
  Object.assign(C, PALETTES[mode]);
  try { localStorage.setItem(STORAGE_KEY, mode); } catch { /* ignore */ }
  applyDocumentTheme();
  listeners.forEach(fn => fn(mode));
}

export function toggleThemeMode() {
  setThemeMode(mode === "dark" ? "light" : "dark");
}

export function subscribeTheme(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

applyDocumentTheme();
