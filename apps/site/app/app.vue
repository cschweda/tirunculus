<script setup lang="ts">
const title = 'Tirunculus: Latin for the raw recruit'
const description =
  'A grammar-first Latin course built on classical authors. Fifty chapters, every table in one fixed layout, every ending highlighted.'
const url = 'https://tirunculus.com'

useHead({ link: [{ rel: 'canonical', href: url }] })

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogSiteName: 'Tirunculus',
  ogTitle: title,
  ogDescription: description,
  ogUrl: url,
  ogImage: `${url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  ogImageAlt:
    'Tirunculus: a Latin course in fifty chapters. The wordmark, the dictionary entry for tīrunculus, and its declension with the endings in amber.',
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${url}/og-image.png`,
})
</script>

<template>
  <UApp>
    <NuxtPage />
  </UApp>
</template>
