import ArrowBack from '@mui/icons-material/ArrowBack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { CONTENT_DELAY, EASE_OUT, surfaceClose, surfaceOpen } from '../../lib/motion';
import { useSurface } from '../../lib/surface';
import { EASE_OUT_CSS, glow } from '../../theme/theme';
import { PanelScrollContext } from './PanelScrollContext';

/**
 * The expanded state of a card. Same layoutId as the card, so the surface
 * morphs instead of a modal appearing. Content waits for the surface to
 * settle, then rises in; on close it clears first so the surface can
 * collapse cleanly back into the card.
 *
 * Deliberately not an MUI Dialog: its portal and transitions would break
 * the layoutId pairing and the AnimatePresence exit. The motion.div is the
 * dialog; the MUI Paper inside it is the glass material.
 *
 * Props
 * @param {string} id          Section id. Must match the card's id so the layoutIds pair up.
 * @param {string} label       Panel title (same text as the card label).
 * @param {number} radius      Corner radius in px.
 * @param {boolean} fromCard   True when opened by clicking a card. False on a deep link (/#work),
 *                             where there is no card to grow from, so it fades in instead.
 * @param {() => void} onClose Called by the Home button, Esc key and scrim click.
 * @param {React.ReactNode} headerEnd Optional content for the right side of the header.
 * @param {React.ReactNode} children  The section content.
 */
export function GlassPanel({ id, label, radius, fromCard, onClose, headerEnd, children }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const closeRef = useRef(null);
  const { edge } = useSurface();
  const titleId = `panel-title-${id}`;

  useFocusTrap(dialogRef, true);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <Box
      sx={(theme) => ({
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        p: 1.5,
        pointerEvents: 'none',
        [theme.breakpoints.down('sm')]: { p: 0 },
      })}
    >
      <Box
        component={motion.div}
        ref={dialogRef}
        layoutId={`surface-${id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ borderRadius: radius, boxShadow: edge.panel }}
        initial={fromCard ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { ...surfaceClose, duration: 0.42 } }}
        transition={{ layout: surfaceOpen, default: { duration: 0.6, ease: EASE_OUT } }}
        sx={{ width: '100%', height: '100%', overflow: 'hidden', pointerEvents: 'auto', willChange: 'transform' }}
      >
        <Paper
          variant="glass"
          sx={(theme) => ({
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            borderRadius: 'inherit',
            background: `linear-gradient(180deg, ${glow(theme, 0.045)}, ${glow(theme, 0.012)} 30%), ${theme.vars.palette.glass.panel}`,
          })}
        >
          <Box
            sx={(theme) => ({
              position: 'relative',
              zIndex: 3,
              flex: 'none',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: 2,
              height: 64,
              px: 'clamp(16px, 2vw, 28px)',
              borderBottom: 1,
              borderColor: 'divider',
              [theme.breakpoints.down('sm')]: {
                height: 56,
                pt: 'env(safe-area-inset-top)',
                boxSizing: 'content-box',
              },
            })}
          >
            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: CONTENT_DELAY * 0.6, duration: 0.3 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              sx={{ justifySelf: 'start', ml: -1.25 }}
            >
              <Button
                ref={closeRef}
                onClick={onClose}
                aria-label={`Close ${label} and return home`}
                startIcon={<ArrowBack aria-hidden="true" />}
                sx={{
                  fontWeight: 400,
                  pl: 1.25,
                  pr: 1.75,
                  '& .MuiButton-startIcon > svg': { fontSize: 16, transition: `transform 0.35s ${EASE_OUT_CSS}` },
                  '&:hover .MuiButton-startIcon > svg': { transform: 'translateX(-2px)' },
                }}
              >
                Home
              </Button>
            </Box>

            <Typography
              component={motion.h2}
              id={titleId}
              variant="subtitle1"
              layoutId={`label-${id}`}
              transition={{ layout: surfaceOpen }}
              sx={(theme) => ({
                justifySelf: 'center',
                whiteSpace: 'nowrap',
                [theme.breakpoints.down('sm')]: { fontSize: theme.typography.body2.fontSize },
              })}
            >
              {label}
            </Typography>

            <Box
              component={motion.div}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: CONTENT_DELAY, duration: 0.3 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              sx={{
                justifySelf: 'end',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                typography: 'caption',
                color: 'text.disabled',
              }}
            >
              {headerEnd}
              <Typography
                component="kbd"
                variant="mono"
                aria-hidden="true"
                sx={(theme) => ({
                  lineHeight: 1,
                  px: '7px',
                  py: '5px',
                  borderRadius: '6px',
                  color: 'text.disabled',
                  boxShadow: `inset 0 0 0 1px ${theme.vars.palette.ink.lineStrong}`,
                  [theme.breakpoints.down('md')]: { display: 'none' },
                  '@media (hover: none)': { display: 'none' },
                })}
              >
                Esc
              </Typography>
            </Box>
          </Box>

          <PanelScrollContext.Provider value={scrollRef}>
            <Box
              component={motion.div}
              ref={scrollRef}
              tabIndex={0}
              aria-label={`${label} content`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0, transition: { delay: CONTENT_DELAY, duration: 0.7, ease: EASE_OUT } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.14 } }}
              sx={(theme) => ({
                position: 'relative',
                flex: 1,
                minHeight: 0,
                overflowY: 'auto',
                overflowX: 'hidden',
                overscrollBehavior: 'contain',
                '&:focus': { outline: 'none' },
                '&:focus-visible': {
                  outline: `2px solid ${theme.vars.palette.primary.main}`,
                  outlineOffset: -4,
                  borderRadius: `0 0 ${radius}px ${radius}px`,
                },
              })}
            >
              {children}
            </Box>
          </PanelScrollContext.Provider>
        </Paper>
      </Box>
    </Box>
  );
}
