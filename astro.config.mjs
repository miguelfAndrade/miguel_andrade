
import { defineConfig } from 'astro/config';
import mermaid from 'astro-mermaid';

export default defineConfig({
  // GitHub Pages account URL
  site: 'https://miguelfandrade.github.io',

  // Repository name
  base: '/miguel_andrade',

  // Generate URLs ending with /
  trailingSlash: 'always',

  // Now I can use diagrams
  integrations: [
    mermaid({
      theme: 'default',
      autoTheme: true,
    }),
  ],

  // Syntax highlighting
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
