import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { Reveal } from '../../components/Reveal/Reveal';
import { experience } from '../../data/experience';
import { CONTENT_DELAY, EASE_SURFACE } from '../../lib/motion';
import { wash } from '../../theme/theme';
import { panelWrapSx } from '../layout';

const toMonths = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

const duration = (role) => {
  const months = toMonths(role.end) - toMonths(role.start);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`);
  return parts.join(' ');
};

/** Proportional bar of every role on one axis. Decorative: the list below is the content. */
function Scale() {
  const chronological = [...experience].reverse();
  const start = toMonths(chronological[0].start);
  const end = toMonths(chronological[chronological.length - 1].end);
  const span = end - start;
  const firstYear = Math.floor(start / 12);
  const lastYear = Math.floor(end / 12);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
  const compact = (theme) => theme.breakpoints.down(768);

  return (
    <Box aria-hidden="true" sx={{ mt: 'clamp(40px, 6vw, 72px)' }}>
      <Box sx={(theme) => ({ position: 'relative', height: 44, [compact(theme)]: { height: 36 } })}>
        {chronological.map((role, i) => {
          const latest = i === chronological.length - 1;
          return (
            <Box
              component={motion.div}
              key={role.id}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE_SURFACE, delay: CONTENT_DELAY + 0.15 + i * 0.12 }}
              sx={(theme) => ({
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${((toMonths(role.start) - start) / span) * 100}%`,
                width: `${((toMonths(role.end) - toMonths(role.start)) / span) * 100}%`,
                transformOrigin: 'left center',
                display: 'flex',
                alignItems: 'center',
                px: 1.5,
                borderRadius: '10px',
                bgcolor: wash(theme, latest ? 0.1 : 0.05),
                boxShadow: `inset 0 0 0 1px ${theme.vars.palette.ink.lineStrong}, 0 0 0 2px ${theme.vars.palette.glass.surfaceRing}`,
                overflow: 'hidden',
              })}
            >
              <Typography
                component="span"
                sx={(theme) => ({
                  fontSize: '0.75rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  color: latest ? 'text.primary' : 'text.secondary',
                  [compact(theme)]: { display: 'none' },
                })}
              >
                {role.company}
              </Typography>
            </Box>
          );
        })}
      </Box>
      <Box
        sx={(theme) => ({
          position: 'relative',
          height: 28,
          mt: 1.25,
          borderTop: 1,
          borderColor: 'divider',
          // Alternate years only on small screens; first and last always show.
          [compact(theme)]: { '& > :nth-of-type(even):not(:last-of-type)': { display: 'none' } },
        })}
      >
        {years.map((year, i) => (
          <Typography
            key={year}
            variant="mono"
            color="textDisabled"
            sx={(theme) => ({
              position: 'absolute',
              top: 8,
              left: `${Math.max(0, ((year * 12 - start) / span) * 100)}%`,
              lineHeight: 1,
              transform: i === 0 ? 'none' : 'translateX(-50%)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -9,
                left: i === 0 ? 0 : '50%',
                width: '1px',
                height: 5,
                bgcolor: theme.vars.palette.ink.lineStrong,
              },
            })}
          >
            {year}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

export function ExperiencePanel() {
  return (
    <Box sx={panelWrapSx}>
      <Box sx={{ mb: 'clamp(48px, 7vw, 96px)' }}>
        <Typography variant="h2" component="h3" sx={{ maxWidth: '20ch' }}>
          From WordPress themes and a React ordering app to accessibility-first government platforms.
        </Typography>
        <Scale />
      </Box>

      <Stack component="ol">
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={role.id}
            amount={0.2}
            sx={(theme) => ({
              display: 'grid',
              gridTemplateColumns: 'minmax(180px, 260px) minmax(0, 1fr)',
              gap: 'clamp(20px, 4vw, 64px)',
              py: 'clamp(28px, 4vw, 48px)',
              borderTop: 1,
              borderColor: 'divider',
              [theme.breakpoints.down(768)]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: 1.75 },
            })}
          >
            <Box
              sx={(theme) => ({
                display: 'flex',
                flexDirection: 'column',
                gap: 0.75,
                [theme.breakpoints.down(768)]: { flexDirection: 'row', gap: 1.5 },
              })}
            >
              <Typography variant="mono" sx={{ fontSize: '0.8125rem', letterSpacing: '0.01em' }}>
                {role.startLabel} – {role.endLabel}
              </Typography>
              <Typography variant="caption" color="textDisabled">
                {duration(role)}
              </Typography>
            </Box>

            <Box sx={{ maxWidth: 760 }}>
              <Typography variant="h3" component="h4" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
                {role.company}
                {i === 0 && <Chip color="primary" label="Most recent" sx={{ fontSize: '0.6875rem', letterSpacing: '0.02em' }} />}
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                {role.title} <span aria-hidden="true">·</span> {role.location}
              </Typography>

              {role.summary && (
                <Typography
                  sx={{ mt: 3, fontSize: 'clamp(1.125rem, 1.5vw, 1.375rem)', lineHeight: 1.4, letterSpacing: '-0.015em', textWrap: 'pretty' }}
                >
                  {role.summary}
                </Typography>
              )}

              <Stack component="ul" sx={{ mt: 2.5 }}>
                {role.points.map((point) => (
                  <Typography
                    component="li"
                    key={point}
                    color="textSecondary"
                    sx={(theme) => ({
                      position: 'relative',
                      py: '11px',
                      pl: '22px',
                      fontSize: '0.9375rem',
                      lineHeight: 1.6,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        left: 2,
                        top: 21,
                        width: 8,
                        height: '1px',
                        bgcolor: theme.vars.palette.text.disabled,
                      },
                    })}
                  >
                    {point}
                  </Typography>
                ))}
              </Stack>

              <Stack
                component="ul"
                direction="row"
                useFlexGap
                aria-label={`${role.company} stack`}
                sx={{ flexWrap: 'wrap', gap: 0.75, mt: 2.5 }}
              >
                {role.stack.map((s) => (
                  <li key={s}>
                    <Chip label={s} />
                  </li>
                ))}
              </Stack>
            </Box>
          </Reveal>
        ))}
      </Stack>
    </Box>
  );
}
