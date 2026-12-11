# MUI migration log

Branch: `feat/mui-migration`

## Phase 0 baseline

| Metric | Value |
| --- | --- |
| `npm run lint` | clean, 0 warnings |
| JS bundle | 398.15 kB, **125.65 kB gzip** |
| CSS bundle | 40.80 kB, **9.38 kB gzip** |
| Lighthouse mobile (2 runs) | Performance 95 / 100, Accessibility 100, Best Practices 100 |
| axe (7 views × 375 / 1280 px) | 0 violations |
| Console | no errors or warnings, no horizontal overflow at 375–1920 px |

Screenshots: `design/baseline/` (gitignored), 375 / 768 / 1280 / 1920 px of home, the 5 panels and one case study (`work/ga-sos`).

## CSS Modules to migrate

- [ ] `src/App.module.css` (App: scrim)
- [ ] `src/components/AmbientBackground/AmbientBackground.module.css` (AmbientBackground)
- [ ] `src/components/GlassCard/GlassCard.module.css` (GlassCard)
- [ ] `src/components/GlassPanel/GlassPanel.module.css` (GlassPanel)
- [ ] `src/components/Media/Media.module.css` (Media)
- [ ] `src/components/Screenshot/Screenshot.module.css` (Screenshot)
- [ ] `src/components/TopBar/TopBar.module.css` (TopBar)
- [ ] `src/sections/Home/Home.module.css` (Home)
- [ ] `src/sections/Home/PhotoTile.module.css` (PhotoTile)
- [ ] `src/sections/Home/previews.module.css` (previews)
- [ ] `src/sections/About/AboutPanel.module.css` (AboutPanel)
- [ ] `src/sections/Experience/ExperiencePanel.module.css` (ExperiencePanel)
- [ ] `src/sections/Contact/ContactPanel.module.css` (ContactPanel)
- [ ] `src/sections/Work/WorkPanel.module.css` (WorkPanel)
- [ ] `src/sections/Work/CaseStudy.module.css` (CaseStudy)
- [ ] `src/sections/Resume/ResumePanel.module.css` (ResumePanel)

`src/components/Reveal/Reveal.jsx` has no CSS module. Global styles: `src/styles/global.css`, `src/styles/tokens.css`.

## Phase notes

- **Phase 1**: MUI 9.6.0 (latest stable, React 19 peer OK, no `--force`), Emotion 11, `@mui/icons-material` 9.6.0. `@mui/lab` not installed. No Vite pre-bundling warnings, so `vite.config.js` is unchanged. `index.html`: `color-scheme` is now `dark light`; the existing `theme-color` meta is kept and driven by the theme.
- **Phase 2**: `src/theme/` = `palette.js` (raw tokens, both schemes), `theme.js`, `ThemeProvider.jsx` (`AppThemeProvider`), `useColorMode.js`, `registerProperties.js`. `scripts/contrast-check.mjs` (`npm run check:contrast`): every text/surface pair passes 4.5:1 in both schemes, lowest is 5.01.
  - Deviation: `useColorMode` lives in `useColorMode.js`, not `ThemeProvider.jsx`. Exporting a hook next to a component trips `react-refresh/only-export-components`.
  - Deviation: `@property --lx/--ly` moved to `CSS.registerProperty` (`registerProperties.js`), not CssBaseline. Emotion's stylis parser silently drops `@property` rules (checked in the browser).
  - Pre-paint script in `index.html` sets `data-color-scheme` and `theme-color` from `localStorage['color-mode']` or `prefers-color-scheme`, inside try/catch.
  - The reduced-motion rule uses `:is(#root, body) *` so it carries ID specificity and beats Emotion classes without `!important`.
