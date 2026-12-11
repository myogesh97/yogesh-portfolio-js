# MUI migration log

Branch `feat/mui-migration`, one commit per phase (`mui: phase N - <name>`), starting from `13d6e37`.

## What changed

- **Styling**: all 16 CSS Modules, `src/styles/global.css`, `src/styles/tokens.css` and `src/lib/cx.js` are gone. Components use MUI components with `sx`. The theme in `src/theme/` is the single source of truth: palette (dark and light), typography (including a custom `mono` variant), breakpoints (640 / 1024), shape, easing, global styles (`MuiCssBaseline`) and component overrides.
- **Stack**: `@mui/material` 9.6.0, `@emotion/react`, `@emotion/styled`, `@mui/icons-material` 9.6.0. `lucide-react` removed. `@mui/lab` not used. Framer Motion kept.
- **Card → panel morph**: preserved. GlassCard is a `motion.div` (layoutId) wrapping `Card` + `CardActionArea`; GlassPanel is a `motion.div` dialog wrapping a glass `Paper`. No MUI Dialog, Modal or Backdrop. The scrim is still a Framer fade.
- **New**: a light colour scheme and a light/dark toggle (`IconButton`, `aria-pressed`) in the top bar. It follows `prefers-color-scheme`, persists in `localStorage`, and a pre-paint script prevents a flash of the wrong theme. `theme-color` follows the scheme.
- **Sections**: the Work index is MUI `Tabs` (vertical on desktop, scrollable pills below 1024px, with `tabpanel` wiring). Contact uses `List`, `Link`, `Button`, and `Snackbar` + `Alert` for "Copied". Résumé uses contained and outlined `Button`s. About and CaseStudy figures are `Paper`/`Card`, and tags are `Chip`s.
- **Build**: `vite.config.js` splits vendor code into `react`, `mui` and `motion` chunks.
- **Tooling**: `npm run check:contrast` (`scripts/contrast-check.mjs`).

## Bundle (production build, gzip)

| | Before | After | Delta |
| --- | --- | --- | --- |
| JS, total | 125.65 kB (1 chunk) | 199.29 kB (react 68.25 + mui 66.70 + motion 41.05 + app 22.78 + runtime 0.51) | **+73.64 kB** |
| CSS | 9.38 kB | 0.65 kB (font-face rules only) | −8.73 kB |
| JS + CSS | 135.03 kB | 199.94 kB | **+64.91 kB** |

This is inside the ~120 kB JS target. All MUI and icon imports are by path; there is no `@mui/lab` and only one copy of Emotion.

## Lighthouse (mobile, preview build, median of 5 interleaved runs per build)

| | Before | After |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| FCP / LCP | 752 / 752 ms | 752 / 752 ms |
| Total Blocking Time | 0 ms | **37 ms** (regression: Emotion injects styles at runtime) |
| CLS | 0 | 0 |

The Phase 0 single runs showed Performance 95 and 100, so one run is noisy; that is why the comparison uses medians.

## Accessibility and QA results

- axe-core, 7 views × 375 / 1280 px × dark / light: **0 violations** (baseline: 0).
- Contrast: every text/surface pair passes 4.5:1 in both schemes; the lowest is 5.01:1.
- Scripted interaction checks, all passing (27): the morph grows from the card and collapses back; Esc, Home button, scrim and browser Back all close; focus returns to the originating card; the focus trap holds; Enter opens a card; the skip link appears on the first Tab; deep links `/#work` and `/#work/<slug>` work; project switching updates the hash, the `01 / 06` counter and focus; "Next project" works; the theme toggle flips and persists; copy-email shows "Copied" and resets after 2.2s; the console is clean.
- Responsive, 320 to 1920 px: no horizontal scroll; every phone touch target is at least 44px.
- Reduced motion: no morph, the ambient light stays still, no spotlight, no pulse.
- Headings: one h1; no skipped levels in any panel.

## Deviations from the prompt

