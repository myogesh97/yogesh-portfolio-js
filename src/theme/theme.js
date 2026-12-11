import { createTheme } from '@mui/material/styles';
import { dark, light } from './palette';

const SANS = "'Geist Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
export const MONO = "'Geist Mono Variable', ui-monospace, 'SF Mono', Menlo, monospace";

/** Same curves as lib/motion.js, as CSS strings. */
export const EASE_OUT_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_IN_OUT_CSS = 'cubic-bezier(0.65, 0, 0.35, 1)';

/** Rounded-pill radius. A string, so sx does not multiply it by shape.borderRadius. */
export const PILL = '999px';

/** rgb() with alpha from a channel-triplet token, e.g. wash(theme, 0.06). */
export const wash = (theme, alpha) => `rgb(${theme.vars.palette.ink.wash} / ${alpha})`;
export const glow = (theme, alpha) =>
  `rgb(${theme.vars.palette.ambient.glow} / calc(${alpha} * ${theme.vars.palette.ambient.glowStrength}))`;

const base = createTheme({
  breakpoints: {
    // sm: phone → tablet, md: tablet → desktop. Matches the old 639px / 1023px queries.
    values: { xs: 0, sm: 640, md: 1024, lg: 1440, xl: 1920 },
  },
});
const { breakpoints } = base;

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-color-scheme' },
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: { palette: dark },
    light: { palette: light },
  },
  breakpoints: base.breakpoints,
  shape: {
    borderRadius: 12,
    // Numeric radii for the morphing surfaces. Framer can only scale-correct numbers.
    card: 22,
    cardCompact: 18,
    panel: 28,
    panelCompact: 0,
  },
  transitions: {
    easing: { easeOut: EASE_OUT_CSS, easeInOut: EASE_IN_OUT_CSS },
  },
  typography: {
    fontFamily: SANS,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    // Hero name.
    h1: {
      fontSize: 'clamp(3.5rem, min(10.2vw, 20vh), 11.5rem)',
      fontWeight: 500,
      lineHeight: 0.86,
      letterSpacing: '-0.055em',
    },
    // Large section and case study titles.
    h2: {
      fontSize: 'clamp(2.5rem, 5.4vw, 5.25rem)',
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: '-0.045em',
      textWrap: 'balance',
    },
    h3: {
      fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
      fontWeight: 500,
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
    },
    // Statements: About intro, Contact headline.
    h4: {
      fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)',
      fontWeight: 450,
      lineHeight: 1.12,
      letterSpacing: '-0.035em',
      textWrap: 'pretty',
    },
    // Lead paragraphs.
    h5: {
      fontSize: 'clamp(1.25rem, 1.8vw, 1.625rem)',
      fontWeight: 400,
      lineHeight: 1.38,
      letterSpacing: '-0.02em',
      textWrap: 'pretty',
    },
    h6: { fontSize: '1.125rem', fontWeight: 500, lineHeight: 1.4, letterSpacing: '-0.02em' },
    // Card labels and the panel title.
    subtitle1: { fontSize: '0.9375rem', fontWeight: 450, lineHeight: 1, letterSpacing: '-0.01em' },
    subtitle2: { fontSize: '0.875rem', fontWeight: 450, lineHeight: 1.4 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.55 },
    caption: { fontSize: '0.8125rem', lineHeight: 1.5 },
    // Eyebrow labels.
    overline: {
      fontFamily: MONO,
      fontSize: '0.6875rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
    },
    button: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1, textTransform: 'none', letterSpacing: 0 },
    // Indices, dates, counters.
    mono: {
      fontFamily: MONO,
      fontSize: '0.6875rem',
      lineHeight: 1.5,
      fontVariantNumeric: 'tabular-nums',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        html: {
          textRendering: 'optimizeLegibility',
          backgroundColor: theme.vars.palette.background.default,
        },
        body: {
          minHeight: '100dvh',
          fontFeatureSettings: "'ss01', 'cv11'",
          overflowX: 'hidden',
          '&.is-locked': { overflow: 'hidden' },
        },
        'h1, h2, h3, h4, h5, h6, p, ul, ol, figure, dl, dd': { margin: 0 },
        'ul, ol': { padding: 0, listStyle: 'none' },
        img: { display: 'block', maxWidth: '100%' },
        a: { color: 'inherit', textDecoration: 'none', WebkitTapHighlightColor: 'transparent' },
        '*': {
          scrollbarWidth: 'thin',
          scrollbarColor: `${theme.vars.palette.ink.scrollbar} transparent`,
        },
        '::selection': {
          backgroundColor: theme.vars.palette.ink.selection,
          color: theme.vars.palette.text.primary,
        },
        // Focus: always visible for keyboard users, never for mouse clicks.
        ':focus-visible': {
          outline: `2px solid ${theme.vars.palette.primary.main}`,
          outlineOffset: 3,
          borderRadius: 6,
        },
        ':focus:not(:focus-visible)': { outline: 'none' },
        '.sr-only': {
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        },
        '.tabular': { fontVariantNumeric: 'tabular-nums' },
        '.skip-link': {
          position: 'fixed',
          top: 12,
          left: 12,
          zIndex: 100,
          padding: '10px 16px',
          borderRadius: PILL,
          backgroundColor: theme.vars.palette.text.primary,
          color: theme.vars.palette.background.default,
          fontSize: theme.typography.body2.fontSize,
          fontWeight: 500,
          transform: 'translateY(-160%)',
          transition: `transform 0.2s ${EASE_OUT_CSS}`,
          '&:focus-visible': { transform: 'translateY(0)', outlineOffset: 2 },
        },
        // Reduced motion: collapse every CSS transition and animation. `:is(#root, body)`
        // carries ID specificity, so this beats component classes without !important.
        '@media (prefers-reduced-motion: reduce)': {
          ':is(#root, body) *, :is(#root, body) *::before, :is(#root, body) *::after': {
            transitionDuration: '0.01ms',
            animationDuration: '0.01ms',
            animationIterationCount: 1,
            scrollBehavior: 'auto',
          },
        },
      }),
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: 'h1',
          h2: 'h2',
          h3: 'h3',
          h4: 'h4',
          h5: 'p',
          h6: 'h6',
          // Never let a style variant produce a heading by accident.
          subtitle1: 'p',
          subtitle2: 'p',
          body1: 'p',
          body2: 'p',
          mono: 'span',
          overline: 'span',
          caption: 'span',
        },
      },
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [{ props: { variant: 'overline' }, style: { color: theme.vars.palette.text.disabled } }],
        }),
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        // ButtonBase resets outline to 0; bring back the same ring every other element gets.
        root: ({ theme }) => ({
          WebkitTapHighlightColor: 'transparent',
          '&:focus-visible': { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: 3 },
        }),
      },
    },
    MuiButton: {
      // The focus ring is the indicator; MUI's pulsing focus ripple would double it.
      defaultProps: { disableElevation: true, disableFocusRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: PILL,
          minHeight: 36,
          paddingInline: 16,
          transition: `background-color 0.25s ${EASE_OUT_CSS}, color 0.25s ${EASE_OUT_CSS}, transform 0.3s ${EASE_OUT_CSS}`,
          [breakpoints.down('sm')]: { minHeight: 44 },
          '&:active': { transform: 'scale(0.985)' },
          variants: [
            {
              props: { variant: 'text' },
              style: {
                color: theme.vars.palette.text.secondary,
                '&:hover': { color: theme.vars.palette.text.primary, backgroundColor: theme.vars.palette.action.hover },
              },
            },
            {
              props: { variant: 'outlined' },
              style: {
                color: theme.vars.palette.text.secondary,
                borderColor: theme.vars.palette.ink.lineStrong,
                '&:hover': {
                  color: theme.vars.palette.text.primary,
                  borderColor: theme.vars.palette.ink.lineStrong,
                  backgroundColor: theme.vars.palette.action.hover,
                },
              },
            },
            { props: { size: 'large' }, style: { minHeight: 52, paddingInline: 22, fontSize: '0.9375rem' } },
          ],
        }),
        startIcon: { marginRight: 8 },
        endIcon: { marginLeft: 8 },
      },
    },
    MuiIconButton: {
      defaultProps: { disableFocusRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.vars.palette.text.secondary,
          '&:hover': { color: theme.vars.palette.text.primary, backgroundColor: theme.vars.palette.action.hover },
          [breakpoints.down('sm')]: { minWidth: 44, minHeight: 44 },
        }),
      },
    },
    MuiChip: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({
          height: 'auto',
          borderRadius: PILL,
          fontSize: '0.75rem',
          lineHeight: 1,
          color: theme.vars.palette.text.secondary,
          variants: [
            { props: { variant: 'outlined' }, style: { borderColor: theme.vars.palette.divider } },
            {
              props: { variant: 'filled' },
              style: {
                color: theme.vars.palette.text.primary,
                backgroundColor: wash(theme, 0.06),
                boxShadow: `inset 0 0 0 1px ${theme.vars.palette.ink.lineStrong}`,
              },
            },
            {
              props: { color: 'primary' },
              style: {
                color: theme.vars.palette.primary.main,
                backgroundColor: 'transparent',
                borderColor: theme.vars.palette.ink.accentRing,
              },
            },
          ],
        }),
        label: { padding: '6px 10px' },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: 'none',
          variants: [
            {
              // Smoked glass. Edge shadows are applied through Framer's style prop by the
              // morphing surfaces, so they scale-correct during layout animation.
              props: { variant: 'glass' },
              style: {
                position: 'relative',
                isolation: 'isolate',
                backgroundColor: 'transparent',
                background: `${theme.vars.palette.glass.sheen}, ${theme.vars.palette.glass.tint}`,
                WebkitBackdropFilter: 'blur(30px) saturate(150%)',
                backdropFilter: 'blur(30px) saturate(150%)',
                // Soft specular line along the top edge.
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: '0 12% auto',
                  height: 1,
                  background: `linear-gradient(90deg, transparent, ${glow(theme, 0.16)}, transparent)`,
                  pointerEvents: 'none',
                  zIndex: 1,
                },
              },
            },
            {
              props: { variant: 'outlined' },
              style: {
                backgroundColor: wash(theme, 0.025),
                border: 0,
                boxShadow: `inset 0 0 0 1px ${theme.vars.palette.divider}`,
              },
            },
          ],
        }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { overflow: 'hidden' } },
    },
    MuiCardActionArea: {
      styleOverrides: {
        // The card draws its own hover light; MUI's grey overlay would flatten the glass.
        focusHighlight: { display: 'none' },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'none', color: 'inherit' },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: ({ theme }) => ({
          backgroundColor: theme.vars.palette.text.primary,
          color: theme.vars.palette.background.default,
          fontSize: '0.75rem',
          borderRadius: 8,
        }),
      },
    },
    MuiDivider: {
      styleOverrides: { root: ({ theme }) => ({ borderColor: theme.vars.palette.divider }) },
    },
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: { root: ({ theme }) => ({ backgroundColor: wash(theme, 0.04) }) },
    },
    MuiSnackbar: {
      defaultProps: { anchorOrigin: { vertical: 'bottom', horizontal: 'center' }, autoHideDuration: 2200 },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: PILL,
          alignItems: 'center',
          paddingBlock: 2,
          backgroundColor: theme.vars.palette.text.primary,
          color: theme.vars.palette.background.default,
        }),
        icon: ({ theme }) => ({ color: 'inherit', opacity: 1, '& svg': { color: theme.vars.palette.background.default } }),
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: { display: 'none' },
        scrollButtons: ({ theme }) => ({ color: theme.vars.palette.text.secondary, '&.Mui-disabled': { opacity: 0.3 } }),
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 40,
          minWidth: 0,
          textTransform: 'none',
          fontWeight: 400,
          color: theme.vars.palette.text.disabled,
          transition: `color 0.3s ${EASE_OUT_CSS}, background-color 0.3s ${EASE_OUT_CSS}`,
          '&:hover': { color: theme.vars.palette.text.secondary },
          '&.Mui-selected': { color: theme.vars.palette.text.primary },
          [breakpoints.down('sm')]: { minHeight: 44 },
        }),
      },
    },
    MuiListItem: {
      defaultProps: { disableGutters: true, disablePadding: true },
    },
  },
});
