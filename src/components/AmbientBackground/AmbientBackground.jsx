import Box from '@mui/material/Box';
import { useEffect, useRef } from 'react';
import { useFinePointer } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT_CSS, glow } from '../../theme/theme';

// Film grain keeps large dark areas from banding and reads as material.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const fill = { position: 'absolute', inset: 0 };

/** One of two diffuse light shafts, drawn once. */
const band = (theme) => ({
  position: 'absolute',
  width: '34vmax',
  height: '170vmax',
  top: '-50vmax',
  background: `linear-gradient(90deg, transparent, ${glow(theme, 0.05)} 50%, transparent)`,
  filter: 'blur(48px)',
  transform: 'rotate(-38deg)',
});

/**
 * Static tonal depth plus one very soft light that trails the cursor.
 * The light is a CSS custom property transition: no animation loop,
 * nothing runs while the pointer is still.
 */
export function AmbientBackground() {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!fine || reduced) return;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;
        node.style.setProperty('--lx', `${(event.clientX / window.innerWidth) * 100}%`);
        node.style.setProperty('--ly', `${(event.clientY / window.innerHeight) * 100}%`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [fine, reduced]);

  return (
    <Box
      ref={ref}
      aria-hidden="true"
      sx={(theme) => {
        const { ambient, background } = theme.vars.palette;
        return {
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          background: `radial-gradient(1100px 760px at 82% -12%, ${glow(theme, 0.07)}, transparent 62%),
            radial-gradient(900px 640px at -6% 108%, rgb(${ambient.warm} / calc(0.045 * ${ambient.glowStrength})), transparent 60%),
            linear-gradient(180deg, ${ambient.top} 0%, ${background.default} 46%, ${background.sunken} 100%)`,
        };
      }}
    >
      <Box sx={[band, { right: '6vw' }]} />
      <Box sx={[band, { left: '-8vw', top: '-30vmax', width: '22vmax', opacity: 0.55 }]} />
      <Box
        sx={(theme) => ({
          ...fill,
          background: `radial-gradient(640px circle at var(--lx) var(--ly), ${glow(theme, 0.04)}, transparent 62%)`,
          transition: `--lx 1.4s ${EASE_OUT_CSS}, --ly 1.4s ${EASE_OUT_CSS}`,
        })}
      />
      <Box
        sx={(theme) => ({
          position: 'absolute',
          inset: '-50%',
          opacity: theme.vars.palette.ambient.grain,
          mixBlendMode: 'soft-light',
          backgroundImage: GRAIN,
        })}
      />
      <Box
        sx={(theme) => ({
          ...fill,
          background: `radial-gradient(ellipse at 50% 40%, transparent 55%, ${theme.vars.palette.ambient.vignette} 100%)`,
        })}
      />
    </Box>
  );
}
