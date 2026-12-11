import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Reveal } from '../../components/Reveal/Reveal';
import { Screenshot } from '../../components/Screenshot/Screenshot';
import { EASE_OUT } from '../../lib/motion';
import { EASE_OUT_CSS } from '../../theme/theme';

const pad = (n) => String(n).padStart(2, '0');

/** Columns of facts with hairlines between them; 2 across on tablet. */
const metaSx = (count) => (theme) => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${count === 3 ? 3 : 4}, minmax(0, 1fr))`,
  m: 0,
  borderTop: 1,
  borderColor: 'divider',
  '& > div': { display: 'flex', flexDirection: 'column', gap: 1, py: 2.25, pr: 2.5 },
  '& > div + div': { pl: 2.5, borderLeft: 1, borderColor: 'divider' },
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    '& > div:nth-of-type(3)': { pl: 0, borderLeft: 0 },
    '& > div:nth-of-type(n + 3)': { borderTop: 1, borderColor: 'divider' },
  },
});

function ChapterTitle({ no, children }) {
  return (
    <Typography
      variant="body2"
      component="h4"
      color="textSecondary"
      sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5, fontWeight: 450 }}
    >
      <Typography
        variant="mono"
        color="textDisabled"
        sx={(theme) => ({
          display: 'inline-grid',
          placeItems: 'center',
          width: 22,
          height: 22,
          borderRadius: '50%',
          fontSize: '0.625rem',
          boxShadow: `inset 0 0 0 1px ${theme.vars.palette.ink.lineStrong}`,
        })}
      >
        {no}
      </Typography>
      {children}
    </Typography>
  );
}

/**
 * Props
 * @param {object} project      One entry from data/projects.js.
 * @param {number} index        Its position (0-based) in the list.
 * @param {number} total        How many projects there are.
 * @param {object} next         The project that "Next project" goes to.
 * @param {() => void} onNext   Called when "Next project" is clicked.
 * @param {boolean} focusOnMount Move focus to the title on mount (after switching projects),
 *                               so keyboard and screen reader users land on the new content.
 */
export function CaseStudy({ project, index, total, next, onNext, focusOnMount }) {
  const titleRef = useRef(null);
  const titleId = `case-${project.slug}`;

  useEffect(() => {
    if (focusOnMount) titleRef.current?.focus({ preventScroll: true });
  }, [focusOnMount]);

  const meta = [
    { term: 'Role', value: project.role },
    { term: 'Engagement', value: `${project.hours} hours` },
    { term: 'Delivered at', value: project.company },
    { term: 'Region', value: project.region },
  ].filter((item) => Boolean(item.value));

  const figures = project.figures ?? [];
  const single = figures.length === 1;

  return (
    <Box
      component={motion.article}
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.22, ease: EASE_OUT } }}
      sx={(theme) => ({ pt: 5, pb: 'clamp(40px, 6vw, 96px)', [theme.breakpoints.down('md')]: { pt: 3.5 } })}
    >
      {/* ---- Title ---- */}
      <Box component="header" sx={{ maxWidth: 960, mb: 'clamp(28px, 4vw, 48px)' }}>
        <Typography
          variant="overline"
          component="p"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.75, mb: 2.5, letterSpacing: '0.06em', lineHeight: 1.2 }}
        >
          <Box component="span" className="tabular" sx={{ flex: 'none', whiteSpace: 'nowrap' }}>
            {pad(index + 1)} / {pad(total)}
          </Box>
          <Box component="span" aria-hidden="true" sx={{ flex: 'none', width: 28, height: '1px', bgcolor: 'ink.lineStrong' }} />
          <span>{project.client}</span>
        </Typography>
        <Typography
          variant="h2"
          component="h3"
          id={titleId}
          ref={titleRef}
          tabIndex={-1}
          sx={{ lineHeight: 0.98, '&:focus-visible': { outlineOffset: 6 } }}
        >
          {project.title}
        </Typography>
        <Typography
          color="textSecondary"
          sx={{ mt: 2.5, maxWidth: '44ch', fontSize: 'clamp(1.0625rem, 1.4vw, 1.25rem)', lineHeight: 1.5, textWrap: 'pretty' }}
        >
          {project.summary}
        </Typography>
      </Box>

      {/* ---- Hero image ---- */}
      <Reveal amount={0.1} delay={0.08} sx={{ mb: 'clamp(28px, 4vw, 48px)' }}>
        <Screenshot
          src={project.images.cover}
          alt={project.images.alt}
          caption={project.images.caption}
          aspectRatio="2 / 1"
          priority
          placeholderLabel={project.shortName}
        />
      </Reveal>

      {/* ---- Facts ---- */}
      <Reveal>
        <Box component="dl" sx={metaSx(meta.length)}>
          {meta.map(({ term, value }) => (
            <div key={term}>
              <Typography variant="overline" component="dt">
                {term}
              </Typography>
              <Typography variant="body2" component="dd" sx={{ lineHeight: 1.45 }}>
                {value}
              </Typography>
            </div>
          ))}
        </Box>
      </Reveal>

      <Reveal
        sx={(theme) => ({
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px 24px',
          justifyContent: 'space-between',
          py: 2.25,
          borderTop: 1,
          borderBottom: 1,
          borderColor: 'divider',
          [theme.breakpoints.down(720)]: { flexDirection: 'column' },
        })}
      >
        <Stack component="ul" direction="row" useFlexGap aria-label="Focus areas" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
          {project.focus.map((tag) => (
            <li key={tag}>
              <Chip variant="filled" label={tag} />
            </li>
          ))}
        </Stack>
        <Stack component="ul" direction="row" useFlexGap aria-label="Stack" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
          {project.stack.map((tag) => (
            <li key={tag}>
              <Chip label={tag} />
            </li>
          ))}
        </Stack>
      </Reveal>

      {/* ---- Narrative ---- */}
      <Box
        sx={(theme) => ({
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: 'clamp(32px, 5vw, 80px)',
          py: 'clamp(48px, 7vw, 96px)',
          [theme.breakpoints.down(720)]: { gridTemplateColumns: 'minmax(0, 1fr)' },
        })}
      >
        <Reveal as="section">
          <ChapterTitle no="A">Context</ChapterTitle>
          <Typography variant="h5">{project.context}</Typography>
        </Reveal>

        <Reveal as="section">
          <ChapterTitle no="B">My contribution</ChapterTitle>
          <Stack component="ol" sx={{ '& > li:last-of-type': { borderBottom: 1, borderColor: 'divider' } }}>
            {project.contribution.map((item, i) => (
              <Typography
                component="li"
                key={item}
                sx={{ display: 'grid', gridTemplateColumns: '2.25rem 1fr', gap: 1, py: 1.75, borderTop: 1, borderColor: 'divider', lineHeight: 1.5 }}
              >
                <Typography variant="mono" color="textDisabled" aria-hidden="true" sx={{ lineHeight: 2.2 }}>
                  {pad(i + 1)}
                </Typography>
                <span>{item}</span>
              </Typography>
            ))}
          </Stack>
        </Reveal>
      </Box>

      {figures.length > 0 && (
        <Reveal as="section" sx={{ mb: 'clamp(48px, 7vw, 96px)' }}>
          <h4 className="sr-only">Key figures</h4>
          <Box
            component="ul"
            sx={(theme) => ({
              display: 'grid',
              gridTemplateColumns: single ? 'minmax(0, 1fr)' : 'repeat(4, minmax(0, 1fr))',
              gap: 'clamp(10px, 1vw, 14px)',
              ...(!single && { [theme.breakpoints.down('md')]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } }),
            })}
          >
            {figures.map((figure) => (
              <li key={figure.label}>
                <Card
                  variant="outlined"
                  sx={(theme) => ({
                    height: '100%',
                    display: 'flex',
                    flexDirection: single ? 'row' : 'column',
                    alignItems: single ? 'baseline' : 'stretch',
                    gap: single ? 3 : 1.5,
                    p: 'clamp(18px, 2vw, 28px)',
                    borderRadius: '16px',
                    ...(single && { [theme.breakpoints.down(720)]: { flexDirection: 'column', gap: 1.5 } }),
                  })}
                >
                  <Box
                    component="span"
                    className="tabular"
                    sx={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)', fontWeight: 450, lineHeight: 0.9, letterSpacing: '-0.05em' }}
                  >
                    {figure.value}
                  </Box>
                  <Typography variant="body2" component="span" color="textSecondary" sx={{ lineHeight: 1.45 }}>
                    {figure.label}
                  </Typography>
                </Card>
              </li>
            ))}
          </Box>
        </Reveal>
      )}

      {/* ---- Supporting images ---- */}
      <Box
        sx={(theme) => ({
          display: 'grid',
          gridTemplateColumns: '1.25fr 1fr',
          gap: 'clamp(10px, 1vw, 14px)',
          alignItems: 'end',
          '& > :last-child': { mb: 'clamp(24px, 5vw, 72px)' },
          [theme.breakpoints.down(720)]: { gridTemplateColumns: 'minmax(0, 1fr)', '& > :last-child': { mb: 0 } },
        })}
      >
        {project.images.details.map((src, i) => (
          <Reveal key={src} delay={i * 0.08} amount={0.15}>
            <Screenshot
              src={src}
              alt={project.images.detailAlts?.[i] ?? `${project.images.alt}, detail ${i + 1}`}
              caption={project.images.caption}
              aspectRatio="2 / 1"
              placeholderLabel="Detail"
            />
          </Reveal>
        ))}
      </Box>

      {/* ---- Next ---- */}
      <Reveal as="footer" amount={0.4} sx={{ mt: 'clamp(56px, 8vw, 112px)' }}>
        <ButtonBase
          onClick={onNext}
          sx={(theme) => ({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: 1.75,
            width: '100%',
            pt: 'clamp(24px, 3vw, 40px)',
            borderTop: 1,
            borderColor: 'ink.lineStrong',
            textAlign: 'left',
            '& .Next-title': { color: theme.vars.palette.text.secondary, transition: `color 0.4s ${EASE_OUT_CSS}` },
            '& .Next-arrow': {
              color: theme.vars.palette.text.disabled,
              transition: `transform 0.5s ${EASE_OUT_CSS}, color 0.4s ${EASE_OUT_CSS}`,
            },
            '&:hover, &:focus-visible': {
              '& .Next-title': { color: theme.vars.palette.text.primary },
              '& .Next-arrow': { color: theme.vars.palette.text.primary, transform: 'translateX(6px)' },
            },
          })}
        >
          <Typography variant="overline">Next project</Typography>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 3 }}>
            <Typography variant="h2" component="span" className="Next-title">
              {next.title}
            </Typography>
            <ArrowForward className="Next-arrow" aria-hidden="true" sx={{ flex: 'none', fontSize: 28 }} />
          </Box>
          <Typography variant="body2" component="span" color="textDisabled">
            {next.client}
          </Typography>
        </ButtonBase>
      </Reveal>
    </Box>
  );
}
