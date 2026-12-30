import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import profile from './src/content/profile.json'
import work from './src/content/experience.json'

const current = work.experiences.find(entry => entry.current)
const title = profile.name + ' — ' + (profile.headline || current?.role || 'Portfolio')
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        return html
          .replaceAll('%PROFILE_PHOTO%', () => escapeHtml(profile.photo))
          .replaceAll('%PORTFOLIO_TITLE%', () => escapeHtml(title))
          .replaceAll('%PORTFOLIO_DESCRIPTION%', () => escapeHtml(profile.intro))
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), './src'),
    },
  },
});
