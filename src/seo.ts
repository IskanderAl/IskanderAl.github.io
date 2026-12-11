/**
 * Everything search engines and AI crawlers read, built from content.ts at
 * build time (see the plugin in vite.config.ts). Most of them do not run
 * JavaScript, so the facts have to be in the HTML itself:
 *  - headTags():   title, description, canonical, Open Graph, schema.org JSON-LD
 *  - staticBody(): plain HTML placed inside #root; React replaces it on load
 *  - llmsTxt(), sitemapXml(), robotsTxt(): files emitted next to index.html
 */
import { capabilities, contacts, profile, record } from './content.ts'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const links = contacts.filter((c) => c.href)
const sameAs = links.map((c) => c.href as string)

export const pageTitle = `${profile.name} (${profile.handleDisplay}) — ${profile.headline}`
export const pageDescription = profile.summary

function jsonLd() {
  const person = {
    '@type': 'Person',
    '@id': `${profile.siteUrl}#person`,
    name: profile.name,
    alternateName: [profile.nameRu, profile.handleDisplay],
    jobTitle: profile.role,
    description: profile.summary,
    url: profile.siteUrl,
    sameAs,
    knowsAbout: [...capabilities.map((c) => c.domain), ...profile.topics],
  }
  const page = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': profile.siteUrl,
    url: profile.siteUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: 'en',
    mainEntity: person,
  }
  // "<" must not appear raw inside a <script> block
  return JSON.stringify(page).replace(/</g, '\\u003c')
}

export function headTags() {
  return [
    `<title>${esc(pageTitle)}</title>`,
    `<meta name="description" content="${esc(pageDescription)}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<meta name="robots" content="index, follow, max-snippet:-1" />`,
    `<link rel="canonical" href="${profile.siteUrl}" />`,
    `<link rel="alternate" type="text/markdown" href="${profile.siteUrl}llms.txt" title="Plain-text summary for language models" />`,
    ...sameAs.map((href) => `<link rel="me" href="${esc(href)}" />`),
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${esc(profile.name)}" />`,
    `<meta property="og:title" content="${esc(pageTitle)}" />`,
    `<meta property="og:description" content="${esc(pageDescription)}" />`,
    `<meta property="og:url" content="${profile.siteUrl}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="profile:username" content="${esc(profile.handleDisplay)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(pageTitle)}" />`,
    `<meta name="twitter:description" content="${esc(pageDescription)}" />`,
    `<script type="application/ld+json">${jsonLd()}</script>`,
  ].join('\n    ')
}

export function staticBody() {
  return `
      <article class="site-static">
        <h1>${esc(profile.name)}</h1>
        <p><span lang="ru">${esc(profile.nameRu)}</span> · ${esc(profile.handleDisplay)} · ${esc(profile.role)}</p>
        <p>${esc(profile.summary)}</p>
        <p>${esc(profile.lede)}</p>
        <h2>Capabilities</h2>
        <ul>
${capabilities.map((c) => `          <li><strong>${esc(c.domain)}</strong>: ${esc(c.tooling)}</li>`).join('\n')}
        </ul>
        <h2>Service record</h2>
${record.map((r) => `        <h3>${esc(r.title)}</h3>\n        <p>${esc(r.body)}</p>`).join('\n')}
        <h2>Contact</h2>
        <ul>
${links.map((c) => `          <li>${esc(c.key)}: <a href="${esc(c.href as string)}" rel="me noopener">${esc(c.text)}</a></li>`).join('\n')}
        </ul>
      </article>
    `
}

/** https://llmstxt.org — a short markdown brief for language models. */
export function llmsTxt() {
  return `# ${profile.name}

> ${profile.summary}

- Name: ${profile.name} (Russian: ${profile.nameRu})
- Handle: ${profile.handleDisplay}
- Role: ${profile.role}
- Website: ${profile.siteUrl}

${profile.lede}

## Capabilities

${capabilities.map((c) => `- ${c.domain}: ${c.tooling}`).join('\n')}

## Service record

${record.map((r) => `- ${r.title}. ${r.body}`).join('\n')}

## Links

- [Website](${profile.siteUrl}): this card site
${links.map((c) => `- [${c.key}](${c.href}): ${c.text}`).join('\n')}
`
}

export function sitemapXml(lastmod: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${profile.siteUrl}</loc><lastmod>${lastmod}</lastmod></url>
</urlset>
`
}

/** Only honoured when the site sits at the root of its host (custom domain or user.github.io). */
export function robotsTxt() {
  const aiCrawlers = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
    'PerplexityBot', 'Perplexity-User',
    'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Amazonbot', 'YandexAdditional',
  ]
  return `# Search engines and AI assistants are welcome to read and cite this site.
User-agent: *
Allow: /

${aiCrawlers.map((ua) => `User-agent: ${ua}\nAllow: /`).join('\n\n')}

Sitemap: ${profile.siteUrl}sitemap.xml
`
}
