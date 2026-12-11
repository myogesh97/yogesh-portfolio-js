import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { GlassCard } from '../../components/GlassCard/GlassCard';
import { TopBar } from '../../components/TopBar/TopBar';
import { profile } from '../../data/profile';
import { sectionMeta } from '../../data/sections';
import { EASE_SURFACE, EASE_OUT } from '../../lib/motion';
import { PhotoTile } from './PhotoTile';
import { AboutPreview, ContactPreview, ExperiencePreview, ResumePreview, WorkPreview } from './previews';

const CARDS = [
  { id: 'about', description: 'Profile, capabilities and focus areas.', Preview: AboutPreview },
  { id: 'work', description: 'Six case studies from government and enterprise platforms.', Preview: WorkPreview },
  { id: 'contact', description: 'Email, LinkedIn and availability.', Preview: ContactPreview },
  { id: 'experience', description: 'Roles from 2019 to 2026.', Preview: ExperiencePreview },
  { id: 'resume', description: 'Preview and download the PDF.', Preview: ResumePreview },
];

const repeat = (area, n) => Array(n).fill(area).join(' ');

/** Card placement per breakpoint. Each card (and the photo) sits in the grid area named after its id. */
const gridSx = (theme) => ({
  position: 'relative',
  zIndex: 2,
  display: 'grid',
  gap: 'clamp(10px, 1vw, 14px)',
  minHeight: 0,
  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
  gridTemplateRows: 'minmax(0, 1.18fr) minmax(0, 0.56fr) minmax(0, 0.5fr)',
  gridTemplateAreas: `
    "${repeat('about', 4)} ${repeat('work', 8)}"
    "${repeat('contact', 6)} ${repeat('photo', 3)} ${repeat('experience', 3)}"
    "${repeat('contact', 6)} ${repeat('photo', 3)} ${repeat('resume', 3)}"`,
  // Short laptop screens: keep one composed screen but let it scroll if needed.
  [`${theme.breakpoints.up('md')} and (max-height: 700px)`]: {
    gridTemplateRows: '300px 150px 130px',
  },
  // Tablet: recomposed, page scrolls.
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gridTemplateRows: 'none',
    gridAutoRows: 'auto',
    gridTemplateAreas: `"work work" "about photo" "experience photo" "contact resume"`,
    '& > [data-area=work]': { minHeight: 320 },
    '& > [data-area=about]': { minHeight: 210 },
    '& > [data-area=experience]': { minHeight: 190 },
    '& > [data-area=contact], & > [data-area=resume]': { minHeight: 200 },
  },
  [theme.breakpoints.down('sm')]: {
    gridTemplateAreas: `"work work" "about photo" "experience photo" "contact contact" "resume resume"`,
    '& > [data-area=work]': { minHeight: 300 },
    '& > [data-area=about], & > [data-area=experience]': { minHeight: 168 },
    '& > [data-area=contact]': { minHeight: 150 },
    '& > [data-area=resume]': { minHeight: 116 },
  },
});

/** Word that rises out of a mask on first load. */
function MaskWord({ children, delay, animateIn }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        // Room for descenders without clipping them
        p: '0.04em 0.04em 0.16em 0',
        mb: '-0.16em',
      }}
    >
      <Box
        component={motion.span}
        initial={animateIn ? { y: '108%' } : false}
        animate={{ y: '0%' }}
        transition={{ duration: 1.1, ease: EASE_SURFACE, delay }}
        sx={{ display: 'inline-block' }}
      >
        {children}
      </Box>
    </Box>
  );
}

/**
 * Props
 * @param {string|null} activePanel     Id of the open panel, or null on the home screen.
 * @param {string|null} restoreFocusTo  Id of the card that should take focus (after a panel closes).
 * @param {boolean} animateIn           Play the first-load entrance animation.
 * @param {number} radius               Card corner radius in px.
 * @param {(id: string) => void} onOpen Opens a section.
 */
