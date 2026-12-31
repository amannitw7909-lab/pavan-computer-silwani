import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Pages के लिए नीचे site और base को अपने GitHub username और repo नाम के हिसाब से बदलें।
export default defineConfig({
  site: 'https://amannitw7909-lab.github.io',
  base: '/pavan-computer-silwani',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
    }),
  ],
  image: {
    responsiveStyles: true,
    layout: 'constrained',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
