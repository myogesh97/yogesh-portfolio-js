import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { usePanelScroll } from '../../components/GlassPanel/PanelScrollContext';
import { getProject, projects, shortEngagements } from '../../data/projects';
import { EASE_OUT_CSS, PILL } from '../../theme/theme';
import { CaseStudy } from './CaseStudy';

const PANEL_ID = 'work-tabpanel';
const tabId = (slug) => `work-tab-${slug}`;

/** Desktop: a vertical index with a dot on the active row. */
const railTabSx = (theme) => ({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: '2rem 1fr',
  alignItems: 'start',
  gap: 0.75,
  maxWidth: 'none',
  width: '100%',
  minHeight: 0,
  py: 1.5,
  px: 0,
  overflow: 'visible',
  textAlign: 'left',
  borderTop: 1,
  borderColor: 'divider',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: -14,
    top: 17,
    width: 4,
    height: 4,
    borderRadius: '50%',
    bgcolor: theme.vars.palette.text.primary,
    opacity: 0,
    transform: 'scale(0.4)',
    transition: `opacity 0.3s ${EASE_OUT_CSS}, transform 0.4s ${EASE_OUT_CSS}`,
  },
  '&.Mui-selected::before': { opacity: 1, transform: 'none' },
});

/** Tablet and phone: a horizontal strip of pills; the active one is filled. */
const stripTabSx = (theme) => ({
  flexDirection: 'row',
  gap: 1,
  minHeight: 40,
  px: 1.75,
  borderRadius: PILL,
  whiteSpace: 'nowrap',
  boxShadow: `inset 0 0 0 1px ${theme.vars.palette.divider}`,
  '&.Mui-selected': {
    bgcolor: theme.vars.palette.text.primary,
    color: theme.vars.palette.background.default,
    boxShadow: 'none',
  },
  '&.Mui-selected .WorkTab-index': { color: 'inherit' },
});

/**
 * Opens straight into the lead case study. A persistent index (MUI Tabs)
 * lets you jump anywhere; "Next project" at the foot of each study pages through.
 *
 * Props
 * @param {string|null} slug               Project in the URL (/#work/msde), or null for the first one.
 * @param {(slug: string) => void} onSelect Called when a project is picked from the index or "Next".
 */
export function WorkPanel({ slug, onSelect }) {
  const theme = useTheme();
  const wide = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const current = getProject(slug ?? undefined) ?? projects[0];
  const index = projects.indexOf(current);
  const next = projects[(index + 1) % projects.length];
  const scroll = usePanelScroll();
  const switched = useRef(false);

  const select = (target) => {
    if (target === current.slug) return;
    switched.current = true;
    onSelect(target);
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(220px, 280px) minmax(0, 1fr)' },
        gap: { xs: 0, md: 'clamp(24px, 4vw, 72px)' },
        maxWidth: 1440,
        mx: 'auto',
        px: { xs: 0, md: 'clamp(16px, 3vw, 48px)' },
      }}
    >
      <Box
        component="nav"
        aria-label="Projects"
        sx={(t) => ({
          position: 'sticky',
          top: 0,
          alignSelf: 'start',
          pt: 5,
          pb: 4,
          maxHeight: 'calc(100dvh - 24px - 64px)',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          [t.breakpoints.down('md')]: {
            zIndex: 2,
            maxHeight: 'none',
            p: 0,
            overflow: 'visible',
            bgcolor: 'glass.rail',
            WebkitBackdropFilter: 'blur(20px)',
            backdropFilter: 'blur(20px)',
            borderBottom: 1,
            borderColor: 'divider',
          },
        })}
      >
        {wide && (
          <Typography variant="overline" component="p" sx={{ mb: 1.75 }}>
            Index
          </Typography>
        )}

        <Tabs
          value={current.slug}
          onChange={(_, value) => select(value)}
          orientation={wide ? 'vertical' : 'horizontal'}
          // The rail scrolls itself on desktop; the strip scrolls sideways below that.
          variant={wide ? 'standard' : 'scrollable'}
          scrollButtons="auto"
          aria-label="Case studies"
          sx={{
            minHeight: 0,
            // Room inside the scroller for the active-row dot, which sits left of the rows.
            ...(wide && { ml: '-14px', '& .MuiTabs-list': { pl: '14px' } }),
            ...(!wide && { '& .MuiTabs-list': { gap: 0.75, px: 'clamp(16px, 3vw, 48px)', py: 1.25 } }),
          }}
        >
          {projects.map((project, i) => (
            <Tab
              key={project.slug}
              value={project.slug}
              id={tabId(project.slug)}
              aria-controls={PANEL_ID}
              sx={wide ? railTabSx : stripTabSx}
              label={
                <>
                  <Typography
                    variant="mono"
                    className="WorkTab-index"
                    color={wide ? 'inherit' : 'textDisabled'}
                    sx={{ lineHeight: wide ? 1.7 : 1 }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </Typography>
                  <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                    <Typography variant="body2" component="span" sx={{ lineHeight: 1.35 }}>
                      {project.title}
                    </Typography>
                    {wide && (
                      <Typography variant="caption" component="span" color="textDisabled" sx={{ fontSize: '0.75rem' }}>
                        {project.client.split(' · ')[0]}
                      </Typography>
                    )}
                  </Box>
                </>
              }
            />
          ))}
        </Tabs>

        {wide && (
          <Typography
            variant="caption"
            component="p"
            color="textDisabled"
            sx={{ mt: 2.5, pt: 2, borderTop: 1, borderColor: 'divider', fontSize: '0.75rem', lineHeight: 1.6 }}
          >
            {shortEngagements}
          </Typography>
        )}
      </Box>

      <Box
        id={PANEL_ID}
        role="tabpanel"
        aria-labelledby={tabId(current.slug)}
        sx={{ minWidth: 0, px: { xs: 'clamp(16px, 3vw, 48px)', md: 0 } }}
      >
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            if (scroll?.current) scroll.current.scrollTop = 0;
          }}
        >
          <CaseStudy
            key={current.slug}
            project={current}
            index={index}
            total={projects.length}
            next={next}
            onNext={() => select(next.slug)}
            focusOnMount={switched.current}
          />
        </AnimatePresence>
      </Box>
    </Box>
  );
}
