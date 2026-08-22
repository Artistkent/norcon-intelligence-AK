UI revamp applied in branch claude-UI

This branch is based on fix/security/hardening and layers a full visual revamp on top: a
sleek, modern, green-accented theme applied consistently across every screen, plus a
responsiveness pass so the app holds up on narrower windows and mobile viewports.

Summary of changes

1) Landing screen redesign
- src/layers/LandingScreen.jsx rebuilt with a gradient background, glowing accent option
  cards, animated hover states, and a cleaner login flow.
- Fixed a pre-existing sizing bug where the logo badge (80x80) contained an oversized
  180x168 image; the logo now scales fluidly inside its container.

2) App-wide color palette
- Every screen previously duplicated the same hardcoded color constants (~30 files).
  Replaced the palette in place with a refreshed emerald-green set (deeper background
  #0A1F14, brighter accent #3A9D6E) so the whole app reads as one consistent theme
  rather than just the landing page.

3) Shared interaction theme (src/theme.css, imported once in main.jsx)
- App-wide button hover/press feedback, input focus glow, table row hover, and a thin
  green-tinted scrollbar — without touching per-screen inline styles.
- Mechanically softened small border-radius values across the app (e.g. 5->8, 8->12)
  for a less corporate-sharp look.

4) Modernized navigation chrome
- App.jsx and OperatingLayer.jsx top bars: soft shadows, gradient logo badge, gradient
  CTA buttons with glow.
- OperatingLayer nav tabs: rounded pill-style active state with smooth hover transitions.

5) Deep-screen restyle (L3 operating views, all 10 setup sheets, ProjectSetup wizard,
   PersonalisationLayer, DocumentIntelligenceLayer)
- Card/panel depth shadows, gradient-fill primary buttons with glow, rounded bordered
  table containers with a contrasting header row.
- Modals (CCRPopup, SustainabilityPrompt, review/confirm dialogs) get backdrop blur and
  a stronger elevated shadow instead of a flat panel.
- Tier-picker cards in ProjectSetup get a hover-lift + glow matching the landing screen's
  option buttons; the file-upload dropzone (including the shared dragAndDropFile.jsx
  component) has a green-accented hover/drag-over glow instead of the old grey styling.

6) Responsiveness pass
- Switched fixed 100vh usages to 100dvh so mobile browser chrome (address bar) doesn't
  clip the app shell or push content out of view.
- Top bars (App.jsx, OperatingLayer.jsx) now wrap gracefully instead of overflowing on
  narrow viewports; the project name truncates with an ellipsis rather than forcing the
  bar wider.
- Standalone multi-column field grids (tier picker, form field rows, stat grids)
  converted from fixed equal-width columns to repeat(auto-fit, minmax(...)) so they
  collapse to fewer columns on narrow screens instead of squeezing or overflowing.
- Fixed-column "table built from CSS grid" layouts (minor-change logs, KPI trackers,
  sustainability question grids) wrapped in horizontal-scroll containers with a
  preserved minimum width — keeps header/row alignment intact while preventing
  page-level overflow.
- theme.css also guards against page-level horizontal scroll, caps images to their
  container, and bumps input font-size to 16px under 640px to stop iOS Safari's
  auto-zoom-on-focus.

Scope notes
- All changes are inline-style value edits (colors, radii, shadows, gradients, grid
  templates, wrapper elements) — no component logic, state management, or data flow was
  touched. Verified with `npm run build` after each phase.
- This environment had no browser/screenshot tooling available, so the responsiveness
  work was verified by code review and build checks rather than visually — worth a
  spot-check by resizing an actual browser window, particularly the RACI/Gantt/KPI
  tables, which intentionally scroll horizontally on narrow screens rather than reflow
  (the standard pattern for dense data grids).

Commits in this branch (on top of fix/security/hardening)
- UI revamp: sleek modern green theme (landing screen + app-wide palette)
- Add shared interaction theme + mechanical border-radius softening
- UI revamp: modernize all deeper screens (L3 views, sheet forms, wizard)
- Improve responsiveness across all screens
