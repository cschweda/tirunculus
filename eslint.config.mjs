import { createConfigForNuxt } from '@nuxt/eslint-config'

export default createConfigForNuxt({
  features: { tooling: true },
  dirs: { src: ['apps/site/app'] },
})
  .prepend({
    ignores: ['ui/**', 'brand/**', 'docs/**', '**/.nuxt/**', '**/.output/**', '**/dist/**'],
  })
  .append({
    // Prettier owns formatting, and it writes void elements as <br />.
    rules: { 'vue/html-self-closing': ['warn', { html: { void: 'always' } }] },
  })
