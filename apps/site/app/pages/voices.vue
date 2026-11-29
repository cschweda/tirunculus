<script setup lang="ts">
// A listening test, not part of the course. It compares two free ways to voice Latin:
// clips made ahead of time by an open-source speech model from the engine's exact
// sounds, and the browser's own device voices reading spelling.
import { stress, stripMacrons, syllabify } from '@tirunculus/morph'

useSeoMeta({ title: 'Voice samples · Tirunculus', robots: 'noindex, nofollow' })

const groups = [
  {
    title: 'Words',
    items: [
      'tīrunculus',
      'mīlitibus',
      'rēgēs',
      'virtūs',
      'cīvitās',
      'Caesar',
      'puella',
      'agricola',
      'aqua',
      'magister',
      'iam',
      'maior',
      'exercitus',
      'pulcher',
      'verbōrum',
      'hostium',
      'silva',
      'poēta',
    ],
  },
  {
    title: 'Sentences',
    items: [
      'Vēnī, vīdī, vīcī.',
      'Hominēs, dum docent, discunt.',
      'Omnia vincit Amor.',
      'Gallia est omnis dīvīsa in partēs trēs.',
      'Arma virumque canō, Trōiae quī prīmus ab ōrīs.',
      'Quō usque tandem abūtēre, Catilīna, patientiā nostrā?',
      'Ālea iacta est.',
      'Carpe diem.',
      'Dum spīrō, spērō.',
      'Errāre hūmānum est.',
      'Sī vīs pācem, parā bellum.',
      'Amīcus certus in rē incertā cernitur.',
      'Dulce et decōrum est prō patriā morī.',
      'Nōn scholae sed vītae discimus.',
      'Audentēs fortūna iuvat.',
      'Mēns sāna in corpore sānō.',
      'Ars longa, vīta brevis.',
      'Vīvere est cōgitāre.',
    ],
  },
]

const modelVoices = [
  { id: 'emma', name: 'Emma' },
  { id: 'emma-slow', name: 'Emma, slower' },
  { id: 'isabella', name: 'Isabella' },
  { id: 'lily', name: 'Lily' },
]

const slug = (text: string) =>
  stripMacrons(text)
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '')

const status = ref('')
let player: HTMLAudioElement | undefined

function stopAll() {
  player?.pause()
  if (import.meta.client && 'speechSynthesis' in window) window.speechSynthesis.cancel()
}

function playClip(text: string, voice: { id: string; name: string }) {
  stopAll()
  player = new Audio(`/voice-spike/${voice.id}/${slug(text)}.mp3`)
  status.value = `Playing ${text}, ${voice.name}.`
  player.play().catch(() => (status.value = `Could not play ${text}, ${voice.name}.`))
}

// ---- The browser's own voices

const deviceVoices = shallowRef<SpeechSynthesisVoice[]>([])
const britishId = ref('')
const italianId = ref('')
const british = computed(() => deviceVoices.value.filter((v) => /^en[-_]GB/i.test(v.lang)))
const italian = computed(() => deviceVoices.value.filter((v) => /^it/i.test(v.lang)))
const preferredBritish = [
  'Serena',
  'Kate',
  'Martha',
  'Stephanie',
  'Hazel',
  'Libby',
  'Sonia',
  'Female',
  'Shelley',
  'Flo',
  'Sandy',
]

function loadVoices() {
  deviceVoices.value = window.speechSynthesis.getVoices()
  if (!british.value.some((v) => v.voiceURI === britishId.value)) {
    const pick =
      preferredBritish
        .map((name) => british.value.find((v) => v.name.includes(name)))
        .find((v) => v !== undefined) ?? british.value[0]
    britishId.value = pick?.voiceURI ?? ''
  }
  if (!italian.value.some((v) => v.voiceURI === italianId.value))
    italianId.value =
      (italian.value.find((v) => v.name.includes('Alice')) ?? italian.value[0])?.voiceURI ?? ''
}

onMounted(() => {
  if (!('speechSynthesis' in window)) return
  loadVoices()
  window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
})
onBeforeUnmount(() => {
  stopAll()
  if ('speechSynthesis' in window)
    window.speechSynthesis.removeEventListener('voiceschanged', loadVoices)
})

/** Latin spelling rewritten so an Italian voice says something close to the classical sounds. */
function forItalianVoice(text: string): string {
  return text.replace(/\p{L}+/gu, (word) => {
    const syllables = syllabify(word)
    const stressed = stress(word)
    const grave: Record<string, string> = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' }
    return syllables
      .map((syllable, k) => {
        let s = stripMacrons(syllable).toLowerCase()
        if (k === stressed && syllables.length > 1) s = s.replace(/[aeiou]/, (v) => grave[v] ?? v)
        return s
      })
      .join('')
      .replace(/c(?=[eèiì])/g, 'ch')
      .replace(/g(?=[eèiì])/g, 'gh')
      .replace(/gn/g, 'ghn')
      .replace(/v/g, 'u')
      .replace(/ae/g, 'ai')
      .replace(/àe/g, 'ài')
      .replace(/oe/g, 'oi')
      .replace(/òe/g, 'òi')
      .replace(/ph/g, 'f')
      .replace(/th/g, 't')
      .replace(/y/g, 'i')
  })
}

