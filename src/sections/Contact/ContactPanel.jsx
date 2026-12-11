import ArrowOutward from '@mui/icons-material/ArrowOutward';
import Check from '@mui/icons-material/Check';
import ContentCopy from '@mui/icons-material/ContentCopy';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { Reveal } from '../../components/Reveal/Reveal';
import { isPlaceholder, profile } from '../../data/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import { EASE_OUT_CSS } from '../../theme/theme';
import { panelWrapSx } from '../layout';

const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '');

const ARROW = 'ContactPanel-arrow';

/** Large link with an underline that draws in on hover and focus. */
const valueSx = (theme) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1.5,
  minWidth: 0,
  pb: 0.5,
  fontSize: 'clamp(1.25rem, 2.8vw, 2.5rem)',
  fontWeight: 450,
  letterSpacing: '-0.035em',
  lineHeight: 1.1,
  overflowWrap: 'anywhere',
  background: 'linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat',
  transition: `background-size 0.5s ${EASE_OUT_CSS}`,
  // Comfortable touch target on phones.
  [theme.breakpoints.down('sm')]: { minHeight: 44 },
  [`& .${ARROW}`]: {
    flex: 'none',
    color: theme.vars.palette.text.disabled,
    transition: `transform 0.4s ${EASE_OUT_CSS}, color 0.3s ${EASE_OUT_CSS}`,
  },
  '&:hover, &:focus-visible': {
    backgroundSize: '100% 1px',
    [`& .${ARROW}`]: { color: theme.vars.palette.text.primary, transform: 'translate(2px, -2px)' },
  },
});

function Row({ label, delay, children }) {
  return (
    <ListItem sx={{ display: 'block', borderTop: 1, borderColor: 'divider' }}>
      <Reveal
        delay={delay}
        sx={(theme) => ({
          display: 'grid',
          gridTemplateColumns: 'minmax(120px, 200px) minmax(0, 1fr)',
          alignItems: 'center',
          gap: 2,
          minHeight: 'clamp(76px, 9vw, 112px)',
          [theme.breakpoints.down('sm')]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: 0.75, py: 2.5 },
        })}
      >
        <Typography variant="body2" component="span" color="textDisabled">
          {label}
        </Typography>
        {children}
      </Reveal>
    </ListItem>
  );
}

function Missing({ children }) {
  return (
    <Typography variant="mono" color="textDisabled" sx={{ fontSize: '0.8125rem' }}>
      {children}
    </Typography>
  );
}

export function ContactPanel() {
  const time = useLocalTime(profile.timeZone);
  const [copied, setCopied] = useState(false);
  const { email, linkedin, github } = profile.links;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  // Unset links show a reminder in development and are left out of production.
  const channels = [
    { key: 'linkedin', label: 'LinkedIn', value: linkedin },
    { key: 'github', label: 'GitHub', value: github },
  ].filter((c) => import.meta.env.DEV || !isPlaceholder(c.value));

  return (
    <Box sx={panelWrapSx}>
      <Box sx={{ mb: 'clamp(48px, 7vw, 96px)' }}>
        <Typography
          variant="body2"
          color="textSecondary"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 3 }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={(theme) => ({
              width: 7,
              height: 7,
              borderRadius: '50%',
              bgcolor: 'success.main',
              boxShadow: `0 0 0 3px ${theme.vars.palette.ink.liveHalo}`,
            })}
          />
          {profile.availability.label}
        </Typography>
        <Typography variant="h4" component="h3" sx={{ maxWidth: '26ch', lineHeight: 1.1, textWrap: 'balance' }}>
          Email is the quickest way to reach me. I work from {profile.location.split(',')[0]}, where it is{' '}
          <span className="tabular">{time}</span> {profile.timeZoneLabel}.
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mt: 2.5, maxWidth: '48ch', lineHeight: 1.6 }}>
          {profile.availability.detail}
        </Typography>
      </Box>

      <List disablePadding sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Row label="Email">
          {isPlaceholder(email) ? (
            <Missing>Add your email in src/data/profile.js</Missing>
          ) : (
            <Box
              sx={(theme) => ({
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                minWidth: 0,
                [theme.breakpoints.down('sm')]: { flexDirection: 'column', alignItems: 'flex-start' },
              })}
            >
              <Link href={`mailto:${email}`} sx={valueSx}>
                {email}
              </Link>
              <Button
                variant="outlined"
                onClick={copyEmail}
                startIcon={copied ? <Check aria-hidden="true" /> : <ContentCopy aria-hidden="true" />}
                sx={{ flex: 'none', minHeight: 40, fontWeight: 400, '& .MuiButton-startIcon > svg': { fontSize: 15 } }}
              >
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </Box>
          )}
        </Row>

        {channels.map((c, i) => (
          <Row key={c.key} label={c.label} delay={(i + 1) * 0.05}>
            {isPlaceholder(c.value) ? (
              <Missing>Add your {c.label} URL in src/data/profile.js</Missing>
            ) : (
              <Link href={c.value} target="_blank" rel="noopener noreferrer" sx={valueSx}>
                {displayUrl(c.value)}
                <ArrowOutward className={ARROW} aria-hidden="true" sx={{ fontSize: 22 }} />
                <span className="sr-only"> (opens in a new tab)</span>
              </Link>
            )}
          </Row>
        ))}

        <Row label="Résumé" delay={0.15}>
          <Link href={profile.assets.resume} download={profile.assets.resumeFileName} sx={valueSx}>
            Download PDF
            <FileDownloadOutlined className={ARROW} aria-hidden="true" sx={{ fontSize: 20 }} />
          </Link>
        </Row>
      </List>

      {/* A persistent live region announces reliably; the Snackbar is the visual confirmation. */}
      <p className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </p>
      <Snackbar open={copied} onClose={() => setCopied(false)}>
        <Alert severity="success" icon={<Check fontSize="inherit" />} aria-hidden="true">
          Email copied
        </Alert>
      </Snackbar>
    </Box>
  );
}
