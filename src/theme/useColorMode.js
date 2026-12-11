import { useColorScheme } from '@mui/material/styles';

/** localStorage key for the chosen mode. The pre-paint script in index.html reads the same key. */
export const MODE_STORAGE_KEY = 'color-mode';

/**
 * Resolved colour mode ('dark' | 'light') and a toggle. The first visit
 * follows prefers-color-scheme; a toggle is remembered in localStorage
 * (MUI's storage manager wraps every read and write in try/catch).
 */
export function useColorMode() {
  const { mode, systemMode, setMode } = useColorScheme();
  const resolved = (mode === 'system' ? systemMode : mode) ?? 'dark';
  return {
    mode: resolved,
    toggle: () => setMode(resolved === 'dark' ? 'light' : 'dark'),
  };
}
