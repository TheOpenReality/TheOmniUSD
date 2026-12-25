import type { ModuleOptions } from '@vite-pwa/nuxt'
import { appDescription, appName } from '../../shared/project'

export const pwa: ModuleOptions = {
  registerType: 'autoUpdate',
  manifest: {
    name: appName,
    short_name: appName,
    description: appDescription,
    theme_color: '#ffffff',
    icons: [
      {
        src: 'assets/logo.webp',
        sizes: '204x204',
        type: 'image/webp',
      },
    ],
  },
  workbox: {
    // Cache the page and posters. Large videos and the report stay on demand.
    globPatterns: ['index.html', 'report/index.html', 'report/*.bib', '_nuxt/**/*.{js,css}', '**/*.{woff2,webp}'],
    // Use the directory URL directly so Workbox can serve it offline without a redirect.
    modifyURLPrefix: { 'report/index.html': 'report/' },
    inlineWorkboxRuntime: true,
    navigateFallback: null,
    cleanupOutdatedCaches: true,
  },
  devOptions: {
    enabled: process.env.VITE_PLUGIN_PWA === 'true',
  },
}
