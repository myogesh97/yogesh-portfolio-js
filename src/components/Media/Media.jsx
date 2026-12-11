import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { EASE_OUT_CSS, glow, wash } from '../../theme/theme';

/**
 * Image with a reserved frame and an honest placeholder. Drop a file at
 * `src` and it appears; until then the frame is clearly marked as empty.
 * In development the placeholder also prints the exact path to fill.
 *
 * Props
 * @param {string} src                 Image path inside /public, e.g. /images/projects/mo-pro/cover.jpg
 * @param {string} alt                 Alt text describing the image.
 * @param {string} [ratio='16 / 10']   CSS aspect-ratio. Reserves space so nothing jumps on load.
 * @param {object} [sx]                MUI sx styles for the frame.
 * @param {boolean} [priority=false]   Load immediately (hero images). Everything else lazy-loads.
 * @param {string} [placeholderLabel]  Short text shown in the placeholder.
 * @param {string} [objectPosition='center'] Which part of the image to keep when cropping.
 * @param {number} [width]             Intrinsic width, paired with height so the browser reserves space.
 * @param {number} [height]
 * @param {'figure'|'div'} [as='figure'] Use 'div' when a parent already provides the <figure>.
 */
export function Media({
  src,
  alt,
  ratio = '16 / 10',
  sx,
  priority = false,
  placeholderLabel,
  objectPosition = 'center',
  width,
  height,
  as = 'figure',
}) {
  const [state, setState] = useState('loading');
  const loaded = state === 'loaded';

  return (
    <Box
      component={as}
      data-state={state}
      sx={[
        (theme) => ({
          position: 'relative',
          width: '100%',
          aspectRatio: ratio,
          overflow: 'hidden',
          borderRadius: 1,
          bgcolor: 'background.raised',
          boxShadow: `inset 0 0 0 1px ${theme.vars.palette.divider}`,
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {src && state === 'loading' && (
        <Skeleton variant="rectangular" aria-hidden="true" sx={{ position: 'absolute', inset: 0, height: '100%' }} />
      )}

      {src && state !== 'missing' && (
        <Box
          component="img"
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setState('loaded')}
          onError={() => setState('missing')}
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'none' : 'scale(1.035)',
            transition: `opacity 0.9s ${EASE_OUT_CSS}, transform 1.4s ${EASE_OUT_CSS}`,
          }}
        />
      )}

      {(!src || state === 'missing') && (
        // Empty frame: fine diagonal hairlines on a tonal gradient.
        // Deliberately abstract so it can never be mistaken for a screenshot.
        <Box
          role="img"
          aria-label={`Image coming soon: ${alt}`}
          sx={(theme) => ({
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'end start',
            p: 'clamp(16px, 2vw, 28px)',
            background: `repeating-linear-gradient(135deg, transparent 0 13px, ${wash(theme, 0.025)} 13px 14px),
              radial-gradient(120% 90% at 85% 0%, ${glow(theme, 0.05)}, transparent 60%),
              linear-gradient(180deg, ${theme.vars.palette.media.from}, ${theme.vars.palette.media.to})`,
          })}
        >
          <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="overline">Image to come</Typography>
            {placeholderLabel && (
              <Typography variant="body2" component="span" color="text.secondary">
                {placeholderLabel}
              </Typography>
            )}
            {import.meta.env.DEV && (
              <Typography variant="mono" component="code" color="text.disabled" sx={{ wordBreak: 'break-all' }}>
                public{src}
              </Typography>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
