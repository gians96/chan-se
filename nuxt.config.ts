export default defineNuxtConfig({
  compatibilityDate: '2026-07-07',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'CHAN-SE 2.0 | Chankillo y Sechin',
      htmlAttrs: { lang: 'es' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Landing educativa CHAN-SE 2.0 para valorar Chankillo y Sechin mediante juegos ludicos para estudiantes de primaria.',
        },
        { name: 'theme-color', content: '#f6b73c' },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/brand/logo-colegio.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap',
        },
      ],
    },
  },
})