export function Home({ activePanel, restoreFocusTo, animateIn, radius, onOpen }) {
  return (
    <Box
      component="main"
      id="main"
      inert={activePanel !== null}
      sx={(theme) => ({
        '--name-size': 'clamp(3.5rem, min(10.2vw, 20vh), 11.5rem)',
        position: 'relative',
        zIndex: 1,
        display: 'grid',
        gridTemplateRows: 'auto auto minmax(0, 1fr)',
        height: '100dvh',
        minHeight: 640,
        p: '22px clamp(16px, 2vw, 28px) clamp(16px, 2vw, 28px)',
        [`${theme.breakpoints.up('md')} and (max-height: 700px)`]: { height: 'auto', minHeight: '100dvh' },
        [theme.breakpoints.down('md')]: { height: 'auto', minHeight: '100dvh', gridTemplateRows: 'auto auto auto' },
        [theme.breakpoints.down('sm')]: {
          pt: 'calc(18px + env(safe-area-inset-top))',
          pb: 'calc(clamp(16px, 2vw, 28px) + env(safe-area-inset-bottom))',
        },
      })}
    >
      <TopBar animateIn={animateIn} />

      <Box
        component="section"
        aria-labelledby="hero-name"
        sx={(theme) => ({
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 4,
          mt: 'clamp(20px, 4.5vh, 56px)',
          [theme.breakpoints.down('md')]: { flexDirection: 'column', alignItems: 'flex-start', gap: 2.5, mt: 5 },
          [theme.breakpoints.down('sm')]: { mt: 4.5, gap: 2.25 },
        })}
      >
        <Typography
          variant="h1"
          component="h1"
          id="hero-name"
          sx={(theme) => ({
            fontSize: 'var(--name-size)',
            whiteSpace: 'nowrap',
            ml: '-0.04em',
            // Letters sit behind the cards; the glass blurs their lower edge.
            mb: 'calc(var(--name-size) * -0.02)',
            color: 'ink.name',
            userSelect: 'none',
            [theme.breakpoints.down('md')]: {
              '--name-size': 'clamp(3.5rem, 13vw, 8rem)',
              mb: 'calc(var(--name-size) * -0.04)',
            },
            [theme.breakpoints.down('sm')]: {
              '--name-size': 'clamp(3rem, 17.5vw, 5rem)',
              whiteSpace: 'normal',
              lineHeight: 0.9,
            },
          })}
        >
          <MaskWord delay={0.05} animateIn={animateIn}>
            {profile.firstName}
          </MaskWord>{' '}
          <MaskWord delay={0.14} animateIn={animateIn}>
            {profile.lastName}
          </MaskWord>
        </Typography>

        <Box
          component={motion.div}
          initial={animateIn ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.35 }}
          sx={(theme) => ({
            flex: 'none',
            width: 'min(360px, 28vw)',
            pb: 'calc(var(--name-size) * 0.3)',
            [theme.breakpoints.down('md')]: { order: -1, width: 'min(460px, 100%)', pb: 0 },
          })}
        >
          <Typography variant="body2" sx={{ mb: 1.25 }}>
            <span className="sr-only">{profile.role}. Focus: </span>
            {profile.focus.map((item, i) => (
              <Box component="span" key={item} sx={{ whiteSpace: 'nowrap' }}>
                {i > 0 && (
                  <Box component="span" aria-hidden="true" sx={{ mx: '0.5em', color: 'text.disabled' }}>
                    ·
                  </Box>
                )}
                {item}
              </Box>
            ))}
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ textWrap: 'pretty' }}>
            {profile.headline}
          </Typography>
        </Box>
      </Box>

      <Box component="nav" aria-label="Sections" sx={gridSx}>
        {CARDS.map(({ id, description, Preview }, order) =>
          activePanel === id ? (
            // Holds the grid cell while the card lives on as the open panel.
            <Box key={id} data-area={id} aria-hidden="true" sx={{ gridArea: id }} />
          ) : (
            <GlassCard
              key={id}
              id={id}
              label={sectionMeta[id].label}
              description={description}
              data-area={id}
              sx={{ gridArea: id }}
              radius={radius}
              order={order}
              animateIn={animateIn}
              restoreFocus={restoreFocusTo === id}
              onOpen={onOpen}
            >
              <Preview />
            </GlassCard>
          ),
        )}
        <PhotoTile sx={{ gridArea: 'photo' }} radius={radius} animateIn={animateIn} />
      </Box>
    </Box>
  );
}
