import { ref } from 'vue';

const COLORS = {
  light: '#f4f2ee',
  dark: '#0c0c0c',
} as const;

export type ThemeMode = 'light' | 'dark';

export const currentTheme = ref<ThemeMode>(
  (document.documentElement.dataset.theme as ThemeMode) || 'dark'
);

export function applyTheme(theme: ThemeMode, persist = true) {
  currentTheme.value = theme;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.backgroundColor = COLORS[theme];
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', COLORS[theme]);
  const cs = document.querySelector('meta[name="color-scheme"]');
  if (cs) cs.setAttribute('content', theme);

  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }
}

export function toggleTheme() {
  applyTheme(currentTheme.value === 'dark' ? 'light' : 'dark', true);
}
