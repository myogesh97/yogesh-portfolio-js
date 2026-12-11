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

- [x] `src/App.module.css` (App: scrim)
- [x] `src/components/AmbientBackground/AmbientBackground.module.css` (AmbientBackground)
- [x] `src/components/GlassCard/GlassCard.module.css` (GlassCard)
- [x] `src/components/GlassPanel/GlassPanel.module.css` (GlassPanel)
- [x] `src/components/Media/Media.module.css` (Media)
- [x] `src/components/Screenshot/Screenshot.module.css` (Screenshot)
- [x] `src/components/TopBar/TopBar.module.css` (TopBar)
- [x] `src/sections/Home/Home.module.css` (Home)
- [x] `src/sections/Home/PhotoTile.module.css` (PhotoTile)
- [x] `src/sections/Home/previews.module.css` (previews)
- [x] `src/sections/About/AboutPanel.module.css` (AboutPanel)
- [x] `src/sections/Experience/ExperiencePanel.module.css` (ExperiencePanel)
- [x] `src/sections/Contact/ContactPanel.module.css` (ContactPanel)
- [x] `src/sections/Work/WorkPanel.module.css` (WorkPanel)
- [x] `src/sections/Work/CaseStudy.module.css` (CaseStudy)
- [x] `src/sections/Resume/ResumePanel.module.css` (ResumePanel)

`src/components/Reveal/Reveal.jsx` has no CSS module. Global styles: `src/styles/global.css`, `src/styles/tokens.css`.

## Phase notes

- **Phase 1**: MUI 9.6.0 (latest stable, React 19 peer OK, no `--force`), Emotion 11, `@mui/icons-material` 9.6.0. `@mui/lab` not installed. No Vite pre-bundling warnings, so `vite.config.js` is unchanged. `index.html`: `color-scheme` is now `dark light`; the existing `theme-color` meta is kept and driven by the theme.
- **Phase 2**: `src/theme/` = `palette.js` (raw tokens, both schemes), `theme.js`, `ThemeProvider.jsx` (`AppThemeProvider`), `useColorMode.js`, `registerProperties.js`. `scripts/contrast-check.mjs` (`npm run check:contrast`): every text/surface pair passes 4.5:1 in both schemes, lowest is 5.01.
  - Deviation: `useColorMode` lives in `useColorMode.js`, not `ThemeProvider.jsx`. Exporting a hook next to a component trips `react-refresh/only-export-components`.
  - Deviation: `@property --lx/--ly` moved to `CSS.registerProperty` (`registerProperties.js`), not CssBaseline. Emotion's stylis parser silently drops `@property` rules (checked in the browser).
  - Pre-paint script in `index.html` sets `data-color-scheme` and `theme-color` from `localStorage['color-mode']` or `prefers-color-scheme`, inside try/catch.
  - The reduced-motion rule uses `:is(#root, body) *` so it carries ID specificity and beats Emotion classes without `!important`.
