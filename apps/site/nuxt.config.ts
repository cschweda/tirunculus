// The site is fully static: `nuxt generate` prerenders every page.
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',

  modules: ['@nuxt/ui'],

  css: ['~/assets/css/main.css'],

  // Dark only for now (docs/DESIGN.md section 13, decision 6). The `dark`
  // class is set on <html> below, so no colour-mode script is needed.
  ui: { colorMode: false },

  // Fonts are downloaded at build time and served from the site itself.
  fonts: {
    families: [
      { name: 'Inter', weights: [400, 500, 600, 700], styles: ['normal', 'italic'] },
      { name: 'Inter Tight', weights: [600, 700], styles: ['normal'] },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'dark' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [{ name: 'theme-color', content: '#0B0B0C' }],
    },
  },

  // Always write the generated site to .output/public. Without this, Nitro
  // detects Netlify and switches to its netlify-static preset, which writes to
  // dist instead, so the publish directory in netlify.toml would not exist.
  nitro: { preset: 'static' },

  // Where the recordings are served from. In the repository they sit in
  // public/audio. Set NUXT_PUBLIC_AUDIO_BASE at build time to serve them from
  // somewhere else, such as https://audio.tirunculus.com.
  runtimeConfig: { public: { audioBase: '/audio' } },

  // The workspace packages ship TypeScript source.
  build: { transpile: ['@tirunculus/morph', '@tirunculus/audio', '@tirunculus/content'] },

  typescript: { strict: true },
})
