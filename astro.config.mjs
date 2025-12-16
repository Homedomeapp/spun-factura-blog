import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://factura.spun.es',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/draft/')
    })
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light'
    }
  }
});
