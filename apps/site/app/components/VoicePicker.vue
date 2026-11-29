<script setup lang="ts">
// Choose the voice. Used on the Voices page and in Settings.
import { VOICE_GROUPS } from '@tirunculus/audio'
import { VOICE_SAMPLE } from '@tirunculus/content'

const { voiceId, setVoice, play } = useLatinAudio()
</script>

<template>
  <div class="picker" role="radiogroup" aria-label="Voice">
    <fieldset v-for="group in VOICE_GROUPS" :key="group.title" class="group">
      <legend class="label">{{ group.title }}</legend>
      <div v-for="voice in group.voices" :key="voice.id" class="voice">
        <label>
          <input
            type="radio"
            name="voice"
            :value="voice.id"
            :checked="voiceId === voice.id"
            @change="setVoice(voice.id)"
          />
          <span class="voice-name">{{ voice.name }}</span>
          <span v-if="voice.note" class="voice-note">{{ voice.note }}</span>
        </label>
        <button
          type="button"
          class="sample"
          :aria-label="`Hear a sample of ${voice.name}`"
          @click="play(VOICE_SAMPLE, voice.id)"
        >
          Hear a sample
        </button>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.picker {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px 40px;
}

.group {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.label {
  padding: 0 0 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}

.voice {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 20px;
  padding: 10px 0;
  border-top: 1px solid var(--rule);
}

.voice:last-child {
  border-bottom: 1px solid var(--rule);
}

.voice label {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 14px;
  align-items: center;
  min-height: 44px;
  cursor: pointer;
}

.voice input {
  grid-row: span 2;
  width: 20px;
  height: 20px;
  accent-color: var(--accent);
}

.voice-name {
  font-size: 17px;
  font-weight: 600;
}

.voice-note {
  grid-column: 2;
  font-size: 14px;
  color: var(--muted);
}

.sample {
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--control);
  background: transparent;
  color: var(--text);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.sample:hover {
  border-color: var(--accent);
}
</style>
