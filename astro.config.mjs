import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// ⚠️ Remplacez par l'URL définitive de votre site une fois le nom de domaine choisi
// (ex: https://www.lemoisdupneu.fr). Nécessaire pour le sitemap.xml et les balises canoniques.
const SITE_URL = 'https://le-mois-du-pneu.netlify.app';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
