import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { headTags, llmsTxt, robotsTxt, sitemapXml, staticBody } from './src/seo.ts'

/**
 * Crawlers and AI assistants mostly do not run JavaScript. This writes the
 * page facts from src/content.ts into index.html itself and emits llms.txt,
 * sitemap.xml and robots.txt. See src/seo.ts.
 */
function seo(): Plugin {
  return {
    name: 'vizitka-seo',
    transformIndexHtml: (html) =>
      html
        .replace('<!--seo:head-->', headTags())
        .replace('<div id="root"></div>', `<div id="root">${staticBody()}</div>`),
    generateBundle() {
      const files = {
        'llms.txt': llmsTxt(),
        'sitemap.xml': sitemapXml(new Date().toISOString().slice(0, 10)),
        'robots.txt': robotsTxt(),
      }
      for (const [fileName, source] of Object.entries(files)) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

export default defineConfig({
  // relative base: works on both user.github.io and user.github.io/repo
  base: './',
  plugins: [react(), seo()],
  resolve: { alias: { '@': '/src' } },
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
