import { VitePWA } from 'vite-plugin-pwa'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Modules officiels
  modules: [
    '@nuxt/ui',          // Nuxt UI
    '@nuxt/eslint',      // ESLint
    '@nuxt/test-utils',  // Test utils
    '@vite-pwa/nuxt'     // PWA
  ],
  css: [
    '#layers/shared/assets/css/main.css'
  ],
    // Layers DDD
  extends: [
    './layers/shared',
    './layers/domain-client',
    './layers/domain-article'
  ],
  ui: {
    experimental: {
      componentDetection: true
    }
  },
  // Config PWA
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Nuxt DDD PWA',
      short_name: 'NuxtDDD',
      description: 'Projet Nuxt 4 avec DDD, UI et PWA',
      lang: 'fr',
      start_url: '/',          // obligatoire pour l'installation
      display: 'standalone',   // pour ressembler à une app native
      background_color: '#ffffff',
      theme_color: '#4f46e5',
      icons: [
        {
          src: '/icons/icon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/icon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    },
    workbox: {
      runtimeCaching: [
        {
          urlPattern: '/*',
          handler: 'NetworkFirst',
          method: 'GET'
        }
      ]
    }
  }

})
