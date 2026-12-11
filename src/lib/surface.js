import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useColorMode } from '../theme/useColorMode';

/**
 * Radius and edge treatment for the morphing glass surfaces. Both are
 * passed through Framer's style prop (not CSS) so layout animations can
 * scale-correct the hairline and radius while a card morphs into a panel.
 * A CSS border would visibly stretch mid-transition, and Framer cannot
 * correct CSS variables, so these are raw values from the theme.
 */
export function useSurface() {
  const theme = useTheme();
  const { mode } = useColorMode();
  const compact = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true });
  const { glass } = theme.colorSchemes[mode].palette;
  const { shape } = theme;

  return {
    radius: compact ? { card: shape.cardCompact, panel: shape.panelCompact } : { card: shape.card, panel: shape.panel },
    edge: { card: glass.edge, panel: glass.panelEdge },
  };
}
