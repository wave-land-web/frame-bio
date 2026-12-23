// @ts-check
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { SITE_URL } from './src/consts'

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Keeps the spaces between inline elements, as in "Learn more »"
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) => page !== 'https://frame.bio/404/' && page !== 'https://frame.bio/success/',
    }),
  ],
  image: {
    layout: 'constrained',
  },
  prefetch: {
    prefetchAll: true,
  },
  devToolbar: {
    enabled: false,
  },
})
