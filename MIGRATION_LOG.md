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
