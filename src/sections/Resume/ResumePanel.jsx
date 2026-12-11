import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import OpenInNew from '@mui/icons-material/OpenInNew';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Reveal } from '../../components/Reveal/Reveal';
import { experience } from '../../data/experience';
import { profile } from '../../data/profile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function ResumePanel() {
  // Inline PDF viewers are unreliable on phones; show a summary there instead.
  const canPreview = useMediaQuery('(min-width: 900px)');
  const { resume, resumeFileName } = profile.assets;

  return (
    <Box
      sx={(theme) => ({
        display: 'grid',
        gridTemplateColumns: 'minmax(280px, 380px) minmax(0, 1fr)',
        gap: 'clamp(32px, 5vw, 80px)',
        maxWidth: 1320,
        minHeight: '100%',
        mx: 'auto',
        py: 'clamp(32px, 5vw, 64px)',
        px: 'clamp(16px, 4vw, 64px)',
        [theme.breakpoints.down(900)]: { gridTemplateColumns: 'minmax(0, 1fr)', maxWidth: 560 },
      })}
    >
      <Stack sx={{ gap: 4 }}>
        <Typography variant="h3" component="h3" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, lineHeight: 1 }}>
          {profile.name}
          <Typography component="span" variant="body2" color="textSecondary" sx={{ letterSpacing: 0 }}>
            {profile.role} · {profile.yearsOfExperience} years
          </Typography>
        </Typography>

        <Stack sx={{ gap: 1.25 }}>
          <Button
            variant="contained"
            size="large"
            href={resume}
            download={resumeFileName}
            startIcon={<FileDownloadOutlined aria-hidden="true" />}
          >
            Download résumé
          </Button>
          <Button
            variant="outlined"
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<OpenInNew aria-hidden="true" />}
            sx={{ minHeight: 48, fontWeight: 400, '& .MuiButton-endIcon > svg': { fontSize: 15 } }}
          >
            Open in new tab
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </Stack>

        <Reveal sx={{ pt: 3, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="overline" component="h4">
            At a glance
          </Typography>
          <Stack component="ol" sx={{ mt: 2 }}>
            {experience.map((role) => (
              <Box
                component="li"
                key={role.id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  columnGap: 1.5,
                  py: 1.5,
                  borderBottom: 1,
                  borderColor: 'divider',
                }}
              >
                <Typography variant="body2" component="span">
                  {role.company}
                </Typography>
                <Typography variant="caption" color="textDisabled" sx={{ gridColumn: 1 }}>
                  {role.title}
                </Typography>
                <Typography variant="mono" color="textDisabled" sx={{ gridColumn: 2, gridRow: '1 / 3', alignSelf: 'center' }}>
                  {role.startLabel} – {role.endLabel}
                </Typography>
              </Box>
            ))}
          </Stack>
          <Typography variant="caption" component="p" color="textDisabled" sx={{ mt: 2 }}>
            PDF · 1 page
          </Typography>
        </Reveal>
      </Stack>

      {canPreview && (
        <Reveal amount={0.05} delay={0.1} sx={{ minHeight: 0 }}>
          <Paper
            sx={(theme) => ({
              height: '100%',
              borderRadius: '16px',
              overflow: 'hidden',
              bgcolor: 'media.previewBg',
              boxShadow: `inset 0 0 0 1px ${theme.vars.palette.divider}, 0 30px 80px -30px ${theme.vars.palette.media.previewShadow}`,
            })}
          >
            <Box
              component="object"
              data={`${resume}#view=FitH&toolbar=0&navpanes=0`}
              type="application/pdf"
              aria-label="Résumé preview"
              sx={{ display: 'block', width: '100%', height: '100%', minHeight: '70vh', border: 0 }}
            >
              <Box
                sx={{
                  display: 'grid',
                  placeContent: 'center',
                  gap: 1.5,
                  height: '100%',
                  minHeight: '60vh',
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                <p>Your browser can’t show the PDF inline.</p>
                <Link href={resume} download={resumeFileName} underline="always" sx={{ color: 'text.primary', textUnderlineOffset: 4 }}>
                  Download it instead
                </Link>
              </Box>
            </Box>
          </Paper>
        </Reveal>
      )}
    </Box>
  );
}
