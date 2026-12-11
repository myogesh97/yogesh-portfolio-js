import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { experience } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { EASE_OUT_CSS, PILL, wash } from '../../theme/theme';

/* Quiet previews inside each home card. All decorative (aria-hidden on
   the card body); the card's label and description carry the meaning.
   Everything renders as <span> because the card is a <button>. */

function Caption({ children }) {
  return (
    <Typography variant="caption" color="textSecondary" component="span" sx={{ display: 'block', maxWidth: '30ch', textWrap: 'pretty' }}>
      {children}
    </Typography>
  );
}

export function AboutPreview() {
  return (
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
      <Box
        component="span"
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 0.75,
          fontSize: 'clamp(2.75rem, 4.4vw, 4.5rem)',
          fontWeight: 450,
          letterSpacing: '-0.05em',
          lineHeight: 0.9,
        }}
      >
        {profile.yearsOfExperience}
        <Typography variant="body2" component="span" color="textSecondary" sx={{ letterSpacing: 0 }}>
          yrs
        </Typography>
      </Box>
      <Caption>of production frontend across government and enterprise platforms</Caption>
    </Box>
  );
}

/** Projects listed on short laptop screens; the rest are hidden below. */
const SHORT_LIST = 3;
const SHORT_SCREEN = '@media (max-height: 820px) and (min-width: 1024px)';

export function WorkPreview() {
  return (
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 1.75 }}>
      <Box component="span" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Typography variant="overline">Case studies</Typography>
        <Typography variant="mono" color="textDisabled" sx={{ fontSize: '0.8125rem' }}>
          {String(projects.length).padStart(2, '0')}
        </Typography>
      </Box>
      <Box
        component="span"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          flex: 1,
          minHeight: 0,
          [SHORT_SCREEN]: { [`& > [data-item]:nth-of-type(n + ${SHORT_LIST + 1})`]: { display: 'none' } },
        }}
      >
        {projects.map((p, i) => (
          <Box
            component="span"
            key={p.slug}
            data-item
            sx={(theme) => ({
              display: 'grid',
              gridTemplateColumns: '2.2rem 1fr auto',
              alignItems: 'baseline',
              gap: 1,
              py: '7px',
              borderTop: 1,
              borderColor: 'divider',
              ...theme.typography.body2,
              color: 'text.secondary',
              transition: `color 0.35s ${EASE_OUT_CSS}, transform 0.5s ${EASE_OUT_CSS}`,
              transitionDelay: `${i * 30}ms`,
              '@media (hover: hover) and (pointer: fine)': {
                'button:hover &': { color: 'text.primary', transform: 'translateX(4px)' },
              },
              [theme.breakpoints.down('sm')]: { gridTemplateColumns: '1.8rem 1fr' },
            })}
          >
            <Typography variant="mono" color="textDisabled">
              {String(i + 1).padStart(2, '0')}
            </Typography>
            <Box component="span" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {p.title}
            </Box>
            <Typography variant="caption" color="textDisabled" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              {p.region ?? ''}
            </Typography>
          </Box>
        ))}
        {projects.length > SHORT_LIST && (
          // Only shown when the list is cut short.
          <Typography
            variant="caption"
            color="textDisabled"
            sx={{ display: 'none', [SHORT_SCREEN]: { display: 'block', pt: '7px', pl: '2.2rem', borderTop: 1, borderColor: 'divider' } }}
          >
            + {projects.length - SHORT_LIST} more
          </Typography>
        )}
      </Box>
    </Box>
  );
}

const toMonths = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

export function ExperiencePreview() {
  const start = Math.min(...experience.map((r) => toMonths(r.start)));
  const end = Math.max(...experience.map((r) => toMonths(r.end)));
  const span = end - start;
  const first = experience[experience.length - 1].startLabel.split(' ')[1];
  const last = experience[0].endLabel.split(' ')[1];

  return (
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 1.25, height: '100%' }}>
      <Box component="span" sx={(theme) => ({ position: 'relative', display: 'block', height: 6, borderRadius: PILL, bgcolor: wash(theme, 0.05) })}>
        {[...experience].reverse().map((role) => (
          <Box
            component="span"
            key={role.id}
            sx={(theme) => ({
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${((toMonths(role.start) - start) / span) * 100}%`,
              width: `${((toMonths(role.end) - toMonths(role.start)) / span) * 100}%`,
              borderRadius: PILL,
              bgcolor: wash(theme, 0.34),
              boxShadow: `0 0 0 1.5px ${theme.vars.palette.glass.surfaceRing}`,
              '&:last-of-type': { bgcolor: 'text.primary' },
            })}
          />
        ))}
      </Box>
      <Box component="span" sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="mono" color="textDisabled">
          {first}
        </Typography>
        <Typography variant="mono" color="textDisabled">
          {last}
        </Typography>
      </Box>
    </Box>
  );
}

export function ContactPreview() {
  return (
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
      <Box
        component="span"
        sx={{
          fontSize: 'clamp(1.25rem, 1.9vw, 1.75rem)',
          fontWeight: 450,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          maxWidth: '18ch',
        }}
      >
        {profile.availability.label}.
      </Box>
      <Caption>{profile.availability.detail}</Caption>
    </Box>
  );
}

export function ResumePreview() {
  return (
    <Box component="span" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <Typography variant="overline">PDF</Typography>
      <FileDownloadOutlined sx={{ fontSize: 18, color: 'text.disabled' }} />
    </Box>
  );
}
