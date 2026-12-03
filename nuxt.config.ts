export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false,

  // SPA mode
  ssr: false,

  modules: ['@nuxt/ui'],

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'dark'
      },
      title: 'Thought Reactor — Software & Platform Studio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Thought Reactor is an independent software and platform studio building Kleron, Oscine, and tools designed for human engagement and craft.'
        },
        { name: 'theme-color', content: '#1c1917' },
        { property: 'og:title', content: 'Thought Reactor — Software & Platform Studio' },
        {
          property: 'og:description',
          content:
            'Independent software and platform studio behind Kleron and Oscine. Built for depth, craft, and human agency.'
        },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  }
})
