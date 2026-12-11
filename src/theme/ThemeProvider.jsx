import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { useEffect } from 'react';
import { dark, light } from './palette';
import { theme } from './theme';
import { MODE_STORAGE_KEY, useColorMode } from './useColorMode';

const backgrounds = { dark: dark.background.default, light: light.background.default };

/** Keeps the browser UI colour (address bar, overscroll) in step with the page. */
function ThemeColorMeta() {
  const { mode } = useColorMode();
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', backgrounds[mode]);
  }, [mode]);
  return null;
}

/** Theme, baseline styles and colour mode for the whole app. Use useColorMode() to read or toggle the mode. */
export function AppThemeProvider({ children }) {
  return (
    <ThemeProvider theme={theme} defaultMode="system" modeStorageKey={MODE_STORAGE_KEY} disableTransitionOnChange noSsr>
      <CssBaseline enableColorScheme />
      <ThemeColorMeta />
      {children}
    </ThemeProvider>
  );
}
