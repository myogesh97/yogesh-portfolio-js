import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { profile } from '../../data/profile';
import { EASE_OUT } from '../../lib/motion';
import { useSurface } from '../../lib/surface';
import { EASE_OUT_CSS, glow } from '../../theme/theme';

/** The glass Paper itself animates in, so it is a motion component. */
const MotionPaper = motion.create(Paper);

/**
 * Portrait as part of the grid, not a round avatar. Replace
 * /public/images/profile.jpg to change it. Until then it shows a
 * monogram on a tonal field.
 */
export function PhotoTile({ sx, radius, animateIn }) {
  const [state, setState] = useState('loading');
  const { edge } = useSurface();
  const loaded = state === 'loaded';

  return (
    <MotionPaper
      variant="glass"
      component="figure"
      style={{ borderRadius: radius, boxShadow: edge.card }}
      initial={animateIn ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.45 + 5 * 0.07 }}
      sx={[{ m: 0, overflow: 'hidden', minHeight: 0, zIndex: 2 }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {state !== 'missing' && (
        <Box
          component="img"
          src={profile.assets.photo}
          alt={`Portrait of ${profile.name}`}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('missing')}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 22%',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'scale(1.04)',
            transition: `opacity 1s ${EASE_OUT_CSS}, transform 1.6s ${EASE_OUT_CSS}`,
          }}
        />
      )}
      {state === 'missing' && (
        <Box
          component="span"
          role="img"
          aria-label={`${profile.name}, portrait coming soon`}
          sx={(theme) => ({
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeContent: 'center',
            justifyItems: 'center',
            gap: 1.25,
            background: `radial-gradient(90% 70% at 50% 30%, ${glow(theme, 0.06)}, transparent 70%),
              linear-gradient(180deg, ${theme.vars.palette.media.photoFrom}, ${theme.vars.palette.media.photoTo})`,
            fontSize: 'clamp(2.5rem, 4vw, 3.75rem)',
            fontWeight: 450,
            letterSpacing: '-0.06em',
            color: 'media.photoInk',
          })}
        >
          <span aria-hidden="true">
            {profile.firstName[0]}
            {profile.lastName[0]}
          </span>
          {import.meta.env.DEV && (
            <Typography variant="mono" component="code" color="textDisabled" sx={{ fontSize: '0.625rem', letterSpacing: 0 }}>
              public{profile.assets.photo}
            </Typography>
          )}
        </Box>
      )}
      {/* Grounds the portrait in its surroundings */}
      <Box
        component="span"
        aria-hidden="true"
        sx={(theme) => ({
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          borderRadius: 'inherit',
          background: `linear-gradient(180deg, transparent 55%, ${theme.vars.palette.media.photoFade} 100%)`,
          boxShadow: `inset 0 0 0 1px ${theme.vars.palette.media.frameLine}`,
        })}
      />
    </MotionPaper>
  );
}
