<script setup lang="ts">
// A Latin sentence: each word can be played, and so can the whole sentence.
const props = defineProps<{ text: string }>()

const { play } = useLatinAudio()

/** Words and what lies between them, in order. */
const parts = computed(() =>
  props.text
    .split(/(\p{L}+)/u)
    .filter((part) => part !== '')
    .map((part) => ({ text: part, word: /^\p{L}+$/u.test(part) })),
)
</script>

<template>
  <span class="latin-text">
    <span lang="la"
      ><template v-for="(part, i) in parts" :key="i"
        ><LatinWord v-if="part.word" :word="part.text" :sentence="text" /><template v-else>{{
          part.text
        }}</template></template
      ></span
    >
    <button
      type="button"
      class="play"
      :aria-label="`Play the sentence: ${text}`"
      @click="play(text)"
    >
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
        <path d="M2 1 L11 6 L2 11 Z" fill="currentColor" />
      </svg>
    </button>
  </span>
</template>

<style scoped>
.play {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-left: 12px;
  border: 1px solid var(--control);
  border-radius: 50%;
  background: transparent;
  color: var(--accent);
  vertical-align: middle;
  cursor: pointer;
}

.play:hover {
  border-color: var(--accent);
}
</style>
