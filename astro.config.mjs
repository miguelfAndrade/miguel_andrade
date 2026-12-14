
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages account URL
  site: 'https://miguelfandrade.github.io',

  // Repository name
  base: '/miguel_andrade',

  // Generate URLs ending with /
  trailingSlash: 'always',

  // Syntax highlighting
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