- **Phase 3**: Reveal, Media, Screenshot, AmbientBackground, TopBar, GlassCard, GlassPanel and the App scrim are on MUI. `lib/surface.js` now exports `useSurface()` (radius from `theme.shape`, edge shadows from the active scheme's palette) and replaces `useSurfaceRadius`/`GLASS_EDGE`/`PANEL_EDGE`.
  - GlassCard: `motion.div` (Box `component={motion.div}`, layoutId kept) > `Card variant="glass"` > `CardActionArea` (the button, focus target) > `CardContent`. GlassPanel: `motion.div` dialog > `Paper variant="glass"`. Neither uses MUI Dialog/Modal/Backdrop. `useFocusTrap` kept; MUI's FocusTrap was not needed.
  - With `cssVariables`, `useTheme().palette` stays on the default scheme, so `useSurface()` reads `theme.colorSchemes[mode]` for the raw edge strings Framer needs.
  - ButtonBase resets `outline: 0`; the theme puts the same focus ring back and turns off the pulsing focus ripple.
  - TopBar is about 14px taller: the availability label is now an outlined `Chip` (as specified) and there is a new theme toggle.
  - Interaction QA (scripted in Playwright): morph grows from the card and collapses back, Esc / Home / scrim / browser back all close, focus returns to the card, focus trap holds, skip link, deep links, project switching and the counter all pass.
- **Phase 4**: Home (Box CSS grid with named `grid-template-areas`), PhotoTile (`motion.create(Paper)`), previews, About (Grid for figures, Paper cards, Chip lists, Divider), Experience (Stack lists, Chips, "Most recent" as a primary Chip), Work (MUI Tabs: vertical rail on desktop, scrollable pill strip below 1024px, `role="tabpanel"` on the stage), CaseStudy (Typography hierarchy, Chips, Card metrics, ButtonBase "Next project"), Contact (List rows, Link, outlined Button copy, Snackbar + Alert), Resume (contained/outlined Buttons, PDF `<object>` in a Paper).
  - Found in v9: Typography's `color` prop only accepts enumerated names (`textSecondary`, `textDisabled`, ...); `color="text.secondary"` is silently ignored. Tabs' flex container class is `MuiTabs-list`.
  - Deviation (a11y): Contact keeps its persistent visually hidden `role="status"` live region as the announcer. The Snackbar's Alert is `aria-hidden`, because the Snackbar mounts its content only when open and renders outside the `aria-modal` dialog, so a `role="status"` there is announced unreliably or not at all.
  - Deviation: the Work index uses non-scrollable vertical Tabs on desktop (the rail already scrolls) and `variant="scrollable"` for the horizontal strip.
  - Not applicable: CaseStudy has no external links in `src/data/projects.js`, so there is no `Link` + external icon there. Adding one would mean changing data.
  - External links now use `rel="noopener noreferrer"`.
  - QA: Playwright interaction script all pass; axe 0 violations in dark and light at 375 and 1280 px across all 7 views.
- **Phase 5**: deleted `src/styles/global.css`, `src/styles/tokens.css` and `src/lib/cx.js`; `npm rm lucide-react`. Every icon is now from `@mui/icons-material` (ArrowOutward, ArrowBack, ArrowForward, FileDownloadOutlined, OpenInNew, ContentCopy, Check, LightModeOutlined, DarkModeOutlined). `grep -R "module.css\|lucide-react\|cx(" src` returns nothing, and there are no barrel imports. No ESLint rule changes were needed.
  - The only `style={{}}` left are the three Framer `style` props carrying `borderRadius`/`boxShadow` on the morphing surfaces. They have to stay inline so Framer can scale-correct them; sx cannot do that.
  - `vite.config.js`: vendor chunk groups (react, mui, motion) via rolldown `codeSplitting`. This clears Vite's >500 kB chunk warning without raising the limit, and lets vendor code cache across deploys.
- **Phase 6**: QA, all scripted in Playwright against the production preview (and the dev server for console warnings).
  - Responsive at 320 / 375 / 768 / 1024 / 1280 / 1920 across all 7 views: no horizontal scroll on the page or inside the panel. Phone touch targets are all ≥ 44px after giving the large Contact links `minHeight: 44` below 640px (they were 26px tall).
  - Keyboard: every tab stop shows the focus ring in both schemes; focus trap, Esc, focus restoration, skip link and Enter-to-open all pass; one h1, no skipped heading levels in any panel, no unlabeled icon-only buttons.
  - axe-core 4 (via `@axe-core/playwright`, same engine as `@axe-core/cli`), 7 views × 375/1280 px × dark/light: 0 violations.
  - Reduced motion: dialog is full size on the first frame (no morph), the ambient light does not follow the pointer, the card spotlight and availability pulse are `display: none`.
  - Console: no React/MUI warnings in dev or prod. The only dev message is Framer Motion's informational "Reduced Motion enabled" notice when the test emulates reduced motion.
  - Fixed during QA: `LiveDot` now forwards the `className` Chip passes to its icon.
