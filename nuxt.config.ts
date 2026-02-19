// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-studio', '@nuxt/ui', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  studio: {
    repository: {
      provider: 'github',
      owner: 'STIFLEUR390',
      repo: 'nuxt-studio-test',
      branch: 'main'
    },
    i18n: {
       defaultLocale: 'fr' // 'en', 'fr' or 'de'
     },
    route: '/admin', // default: '/_studio'
  },
  ssr: false
})
