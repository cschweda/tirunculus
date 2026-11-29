<script setup lang="ts">
import {
  CASE_ORDER,
  NUMBER_ORDER,
  form,
  type Case,
  type GrammaticalNumber,
} from '@tirunculus/morph'
import { TEASER_NOUNS, TEASER_SENTENCES, type TeaserNoun } from '@tirunculus/content'

const words = TEASER_NOUNS

const caseLabel: Record<Case, string> = {
  nom: 'Nom.',
  gen: 'Gen.',
  dat: 'Dat.',
  acc: 'Acc.',
  abl: 'Abl.',
}

const numberLabel: Record<GrammaticalNumber, string> = { sg: 'Singular', pl: 'Plural' }

/** One cell of the table, from the engine: the whole form, and its ending apart from the stem. */
function cell(word: TeaserNoun, slot: string) {
  const whole = form(word.lexeme, slot)[0] ?? ''
  return { whole, ending: whole.startsWith(word.stem) ? whole.slice(word.stem.length) : whole }
}
</script>

<template>
  <div class="page">
    <SiteHeader />

    <main>
      <section class="hero">
        <p class="label">A Latin course in fifty chapters</p>
        <h1>Latin for the<br />raw recruit.</h1>
        <p class="lede">
          A grammar-first course built on classical authors. Learn a paradigm, drill it until it is
          automatic, then read real Roman sentences that use it.
        </p>
      </section>

      <section class="entry" aria-label="The name">
        <p class="entry-lemma">
          <span lang="la"><LatinWord word="tīrunculus" />, -ī,</span> <i>m.</i>
        </p>
        <div>
          <p class="entry-gloss">A raw recruit; a beginner.</p>
          <p class="entry-origin">
            Diminutive of <i><LatinWord word="tīrō" /></i>, a new soldier.
          </p>
        </div>
      </section>

      <section class="table-section" aria-labelledby="table-heading">
        <div class="section-head">
          <span class="label">01</span>
          <h2 id="table-heading">One table layout, always</h2>
        </div>

        <div class="split">
          <h3>The ending is what changes.</h3>
          <p>
            Cases run down the left. Each word has its own column, singular above plural. The stem
            stays in plain text and the ending is in amber, so the eye goes to what changes.
          </p>
        </div>

        <!-- The region is focusable so that keyboard users can scroll it on a narrow screen. -->
        <div class="table-card" role="region" aria-labelledby="declension-caption" tabindex="0">
          <table>
            <caption id="declension-caption">
              Second declension · Masculine and neuter · Two nouns side by side
            </caption>
            <thead>
              <tr>
                <td class="corner" />
                <th v-for="word in words" :key="word.stem" scope="col" class="word-head">
                  <span lang="la" class="word-entry"
                    ><LatinWord :word="word.lexeme.parts[0]!" />,
                    <LatinWord :word="word.lexeme.parts[1]!" />,</span
                  >
                  <span class="word-gloss"
                    ><i>{{ word.gender }}</i> {{ word.gloss }}</span
                  >
                </th>
              </tr>
              <tr class="stem-row">
                <th scope="row" class="row-label">Stem</th>
                <td v-for="word in words" :key="word.stem" lang="la">{{ word.stem }}-</td>
              </tr>
            </thead>
            <tbody v-for="number in NUMBER_ORDER" :key="number">
              <tr>
                <th scope="rowgroup" :colspan="words.length + 1" class="group-head">
                  {{ numberLabel[number] }}
                </th>
              </tr>
              <tr
                v-for="kase in [...CASE_ORDER, ...(number === 'sg' ? ['voc'] : [])]"
                :key="kase"
                class="form-row"
              >
                <th scope="row" class="row-label">
                  {{ kase === 'voc' ? 'Voc.' : caseLabel[kase as Case] }}
                </th>
                <td v-for="word in words" :key="word.stem" lang="la">
                  <LatinWord :word="cell(word, `${kase}.${number}`).whole"
                    >{{ word.stem
                    }}<span class="accent">{{
                      cell(word, `${kase}.${number}`).ending
                    }}</span></LatinWord
                  >
                </td>
              </tr>
            </tbody>
          </table>
          <p class="footnote">
            Vocative plural as nominative. The stem is plain; the ending is highlighted.
          </p>
        </div>
      </section>

      <section class="hear" aria-labelledby="hear-heading">
        <div class="section-head">
          <span class="label">02</span>
          <h2 id="hear-heading">Every word can be heard</h2>
        </div>

        <div class="split">
          <h3>Hear how it sounded.</h3>
          <p>
            Click any Latin word on this page to hear it in classical pronunciation. Right-click a
            word for the menu, or select a run of words and play the selection. The round button
            plays a whole sentence. Choose the voice in
            <NuxtLink to="/settings" class="text-link">Settings</NuxtLink>.
          </p>
        </div>

        <div class="cards">
          <div v-for="sentence in TEASER_SENTENCES" :key="sentence.latin" class="card">
            <p class="card-latin"><LatinText :text="sentence.latin" /></p>
            <p class="label card-cite">{{ sentence.cite }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="colophon">
      <span
        >Tirunculus is an independent project and is not affiliated with any textbook or
        publisher.</span
      >
      <span>tirunculus.com</span>
    </footer>
  </div>
</template>

<style scoped>
/* Sizes and spacing follow the mockups in ui/ (course-map.html, chapter.html). */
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

.entry {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px 56px;
  padding: 28px 0;
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}

.entry p {
  margin: 0;
}

.entry-lemma {
  font-family: var(--font-display);
  font-size: clamp(32px, 5vw, 40px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.entry-lemma i {
  font-family: var(--font-sans);
  font-weight: 400;
  letter-spacing: 0;
  color: var(--muted);
}

.entry-gloss {
  font-size: 18px;
  line-height: 1.55;
}

.entry-origin {
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
}

.table-section {
  padding-top: 72px;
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

.split {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 56px;
  margin-top: 40px;
}

h3 {
  flex: 1 1 360px;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(30px, 5vw, 40px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.split p {
  flex: 1 1 480px;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  line-height: 1.65;
}

.table-card {
  margin-top: 36px;
  padding: 32px;
  overflow-x: auto;
  background: var(--surface);
}

table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.01em;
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

.corner {
  width: 16%;
}

.word-head {
  padding: 0 16px 14px 0;
  font-weight: 400;
  vertical-align: bottom;
}

.word-entry {
  display: block;
  font-size: 19px;
  font-weight: 600;
  color: var(--text);
}

.word-gloss {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  letter-spacing: 0;
  color: var(--muted);
}

.row-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

.stem-row th,
.stem-row td {
  padding: 12px 16px 12px 0;
  border-top: 1px solid var(--rule);
}

.stem-row td {
  font-size: 17px;
  color: var(--muted);
}

.group-head {
  padding: 22px 0 8px;
  border-bottom: 1px solid var(--text);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text);
}

.form-row th,
.form-row td {
  padding: 13px 16px 13px 0;
  border-bottom: 1px solid var(--rule);
}

tbody .form-row:last-child th,
tbody .form-row:last-child td {
  border-bottom: 0;
}

.footnote {
  margin: 20px 0 0;
  font-size: 13px;
  color: var(--muted);
}

.colophon {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 32px;
  margin-top: 72px;
  padding-top: 28px;
  border-top: 1px solid var(--rule);
  font-size: 13px;
  color: var(--muted);
}

@media (max-width: 640px) {
  .page {
    padding: 0 20px 64px;
  }

  .table-card {
    padding: 20px;
  }

  /* Both word columns fit a phone without sideways scrolling. */
  table {
    min-width: 300px;
    font-size: 18px;
  }

  .corner {
    width: 20%;
  }

  .word-entry {
    font-size: 16px;
  }

  .form-row th,
  .form-row td,
  .stem-row th,
  .stem-row td,
  .word-head {
    padding-right: 10px;
  }
}
.hear {
  padding-top: 72px;
}

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 36px;
}

.card {
  flex: 1 1 420px;
  min-width: 0;
  padding: 32px;
  background: var(--surface);
}

.card-latin {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.card-cite {
  margin: 14px 0 0;
}
.text-link {
  color: var(--text);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
