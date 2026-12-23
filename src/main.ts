import { createApp } from 'vue';
import '@fontsource/anton/400.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/noto-sans-telugu/400.css';
import '@fontsource/noto-sans-telugu/600.css';
import '@fontsource/noto-sans-telugu/700.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './styles/main.css';
import App from './App.vue';
import { i18n } from './data/i18n';
import { applyTheme, currentTheme } from './composables/useTheme';

applyTheme(currentTheme.value, false);

window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', (e) => {
  try {
    if (localStorage.getItem('theme')) return;
  } catch {
    // ignore
  }
  applyTheme(e.matches ? 'dark' : 'light', false);
});

createApp(App).use(i18n).mount('#app');
