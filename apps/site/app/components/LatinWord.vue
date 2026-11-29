<script setup lang="ts">
// Every Latin word on the site is one of these. Click it, or press Enter on
// it, to hear it. Right-click (or press and hold, or Shift+F10) for the menu.
// The text stays selectable, so a run of words can be selected and played.
import type { ContextMenuItem } from '@nuxt/ui'

const props = defineProps<{
  /** The full form, as it should be spoken: 'mīlitibus'. */
  word: string
  /** The sentence the word stands in, if any. */
  sentence?: string
}>()

const { play } = useLatinAudio()
const selection = ref('')

function selectedText(): string {
  return window.getSelection()?.toString().trim() ?? ''
}

function onClick() {
  // A click that ends a drag has selected text; it is not a request to play.
  if (selectedText() === '') play(props.word)
}

const items = computed<ContextMenuItem[]>(() => {
  const list: ContextMenuItem[] = [{ label: 'Play this', onSelect: () => play(props.word) }]
  if (selection.value !== '' && selection.value !== props.word)
    list.push({ label: 'Play selection', onSelect: () => play(selection.value) })
  if (props.sentence)
    list.push({ label: 'Play the sentence', onSelect: () => play(props.sentence!) })
  list.push({ label: 'Choose a voice', to: '/settings' })
  return list
})
</script>

<template>
  <UContextMenu :items="items">
    <span
      class="latin-word"
      lang="la"
      role="button"
      tabindex="0"
      :aria-label="`Play ${word}`"
      @click="onClick"
      @keydown.enter.prevent="play(word)"
      @keydown.space.prevent="play(word)"
      @contextmenu.capture="selection = selectedText()"
      ><slot>{{ word }}</slot></span
    >
  </UContextMenu>
</template>

<style scoped>
.latin-word {
  cursor: pointer;
  border-radius: 2px;
  text-decoration: underline transparent;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
  transition: text-decoration-color 0.12s;
}

.latin-word:hover {
  text-decoration-color: var(--muted);
}
</style>
