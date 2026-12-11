import ArrowOutward from '@mui/icons-material/ArrowOutward';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useFinePointer } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT, surfaceClose } from '../../lib/motion';
import { useSurface } from '../../lib/surface';
import { EASE_OUT_CSS, glow } from '../../theme/theme';

// Hooks for the hover and focus rules below.
const HIGHLIGHT = 'GlassCard-highlight';
const ARROW = 'GlassCard-arrow';

// The Card itself is the morphing element. backdrop-filter must sit on the same element
// Framer fades: an ancestor with opacity < 1 becomes a backdrop root and the blur pops off.
const MotionCard = motion.create(Card);

const arrowActive = (theme) => ({ color: theme.vars.palette.text.primary, transform: 'translate(2px, -2px)' });

/**
 * A home-screen card. It shares a layoutId with its GlassPanel, so when
 * it is replaced by the panel Framer animates one continuous surface
 * from the card's rectangle to the viewport, and back again on close.
 *
 * The glass Card is the morphing surface (radius and edge go through its
 * style prop so Framer can scale-correct them), and CardActionArea is the button.
 *
 * Props
 * @param {string} id            Section id ('work', 'about', ...). Also builds the shared layoutId.
 * @param {string} label         Visible card label. Travels into the panel header when opened.
 * @param {string} description   Extra sentence read by screen readers after the label.
 * @param {object} [sx]          Grid placement from Home. Other props (data-*) go to the surface.
 * @param {number} radius        Corner radius in px (a number, so Framer can animate it).
 * @param {number} order         Position in the first-load entrance stagger.
 * @param {boolean} animateIn    Play the first-load entrance. False when the card returns from a panel.
 * @param {boolean} restoreFocus Focus this card on mount. True right after its panel closes.
 * @param {(id: string) => void} onOpen Called with the id when the card is clicked.
 * @param {React.ReactNode} children    Decorative preview shown inside the card.
 */
export function GlassCard({
  id,
  label,
  description,
  sx,
  radius,
  order,
  animateIn,
  restoreFocus,
  onOpen,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const { edge } = useSurface();

  useEffect(() => {
    if (restoreFocus) ref.current?.focus({ preventScroll: true });
  }, [restoreFocus]);

  const trackPointer = (event) => {
    if (!fine || reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const descriptionId = `card-desc-${id}`;

  return (
    <MotionCard
      variant="glass"
      layoutId={`surface-${id}`}
      style={{ borderRadius: radius, boxShadow: edge.card }}
      initial={animateIn ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        layout: surfaceClose,
        default: { duration: 0.9, ease: EASE_OUT, delay: 0.45 + order * 0.07 },
      }}
      sx={[
        (theme) => ({
          zIndex: 2,
          minWidth: 0,
          minHeight: 0,
          willChange: 'transform',
          // Ring on the card itself: its overflow: hidden would clip a ring on the button.
          '&:has(:focus-visible)': { outline: `2px solid ${theme.vars.palette.primary.main}`, outlineOffset: 3 },
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    >
      <CardActionArea
        ref={ref}
        onClick={() => onOpen(id)}
        onPointerMove={trackPointer}
        aria-haspopup="dialog"
        aria-describedby={descriptionId}
        sx={(theme) => ({
          '--mx': '50%',
          '--my': '50%',
          height: '100%',
          borderRadius: 'inherit',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'space-between',
          '@media (hover: hover) and (pointer: fine)': {
            [`&:hover .${HIGHLIGHT}`]: { opacity: 1 },
            [`&:hover .${ARROW}`]: arrowActive(theme),
          },
          '&:focus-visible': { outline: 'none' },
          [`&.Mui-focusVisible .${ARROW}`]: arrowActive(theme),
        })}
      >
        {/* Cursor-following sheen. Hidden until hover; off on touch and under reduced motion. */}
        <Box
          component="span"
          className={HIGHLIGHT}
          aria-hidden="true"
          sx={(theme) => ({
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            borderRadius: 'inherit',
            background: `radial-gradient(420px circle at var(--mx) var(--my), ${glow(theme, 0.07)}, transparent 58%)`,
            opacity: 0,
            transition: `opacity 0.5s ${EASE_OUT_CSS}`,
            pointerEvents: 'none',
            '@media (prefers-reduced-motion: reduce)': { display: 'none' },
          })}
        />

        <CardContent
          component="span"
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minHeight: 0,
            p: 'clamp(18px, 1.6vw, 26px)',
            '&:last-child': { pb: 'clamp(18px, 1.6vw, 26px)' },
          }}
        >
          <Box
            component={motion.span}
            layout="position"
            aria-hidden="true"
            initial={animateIn ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: animateIn ? 0 : 0.32 }}
            sx={{ display: 'block', flex: 1, minHeight: 0 }}
          >
            {children}
          </Box>

          <Box
            component={motion.span}
            layout="position"
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mt: 2 }}
          >
            <Typography
              component={motion.span}
              variant="subtitle1"
              layoutId={`label-${id}`}
              transition={{ layout: surfaceClose }}
              sx={{ display: 'inline-block', color: 'text.primary' }}
            >
              {label}
            </Typography>
            <ArrowOutward
              className={ARROW}
              aria-hidden="true"
              sx={{
                flex: 'none',
                fontSize: 18,
                color: 'text.secondary',
                transition: `transform 0.45s ${EASE_OUT_CSS}, color 0.3s ${EASE_OUT_CSS}`,
              }}
            />
          </Box>
        </CardContent>

        <span id={descriptionId} className="sr-only">
          {description}
        </span>
      </CardActionArea>
    </MotionCard>
  );
}
