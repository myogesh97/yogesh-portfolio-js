import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { Reveal } from '../../components/Reveal/Reveal';
import { about, profile } from '../../data/profile';
import { certifications, skills } from '../../data/skills';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CONTENT_DELAY } from '../../lib/motion';
import { panelWrapSx } from '../layout';

/** Statement that brightens word by word once the panel settles. */
function Statement({ text }) {
  const reduced = useReducedMotion();
  const words = text.split(' ');
  const sx = (theme) => ({ maxWidth: '24ch', [theme.breakpoints.up('md')]: { maxWidth: '30ch' } });

  if (reduced) {
    return (
      <Typography variant="h4" component="p" sx={sx}>
        {text}
      </Typography>
    );
  }

  return (
    <Typography variant="h4" component="p" sx={sx}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden="true"
          initial={{ opacity: 0.16 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: CONTENT_DELAY + 0.2 + i * 0.022, ease: 'easeOut' }}
        >
          {word}{' '}
        </motion.span>
      ))}
    </Typography>
  );
}

/** Vertical rules between columns: 3 across on desktop, 2 on tablet, none on phones. */
const groupsSx = (theme) => {
  const rule = { pl: 3.5, borderLeft: 1, borderColor: 'divider' };
  const none = { pl: 0, borderLeft: 0 };
  return {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    '& > *': { p: '28px 28px 32px 0', borderBottom: 1, borderColor: 'divider' },
    '& > :not(:nth-of-type(3n + 1))': rule,
    [theme.breakpoints.down('md')]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      '& > :not(:nth-of-type(3n + 1))': none,
      '& > :nth-of-type(2n)': rule,
    },
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      '& > *': { pr: 0 },
      '& > :nth-of-type(2n)': none,
    },
  };
};

export function AboutPanel() {
  return (
    <Box sx={{ ...panelWrapSx, pt: 'clamp(40px, 7vw, 112px)' }}>
      <section aria-label="Profile">
        <Statement text={about.statement} />
      </section>

      <Divider sx={{ mt: 'clamp(56px, 8vw, 120px)' }} />

      <Box
        component="section"
        aria-label="Background"
        sx={(theme) => ({
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
          gap: 'clamp(32px, 6vw, 96px)',
          pt: 'clamp(32px, 4vw, 48px)',
          [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
        })}
      >
        <Reveal
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2.5,
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            lineHeight: 1.65,
            color: 'text.secondary',
            maxWidth: '58ch',
          }}
        >
          {about.paragraphs.map((p) => (
            <Typography key={p} variant="inherit">
              {p}
            </Typography>
          ))}
        </Reveal>

        <Grid container component="ul" spacing={1.5} sx={{ alignContent: 'start' }}>
          {about.figures.map((f, i) => (
            <Grid key={f.label} component="li" size={6}>
              <Reveal delay={i * 0.06} sx={{ height: '100%' }}>
                <Paper
                  variant="outlined"
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.75,
                    p: 'clamp(18px, 2vw, 26px)',
                    borderRadius: '16px',
                  }}
                >
                  <Box
                    component="span"
                    className="tabular"
                    sx={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)', fontWeight: 450, lineHeight: 0.9, letterSpacing: '-0.05em' }}
                  >
                    {f.value}
                  </Box>
                  <Typography variant="caption" color="textSecondary" sx={{ lineHeight: 1.45 }}>
                    {f.label}
                  </Typography>
                </Paper>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box component="section" aria-labelledby="capabilities-title" sx={{ mt: 'clamp(64px, 9vw, 136px)' }}>
        <Reveal
          sx={(theme) => ({
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 3,
            pb: 2.5,
            borderBottom: 1,
            borderColor: 'divider',
            [theme.breakpoints.down('sm')]: { flexDirection: 'column', gap: 1.25 },
          })}
        >
          <Typography id="capabilities-title" variant="h3" component="h3" sx={{ lineHeight: 1 }}>
            Capabilities
          </Typography>
          <Typography variant="body2" color="textDisabled">
            Grouped by what they are for, not by logo.
          </Typography>
        </Reveal>

        <Box sx={groupsSx}>
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.06}>
              <Typography variant="h6" component="h4" sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                <Typography variant="mono" color="textDisabled">
                  {String(i + 1).padStart(2, '0')}
                </Typography>
                {group.title}
              </Typography>
              <Typography variant="caption" component="p" color="textDisabled" sx={{ mt: 1, maxWidth: '34ch' }}>
                {group.note}
              </Typography>
              <Stack component="ul" direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75, mt: 2.25 }}>
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip
                      label={item}
                      sx={{ color: 'text.primary', borderColor: 'ink.lineStrong', fontSize: '0.8125rem' }}
                    />
                  </li>
                ))}
              </Stack>
            </Reveal>
          ))}
        </Box>
      </Box>

      <Reveal
        as="section"
        sx={(theme) => ({
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 3,
          mt: 'clamp(56px, 7vw, 96px)',
          [theme.breakpoints.down('sm')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
          '& p': { mt: 1.25, maxWidth: '36ch' },
        })}
      >
        <div>
          <Typography variant="overline" component="h3">
            Certification
          </Typography>
          {certifications.map((c) => (
            <Typography key={c} variant="body2" color="textSecondary">
              {c}
            </Typography>
          ))}
        </div>
        <div>
          <Typography variant="overline" component="h3">
            Based in
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {profile.location}
          </Typography>
        </div>
        <div>
          <Typography variant="overline" component="h3">
            Availability
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {profile.availability.detail}
          </Typography>
        </div>
      </Reveal>
    </Box>
  );
}