function speak(text: string, voiceId: string, spoken: string, label: string) {
  stopAll()
  const voice = deviceVoices.value.find((v) => v.voiceURI === voiceId)
  if (!voice) {
    status.value = `This device has no ${label} voice.`
    return
  }
  const utterance = new SpeechSynthesisUtterance(spoken)
  utterance.voice = voice
  utterance.lang = voice.lang
  utterance.rate = 0.85
  status.value = `Playing ${text}, ${voice.name}.`
  window.speechSynthesis.speak(utterance)
}
</script>

<template>
  <div class="page">
    <header class="masthead">
      <NuxtLink to="/" class="wordmark" aria-label="Tirunculus, home"
        >tiruncul<span class="accent">us</span></NuxtLink
      >
      <span class="label">Listening test</span>
    </header>

    <main>
      <section class="hero">
        <p class="label">Voice samples</p>
        <h1>Which voice says it right?</h1>
        <p class="lede">
          Press any button to hear that word or sentence in that voice. The first four columns are
          recordings made ahead of time by a free, open-source speech model that was given the exact
          classical sounds. The last two are the voices built into this device, reading spelling.
        </p>
      </section>

      <section class="pickers" aria-label="Device voices">
        <label>
          <span class="label">Device voice, British</span>
          <select v-model="britishId">
            <option v-if="british.length === 0" value="">None on this device</option>
            <option v-for="v in british" :key="v.voiceURI" :value="v.voiceURI">{{ v.name }}</option>
          </select>
        </label>
        <label>
          <span class="label">Device voice, Italian</span>
          <select v-model="italianId">
            <option v-if="italian.length === 0" value="">None on this device</option>
            <option v-for="v in italian" :key="v.voiceURI" :value="v.voiceURI">{{ v.name }}</option>
          </select>
        </label>
        <p class="status" role="status" aria-live="polite">{{ status }}</p>
      </section>

      <div class="table-card" role="region" aria-labelledby="voices-caption" tabindex="0">
        <table>
          <caption id="voices-caption">
            Eighteen words and eighteen sentences · Six voices
          </caption>
          <thead>
            <tr>
              <th scope="col">Latin</th>
              <th v-for="voice in modelVoices" :key="voice.id" scope="col">
                {{ voice.name }}
                <span class="sub">open model, British</span>
              </th>
              <th scope="col">Device <span class="sub">British, plain spelling</span></th>
              <th scope="col">Device <span class="sub">Italian, respelled</span></th>
            </tr>
          </thead>
          <tbody v-for="group in groups" :key="group.title">
            <tr>
              <th scope="rowgroup" :colspan="modelVoices.length + 3" class="group-head">
                {{ group.title }}
              </th>
            </tr>
            <tr v-for="item in group.items" :key="item">
              <th scope="row" lang="la" class="latin">{{ item }}</th>
              <td v-for="voice in modelVoices" :key="voice.id">
                <button
                  type="button"
                  :aria-label="`Play ${item}, ${voice.name}`"
                  @click="playClip(item, voice)"
                >
                  Play
                </button>
              </td>
              <td>
                <button
                  type="button"
                  :aria-label="`Play ${item}, device British voice`"
                  @click="speak(item, britishId, stripMacrons(item), 'British')"
                >
                  Play
                </button>
              </td>
              <td>
                <button
                  type="button"
                  :aria-label="`Play ${item}, device Italian voice`"
                  @click="speak(item, italianId, forItalianVoice(item), 'Italian')"
                >
                  Play
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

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
          <li>No slide into an English "uh" on unstressed vowels.</li>
        </ul>
        <p>
          The open-model recordings are a second pass: a breath before the word and any sound added
          after a final <i>s</i> are cut off automatically. The sound mapping has not been tuned by
          ear yet. In the sentences each word is said in full: vowels are not run together between
          words, and the vowel lengths have not been checked against a dictionary. The device voices
          differ from one phone or computer to the next, and some devices have no British or Italian
          voice at all.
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
.accent {
  color: var(--accent);
}
.label {
  display: block;
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}
.masthead {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding: 28px 0;
  border-bottom: 1px solid var(--rule);
}
.wordmark {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text);
  text-decoration: none;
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
  max-width: 720px;
  margin: 24px 0 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--muted);
}
.pickers {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 20px 40px;
  padding: 24px 0;
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}
select {
  min-width: 240px;
  height: 44px;
  margin-top: 10px;
  padding: 0 12px;
  border: 1px solid var(--control);
  border-radius: 0;
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: 15px;
}
.status {
  flex: 1 1 240px;
  min-height: 22px;
  margin: 0;
  font-size: 14px;
  color: var(--good);
}
.table-card {
  margin-top: 36px;
  padding: 32px;
  overflow-x: auto;
  background: var(--surface);
}
table {
  width: 100%;
  min-width: 900px;
  border-collapse: collapse;
}
caption {
  padding-bottom: 24px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-align: left;
  text-transform: uppercase;
  color: var(--muted);
}
th {
  text-align: left;
}
thead th {
  padding: 0 16px 14px 0;
  font-size: 15px;
  font-weight: 600;
  vertical-align: bottom;
}
.sub {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 400;
  color: var(--muted);
}
tbody th,
tbody td {
  padding: 10px 16px 10px 0;
  border-top: 1px solid var(--rule);
}
.group-head {
  padding: 26px 0 10px;
  border-top: 0;
  border-bottom: 1px solid var(--text);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.latin {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
button {
  min-width: 72px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--control);
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
button:hover {
  border-color: var(--accent);
}
.notes {
  max-width: 720px;
  padding-top: 48px;
  font-size: 16px;
  line-height: 1.65;
}
h2 {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 600;
}
ul {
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
  .table-card {
    padding: 20px;
  }
}
</style>
