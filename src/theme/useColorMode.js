import { useColorScheme } from '@mui/material/styles';

/** localStorage key for the chosen mode. The pre-paint script in index.html reads the same key. */
export const MODE_STORAGE_KEY = 'color-mode';

/** Resolved colour mode ('dark' | 'light'), following prefers-color-scheme. */
export function useColorMode() {
  const { mode, systemMode } = useColorScheme();
  const resolved = (mode === 'system' ? systemMode : mode) ?? 'dark';
  return { mode: resolved };
}
