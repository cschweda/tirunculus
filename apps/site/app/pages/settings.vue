<script setup lang="ts">
import { VOICE_SAMPLE } from '@tirunculus/content'

useSeoMeta({ title: 'Settings · Tirunculus' })
</script>

<template>
  <div class="page">
    <SiteHeader />

    <main>
      <section class="hero">
        <p class="label">Settings</p>
        <h1>Settings</h1>
        <p class="lede">Your choices are saved in this browser. Nothing is sent anywhere.</p>
      </section>

      <section class="block" aria-labelledby="voice-heading">
        <div class="section-head">
          <span class="label">01</span>
          <h2 id="voice-heading">Voice</h2>
        </div>

        <p class="about">
          Every Latin word on the site can be played. Click a word, or right-click it for the menu.
          The recordings follow the restored classical pronunciation: hard <i>c</i> and <i>g</i>,
          <i>v</i> as English <i>w</i>, long vowels held long, and the stress where the rule puts
          it. The voices are British, so <i>r</i> is not trilled.
        </p>

        <div class="voices"><VoicePicker /></div>

        <p class="sample-line">The sample is <LatinText :text="VOICE_SAMPLE" /></p>
        <p class="more">
          To hear more of each voice, with eighteen words and eighteen sentences, go to
          <NuxtLink to="/voices" class="text-link">Voices</NuxtLink>.
        </p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.page {
  box-sizing: border-box;
  max-width: 1280px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 0 32px 96px;
}

.label {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

.hero {
  padding: 72px 0 40px;
}

h1 {
  margin: 20px 0 0;
  font-family: var(--font-display);
  font-size: clamp(48px, 9vw, 88px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
}

.lede {
  max-width: 620px;
  margin: 24px 0 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--muted);
}

.section-head {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding-top: 20px;
  border-top: 1px solid var(--text);
}

h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.about {
  max-width: 720px;
  margin: 32px 0 0;
  font-size: 16px;
  line-height: 1.65;
}

.voices {
  margin: 36px 0 0;
}

.more {
  margin: 16px 0 0;
  font-size: 16px;
  color: var(--muted);
}

.text-link {
  color: var(--text);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.sample-line {
  margin: 28px 0 0;
  font-size: 18px;
  color: var(--muted);
}

.sample-line :deep([lang='la']) {
  color: var(--text);
  font-weight: 500;
}

@media (max-width: 640px) {
  .page {
    padding: 0 20px 64px;
  }
}
</style>
