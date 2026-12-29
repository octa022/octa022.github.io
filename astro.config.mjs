import { defineConfig } from 'astro/config';

// Configuración principal de Astro
export default defineConfig({
  site: 'https://octa022.github.io',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
