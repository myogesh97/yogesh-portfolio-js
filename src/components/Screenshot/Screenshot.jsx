import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Media } from '../Media/Media';

/** Intrinsic width/height from an aspect ratio, so the img reserves its box before it loads. */
function dimensions(aspectRatio) {
  const [w, h] = aspectRatio.split('/').map((n) => Number(n.trim()));
  const width = 1600;
  return { width, height: Math.round((width * h) / w) };
}

/**
 * A case study screenshot in a matted frame. Missing or broken images
 * fall back to Media's "Image to come" placeholder.
 *
 * Props
 * @param {string} src                       Image path inside /public.
 * @param {string} alt                       Alt text describing the screenshot. Required.
 * @param {string} [caption]                 Visible caption under the image.
 * @param {string} [aspectRatio='16 / 10']   CSS aspect-ratio of the image area.
 * @param {boolean} [priority=false]         Load immediately (the hero shot). Everything else lazy-loads.
 * @param {string} [placeholderLabel]        Short text shown in the placeholder.
 * @param {object} [sx]                      MUI sx styles for the frame.
 */
export function Screenshot({ src, alt, caption, aspectRatio = '16 / 10', priority = false, placeholderLabel, sx }) {
  const { width, height } = dimensions(aspectRatio);

  return (
    <Box
      component="figure"
      sx={[
        (theme) => ({
          m: 0,
          p: 1,
          borderRadius: 1,
          bgcolor: 'background.raised',
          boxShadow: `inset 0 0 0 1px ${theme.vars.palette.media.frameLine}, 0 30px 80px -32px ${theme.vars.palette.media.shotShadow}`,
        }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Media
        as="div"
        // Inner corners follow the outer radius minus the padding.
        sx={{ borderRadius: '4px' }}
        src={src}
        alt={alt}
        ratio={aspectRatio}
        width={width}
        height={height}
        priority={priority}
        placeholderLabel={placeholderLabel}
        objectPosition="top"
      />
      {caption && (
        <Typography
          component="figcaption"
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', pt: 1.25, px: 0.5, pb: 0.25 }}
        >
          {caption}
        </Typography>
      )}
    </Box>
  );
}
