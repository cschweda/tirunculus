<script setup lang="ts">
import { VOICES } from '@tirunculus/audio'
import { VOICE_TRIAL_SENTENCES, VOICE_TRIAL_WORDS } from '@tirunculus/content'

useSeoMeta({
  title: 'Voices · Tirunculus',
  description:
    'Hear classical Latin in thirteen voices, and choose the one Tirunculus uses to read to you.',
})

const { voiceId } = useLatinAudio()
const current = computed(() => VOICES.find((v) => v.id === voiceId.value)?.name ?? '')
</script>

<template>
  <div class="page">
    <SiteHeader />

    <main>
      <section class="hero">
        <p class="label">Voices</p>
        <h1>Choose who reads to you.</h1>
        <p class="lede">
          Pick a voice, then click any word or sentence below to hear it in that voice. The voice
          you pick here is the one the whole site uses, and it is saved in this browser.
        </p>
      </section>

      <section aria-labelledby="pick-heading">
        <div class="section-head">
          <span class="label">01</span>
          <h2 id="pick-heading">Pick a voice</h2>
        </div>
        <div class="picker"><VoicePicker /></div>
      </section>

      <section class="listen" aria-labelledby="listen-heading">
        <div class="section-head">
          <span class="label">02</span>
          <h2 id="listen-heading">Listen</h2>
        </div>
        <p class="now" role="status">
          Now reading: <strong>{{ current }}</strong>
        </p>

        <h3 class="label">Words</h3>
        <ul class="words">
          <li v-for="word in VOICE_TRIAL_WORDS" :key="word"><LatinWord :word="word" /></li>
        </ul>

        <h3 class="label">Sentences</h3>
        <ul class="sentences">
          <li v-for="sentence in VOICE_TRIAL_SENTENCES" :key="sentence">
            <LatinText :text="sentence" />
          </li>
        </ul>
      </section>

      <section class="notes">
        <h2>What to listen for</h2>
        <ul>
          <li>
            Stress in the right place:
            <span lang="la">tī-RUN-cu-lus, mī-LI-ti-bus, CĪ-vi-tās.</span>
          </li>
          <li>Long vowels held long: <span lang="la">rēgēs, vēnī, verbōrum.</span></li>
          <li>
            Hard <i>c</i> and <i>g</i>: <span lang="la">cīvitās, Caesar, magister, vīcī.</span>
          </li>
          <li><i>v</i> as English <i>w</i>: <span lang="la">virtūs, silva, vēnī.</span></li>
        </ul>
        <p>
          Every voice is given the same classical sounds; only the accent it speaks them in differs.
          The recordings are made by an open-source speech model, so none is a human reader. In a
          sentence each word is said in full; vowels are not run together between words.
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
  font-size: clamp(40px, 7vw, 72px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.lede {
  max-width: 680px;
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

.picker {
  margin-top: 32px;
}

.listen {
  padding-top: 72px;
}

.now {
  margin: 28px 0 0;
  font-size: 16px;
  color: var(--muted);
}

.now strong {
  color: var(--accent);
  font-weight: 600;
}

.listen h3 {
  margin: 36px 0 0;
}

.words {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.words li {
  padding: 12px 18px;
  background: var(--surface);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.sentences {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.sentences li {
  padding: 14px 0;
  border-top: 1px solid var(--rule);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.sentences li:last-child {
  border-bottom: 1px solid var(--rule);
}

.notes {
  max-width: 720px;
  padding-top: 72px;
  font-size: 16px;
  line-height: 1.65;
}

.notes h2 {
  margin-bottom: 12px;
}

.notes ul {
  margin: 0 0 16px;
  padding-left: 20px;
  list-style: disc;
}

.notes p {
  margin: 0;
  color: var(--muted);
}

@media (max-width: 640px) {
  .page {
    padding: 0 20px 64px;
  }
}
</style>
