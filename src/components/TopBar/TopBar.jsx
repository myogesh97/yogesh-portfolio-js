import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import { EASE_OUT } from '../../lib/motion';
import { EASE_OUT_CSS } from '../../theme/theme';
import { useColorMode } from '../../theme/useColorMode';

const pulse = keyframes`
  0% { transform: scale(0.6); opacity: 0.9; }
  70%, 100% { transform: scale(2); opacity: 0; }
`;

/** Availability dot with a slow ring. The ring is off under reduced motion. Chip passes its icon className. */
function LiveDot({ className }) {
  return (
    <Box
      component="span"
      className={className}
      aria-hidden="true"
      sx={(theme) => ({
        position: 'relative',
        width: 7,
        height: 7,
        borderRadius: '50%',
        bgcolor: 'success.main',
        boxShadow: `0 0 0 3px ${theme.vars.palette.ink.liveHalo}`,
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: -3,
          borderRadius: '50%',
          border: `1px solid ${theme.vars.palette.ink.liveRing}`,
          animation: `${pulse} 2.8s ${EASE_OUT_CSS} infinite`,
          '@media (prefers-reduced-motion: reduce)': { display: 'none' },
        },
      })}
    />
  );
}

function ColorModeToggle() {
  const { mode, toggle } = useColorMode();
  const isDark = mode === 'dark';

  return (
    <IconButton size="small" onClick={toggle} aria-label="Dark theme" aria-pressed={isDark} sx={{ mr: -0.75 }}>
      {isDark ? <DarkModeOutlined sx={{ fontSize: 18 }} /> : <LightModeOutlined sx={{ fontSize: 18 }} />}
    </IconButton>
  );
}

export function TopBar({ animateIn }) {
  const time = useLocalTime(profile.timeZone);

  return (
    <AppBar
      component={motion.header}
      position="static"
      color="transparent"
      elevation={0}
      initial={animateIn ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
      sx={{ zIndex: 'auto', boxShadow: 'none' }}
    >
      <Toolbar
        variant="dense"
        disableGutters
        sx={(theme) => ({
          minHeight: 'auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 5fr) auto auto auto',
          alignItems: 'center',
          gap: 3,
          ...theme.typography.body2,
          lineHeight: 1,
          letterSpacing: '-0.005em',
          [theme.breakpoints.down('md')]: {
            gridTemplateColumns: '1fr auto auto',
            rowGap: 1.25,
          },
          [theme.breakpoints.down('sm')]: { fontSize: theme.typography.caption.fontSize, columnGap: 1.5 },
        })}
      >
        <Box component="span" sx={{ fontWeight: 500 }}>
          {profile.name}
        </Box>
        <Box component="span" sx={{ color: 'text.secondary', display: { xs: 'none', md: 'inline' } }}>
          {profile.role}
        </Box>
        <Box component="span" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>
          {profile.location.split(',')[0]} <span aria-hidden="true">·</span>{' '}
          <time className="tabular">{time}</time>
          <span className="sr-only"> {profile.timeZoneLabel}</span>
        </Box>
        {profile.availability.open && (
          <Chip
            icon={<LiveDot />}
            label={profile.availability.label}
            sx={(theme) => ({
              justifySelf: 'start',
              color: 'text.secondary',
              fontSize: 'inherit',
              '& .MuiChip-icon': { ml: 1.25, mr: -0.25 },
              [theme.breakpoints.down('md')]: { gridColumn: '1 / -1', gridRow: 2 },
            })}
          />
        )}
        <ColorModeToggle />
      </Toolbar>
    </AppBar>
  );
}
