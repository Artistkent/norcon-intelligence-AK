# UI Redesign — Sleek Modern Theme + Dark/Light Mode

Branch: `ui/uber-redesign`

This branch is **UI only**. No business logic, data flow, API calls, or component structure were changed — only styling, plus a new theming layer.

## Goals

1. Make the app look sleek and modern (Uber-inspired: deep charcoal surfaces, generous spacing, confident green accent, layered depth).
2. Add a working dark/light mode with instant switching, persistence, and OS-preference default.
3. Keep every existing screen's layout and structure intact — visual depth was added, not stripped.

## What changed

### New files

| File | Purpose |
| --- | --- |
| `src/theme.js` | Single source of truth for the palette. Exports the live `C` object plus `DARK`/`LIGHT` palettes and the mode API. |
| `src/components/ThemeToggle.jsx` | The toggle button (`<ThemeToggle/>`, or `<ThemeToggle compact/>` for icon-style) and the `useThemeMode()` hook. |
| `src/theme.css` | Global page chrome only — scrollbars, focus rings, body font and colour transition. |

### Modified files

- **~30 component files** — each previously declared its own copy-pasted `const C = {...}` palette. These are now `import { C } from ".../theme.js"`. No other change to those files beyond colour-token usage.
- **15 files** had module-level style constants (`inp`, `RACI_COLORS`, `STATUS_COLORS`, `SENTIMENT_COLORS`, `decColor`) converted to getter form so they resolve lazily instead of freezing the startup colours.
- `index.html` — pre-mount inline script to prevent a flash of the wrong theme.
- `src/main.jsx` — imports `./theme.css`.
- `src/layers/LandingScreen.jsx`, `OperatingLayer.jsx`, `ProjectSetup.jsx` — restyled for depth and wired up with the toggle.

## Visual direction

- **Dark (default):** near-black charcoal base (`#0A0C0E`) with raised surfaces, subtle radial-gradient backdrops, and layered shadows so cards actually sit above the page.
- **Light:** soft off-white base (`#F5F7F9`) with white cards and a darker green accent (`#0F9D63`) so accent-on-white stays readable.
- Accent buttons use a soft gradient plus a glow shadow rather than a flat fill.
- Topbars use a translucent background with `backdrop-filter: blur()`.

## How the theming works

The app styles everything with inline `style={{}}` objects and frequently builds alpha values by string concatenation — e.g. `C.accent + "22"` or `` `1px solid ${C.border}44` ``. CSS custom properties can't be concatenated like that, so `var(--accent)` was not an option.

Instead, `theme.js` exports **one object whose identity never changes**:

```js
export const C = { ...DARK };

function applyPalette(mode) {
  Object.assign(C, mode === "light" ? LIGHT : DARK); // mutate in place
}
```

Because `C` is mutated rather than replaced, every existing `import { C }` stays valid. A small subscription store then forces React to repaint:

```js
import { useThemeMode } from "../components/ThemeToggle.jsx";

function MyScreen() {
  useThemeMode(); // re-renders this subtree when the mode changes
  ...
}
```

`useThemeMode()` is called in `App`, `LandingScreen`, `OperatingLayer`, `ProjectSetup`, `TierSelect` and `PMSetup`. Children repaint because their parent does.

### Extra depth tokens

Beyond raw colours, the palette carries tokens tuned separately per mode:

`appBg` · `topbarBg` · `cardShadow` · `topbarShadow` · `accentGlow` · `accentSoft` · `accentSoftHover` · `onAccent`

Use `C.onAccent` for text sitting on an accent background rather than a hardcoded `#fff`.

### Persistence and defaults

- Stored under `localStorage["norcon_theme"]`.
- Falls back to `prefers-color-scheme` when nothing is stored.
- `applyDocumentTheme()` sets `document.documentElement.dataset.theme`, which `theme.css` and `index.html` key off.
- The inline script in `index.html` runs before the bundle loads, so there's no flash on refresh.

## Where the toggle lives

- Landing screen — top right
- Project Setup → Tier selection — stepper header
- Project Setup → Project Details — stepper header
- Project Setup → conversational wizard — beside *Review Data* / *Log out*
- Project Setup → sheet review — beside *Review Data* / *Log out*
- Operating Layer topbar — compact icon toggle

The setting is global, so deeper screens inherit it automatically.

## Adding a new themed screen

1. `import { C } from "<path>/theme.js"` — never redeclare a local palette.
2. Call `useThemeMode()` if the component is a route/screen root.
3. If you need a module-level style object derived from `C`, use getters:
   ```js
   const inp = { get background() { return C.surface2; } };
   ```
4. Prefer `C.onAccent` over `#fff` on accent backgrounds.

## Verification

- `npm run build` passes. The two warnings (xlsx dynamic/static import, >500 kB chunk) are pre-existing and unrelated.
- Both modes checked in-browser across the landing screen, tier selection, project details and the operating layer; the toggle switches instantly and survives a reload.
