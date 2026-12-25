import { writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { defineLink } from 'unhead'
import { pwa } from './app/config/pwa'
import { appDescription, appName, libraryUrl, projectUrl, reportPdf, reportUrl } from './shared/project'

const site = new URL(projectUrl)
const baseURL = process.env.NUXT_APP_BASE_URL || site.pathname

export default defineNuxtConfig({
  modules: [
    '@vueuse/nuxt',
    '@unocss/nuxt',
    '@nuxtjs/seo',
    'nuxt-llms',
    'nuxt-agent-discovery',
    '@vite-pwa/nuxt',
    '@nuxt/eslint',
    'nuxt-explicit-imports',
  ],

  devtools: { enabled: true },

  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s',
      link: [
        { rel: 'icon', type: 'image/webp', href: `${baseURL}assets/logo.webp` },
        defineLink({ rel: 'describedby', type: 'text/plain', href: `${baseURL}llms.txt` }),
        { rel: 'sitemap', type: 'application/xml', href: `${baseURL}sitemap.xml` },
        { rel: 'sitemap', type: 'text/markdown', href: `${baseURL}sitemap.md` },
        defineLink({ rel: 'api-catalog', type: 'application/linkset+json', href: `${baseURL}.well-known/api-catalog` }),
        { rel: 'preload', href: `${baseURL}assets/fonts/inter.woff2`, as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
      ],
      meta: [{ name: 'author', content: 'TheOpenReality' }],
    },
  },

  site: {
    url: site.origin,
    name: appName,
    description: appDescription,
    defaultLocale: 'en',
    trailingSlash: true,
  },

  experimental: {
    payloadExtraction: 'client',
    typedPages: true,
  },

  compatibilityDate: '2024-08-14',

  nitro: {
    prerender: {
      crawlLinks: false,
      routes: [
        '/', '/report/', '/report/TheOmniUSD.bib', '/sitemap.xml',
        '/.well-known/api-catalog', '/sitemap.md',
        '/raw/index.md', '/raw/report.md',
      ],
    },
    hooks: {
      // GitHub Pages serves files directly and cannot negotiate on the Accept header.
      async 'prerender:generate'(route, nitro) {
        if (route.route === '/sitemap.md' && route.contents) {
          route.contents = route.contents.replace(/^> .*$/m, '> Follow the Markdown links below to read each page without JavaScript.')
        }
        if (!['/raw/index.md', '/raw/report.md'].includes(route.route) || !route.contents)
          return

        const canonical = route.route === '/raw/index.md' ? projectUrl : reportUrl
        route.contents = route.contents.replace(/^canonical_url: .*$/m, `canonical_url: "${canonical}"`)
        await writeFile(join(nitro.options.output.publicDir, basename(route.route)), route.contents)
      },
    },
  },

  agentDiscovery: {
    source: '~~/server/agent-source.ts',
    routes: ['/', '/report'],
    robots: { aiPolicy: false },
    skills: false,
    discovery: {
      links: [
        { rel: 'service-doc', anchor: '/', href: '/raw/index.md', type: 'text/markdown' },
        { rel: 'service-doc', anchor: '/', href: '/raw/report.md', type: 'text/markdown' },
      ],
    },
  },

  eslint: {
    config: {
      stylistic: { quotes: 'single', semi: false },
      nuxt: { sortConfigKeys: true },
    },
  },

  explicitImports: {
    mode: 'strict',
  },
  linkChecker: {
    skipInspections: ['no-uppercase-chars'],
    // The checker looks up local files with the project prefix. Verify the actual output in test:pages.
    excludeLinks: [`${baseURL}report/`, `${baseURL}report/**`],
  },
  llms: {
    domain: projectUrl,
    title: appName,
    description: appDescription,
    full: { title: 'Full site in Markdown', description: 'Dataset, demonstrations, abstract and BibTeX.' },
    sections: [
      {
        title: 'Resources',
        links: [
          { title: 'Asset library', href: libraryUrl },
          { title: 'Technical report (PDF)', href: reportPdf },
          { title: 'BibTeX', href: `${reportUrl}TheOmniUSD.bib` },
        ],
      },
    ],
  },
  ogImage: { enabled: false },

  pwa,
  // A project site cannot publish at the domain root.
  robots: { robotsTxt: false },
  schemaOrg: { defaults: false, reactive: true },

  seo: { canonicalLowercase: false },
  sitemap: { xsl: false, credits: false, discoverImages: false },
})