1. **There are 16 CSS Modules, not 17.** `Reveal` never had one.
2. **`useColorMode` is in `src/theme/useColorMode.js`, not `ThemeProvider.jsx`.** Exporting a hook next to a component trips `react-refresh/only-export-components`, which would break the zero-warnings rule.
3. **`@property --lx/--ly` is registered with `CSS.registerProperty`** (`src/theme/registerProperties.js`). Emotion's stylis parser silently drops `@property` rules (checked in the browser), so they can't live in CssBaseline.
4. **Contact's "Copied" announcement still comes from the persistent visually hidden `role="status"` region.** The Snackbar `Alert` is `aria-hidden`. The Snackbar mounts its content only when open and renders outside the `aria-modal` dialog, so a `role="status"` there would be announced unreliably or not at all.
5. **On desktop the Work index uses non-scrollable vertical `Tabs`**, because the rail already scrolls itself. The horizontal strip below 1024px is `variant="scrollable"` with `scrollButtons="auto"`.
6. **There is no `Link` with an external-link icon in CaseStudy.** `src/data/projects.js` has no external URLs, and adding one would mean changing data.
7. **Axe ran through `@axe-core/playwright` instead of `npx @axe-core/cli`.** Same axe-core engine, but it can open each panel and scroll every Reveal into view first.
8. **Three inline `style={{}}` props remain**, on GlassCard, GlassPanel and PhotoTile. They carry `borderRadius`/`boxShadow` through Framer's `style` prop so the morph can scale-correct them; `sx` can't do that.
9. **The focus ring now uses the accent colour** (`primary.main`), as the prompt specifies. It used to be `--text`.

## Known gaps

- **The TopBar is about 14px taller.** The availability label is now an outlined `Chip` and there is a theme toggle, so on desktop the home grid gives up those pixels.
- **TBT goes from 0 to 37 ms on mobile Lighthouse** (Emotion runtime). Scores are unchanged.
- **Light mode is new design work.** It passes contrast, axe and a visual check, but it hasn't had a designer's review.
- **Changing the theme mid-morph isn't handled.** Framer's edge shadows are raw strings picked per scheme, so if the scheme flips during an animation, the shadow switches at the next render. This can't happen through the UI, because the toggle is on the inert home screen.
- **MUI 9 quirks for future edits**:
  - Typography `color` takes `textSecondary` / `textDisabled`, not `text.secondary`.
  - The Tabs flex container class is `MuiTabs-list`.
  - With `cssVariables`, `useTheme().palette` stays on the default scheme; read `theme.colorSchemes[mode]` or `theme.vars`.

## Checklist

- [x] Branch `feat/mui-migration`, one commit per phase, `dist/` and `node_modules/` never committed
- [x] Phase 0 baseline: lint, build sizes, screenshots (`design/baseline/`, gitignored), Lighthouse, axe
- [x] Phase 1 MUI 9.6.0 + Emotion + icons installed without `--force`
- [x] Phase 2 theme: both schemes, typography incl. `mono`, shape, breakpoints, component overrides, `AppThemeProvider`, `useColorMode`, no-flash script, contrast script
- [x] Phase 3 shared components on MUI, shared-layout morph kept
- [x] Phase 4 all five sections + CaseStudy on MUI
- [x] Phase 5 no `*.module.css`, no `lucide-react`, no `cx(`, no `src/styles/`
- [x] Phase 6 responsive, keyboard, axe, reduced motion, bundle, Lighthouse, light mode, console
- [x] Phase 7 README, PRACTICE.md, this log
- [x] `npm run lint`: 0 problems
- [x] `npm run build`: 0 warnings
- [x] Morph works both directions, deep links and browser Back
- [x] Contrast ≥ 4.5:1 in dark and light

### CSS Modules removed

- [x] `src/App.module.css` (App: scrim)
- [x] `src/components/AmbientBackground/AmbientBackground.module.css`
- [x] `src/components/GlassCard/GlassCard.module.css`
- [x] `src/components/GlassPanel/GlassPanel.module.css`
- [x] `src/components/Media/Media.module.css`
- [x] `src/components/Screenshot/Screenshot.module.css`
- [x] `src/components/TopBar/TopBar.module.css`
- [x] `src/sections/Home/Home.module.css`
- [x] `src/sections/Home/PhotoTile.module.css`
- [x] `src/sections/Home/previews.module.css`
- [x] `src/sections/About/AboutPanel.module.css`
- [x] `src/sections/Experience/ExperiencePanel.module.css`
- [x] `src/sections/Contact/ContactPanel.module.css`
- [x] `src/sections/Work/WorkPanel.module.css`
- [x] `src/sections/Work/CaseStudy.module.css`
- [x] `src/sections/Resume/ResumePanel.module.css`
