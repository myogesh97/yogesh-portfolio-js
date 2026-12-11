/**
 * Raw colour tokens for both schemes. theme.js feeds these to MUI and
 * scripts/contrast-check.mjs imports them directly, so keep this file
 * free of imports.
 *
 * `wash` and `glow` are RGB channel triplets, used as
 * `rgb(${theme.vars.palette.ink.wash} / 0.06)`.
 */

export const dark = {
  background: { default: '#0a0a0b', paper: '#101012', raised: '#0f0f11', sunken: '#070708' },
  text: {
    primary: '#ededee',
    secondary: 'rgba(237, 237, 238, 0.64)',
    // Lowest text level. Still passes 4.5:1 on background.default.
    disabled: 'rgba(237, 237, 238, 0.52)',
  },
  divider: 'rgba(255, 255, 255, 0.075)',
  primary: { main: '#e6d3b3', contrastText: '#0a0a0b' },
  success: { main: '#9fdcb4', contrastText: '#0a0a0b' },
  action: {
    hover: 'rgba(255, 255, 255, 0.06)',
    selected: 'rgba(255, 255, 255, 0.1)',
    focus: 'rgba(255, 255, 255, 0.12)',
  },
  ink: {
    lineStrong: 'rgba(255, 255, 255, 0.14)',
    faint: 'rgba(237, 237, 238, 0.14)', // decorative only
    name: '#f2f2f3',
    wash: '255 255 255',
    accentRing: 'rgba(230, 211, 179, 0.28)',
    liveHalo: 'rgba(159, 220, 180, 0.12)',
    liveRing: 'rgba(159, 220, 180, 0.5)',
    selection: 'rgba(230, 211, 179, 0.28)',
    scrollbar: 'rgba(255, 255, 255, 0.14)',
  },
  glass: {
    tint: 'rgba(24, 24, 27, 0.44)',
    sheen:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.022) 34%, rgba(255, 255, 255, 0.012) 100%)',
    panel: 'rgba(16, 16, 18, 0.82)',
    rail: 'rgba(16, 16, 18, 0.88)',
    scrim: 'rgba(6, 6, 7, 0.58)',
    surfaceRing: 'rgba(16, 16, 18, 0.9)',
    // Edge shadows go through Framer's style prop (see lib/surface.js), so they stay raw strings.
    edge: 'inset 0 0 0 1px rgba(255,255,255,0.07), inset 0 1px 0 0 rgba(255,255,255,0.07), 0 1px 1px rgba(0,0,0,0.3), 0 24px 48px -24px rgba(0,0,0,0.65)',
    panelEdge:
      'inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 0 rgba(255,255,255,0.09), 0 1px 1px rgba(0,0,0,0.3), 0 40px 120px -20px rgba(0,0,0,0.8)',
  },
  ambient: {
    top: '#0c0c0e',
    vignette: 'rgba(0, 0, 0, 0.45)',
    glow: '255 255 255',
    glowStrength: '1',
    warm: '230 211 179',
    grain: '0.05',
  },
  media: {
    from: '#121214',
    to: '#0c0c0d',
    photoFrom: '#151517',
    photoTo: '#0d0d0e',
    photoInk: 'rgba(237, 237, 238, 0.22)',
    photoFade: 'rgba(8, 8, 9, 0.45)',
    frameLine: 'rgba(255, 255, 255, 0.12)',
    shotShadow: 'rgba(0, 0, 0, 0.55)',
    previewBg: '#1a1a1c',
    previewShadow: 'rgba(0, 0, 0, 0.8)',
  },
};

/** A real light scheme: warm paper, ink text, a deeper sand accent that holds 4.5:1. */
export const light = {
  background: { default: '#f5f4f1', paper: '#ffffff', raised: '#faf9f7', sunken: '#ebe9e4' },
  text: {
    primary: '#18181b',
    secondary: 'rgba(24, 24, 27, 0.72)',
    disabled: 'rgba(24, 24, 27, 0.64)',
  },
  divider: 'rgba(24, 24, 27, 0.1)',
  primary: { main: '#7a5a2b', contrastText: '#ffffff' },
  success: { main: '#2e7a4d', contrastText: '#ffffff' },
  action: {
    hover: 'rgba(24, 24, 27, 0.05)',
    selected: 'rgba(24, 24, 27, 0.08)',
    focus: 'rgba(24, 24, 27, 0.1)',
  },
  ink: {
    lineStrong: 'rgba(24, 24, 27, 0.18)',
    faint: 'rgba(24, 24, 27, 0.12)',
    name: '#111113',
    wash: '24 24 27',
    accentRing: 'rgba(122, 90, 43, 0.35)',
    liveHalo: 'rgba(46, 122, 77, 0.14)',
    liveRing: 'rgba(46, 122, 77, 0.5)',
    selection: 'rgba(122, 90, 43, 0.2)',
    scrollbar: 'rgba(24, 24, 27, 0.2)',
  },
  glass: {
    tint: 'rgba(255, 255, 255, 0.55)',
    sheen:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.35) 34%, rgba(255, 255, 255, 0.2) 100%)',
    panel: 'rgba(250, 249, 247, 0.88)',
    rail: 'rgba(250, 249, 247, 0.92)',
    scrim: 'rgba(235, 233, 228, 0.55)',
    surfaceRing: 'rgba(255, 255, 255, 0.95)',
    edge: 'inset 0 0 0 1px rgba(24,24,27,0.08), inset 0 1px 0 0 rgba(255,255,255,0.9), 0 1px 1px rgba(24,24,27,0.05), 0 24px 48px -24px rgba(24,24,27,0.18)',
    panelEdge:
      'inset 0 0 0 1px rgba(24,24,27,0.09), inset 0 1px 0 0 rgba(255,255,255,0.9), 0 1px 1px rgba(24,24,27,0.06), 0 40px 120px -20px rgba(24,24,27,0.25)',
  },
  ambient: {
    top: '#faf9f6',
    vignette: 'rgba(120, 110, 95, 0.12)',
    glow: '214 190 150',
    glowStrength: '1.6',
    warm: '214 190 150',
    grain: '0.035',
  },
  media: {
    from: '#efede8',
    to: '#e6e3dd',
    photoFrom: '#eceae5',
    photoTo: '#e2dfd9',
    photoInk: 'rgba(24, 24, 27, 0.3)',
    photoFade: 'rgba(24, 24, 27, 0.12)',
    frameLine: 'rgba(24, 24, 27, 0.1)',
    shotShadow: 'rgba(24, 24, 27, 0.18)',
    previewBg: '#ffffff',
    previewShadow: 'rgba(24, 24, 27, 0.2)',
  },
};
