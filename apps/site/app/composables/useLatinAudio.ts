import { DEFAULT_VOICE, clipPath, isVoiceId, transcribe, wordsOf } from '@tirunculus/audio'

// One player for the whole site: one voice speaks at a time, and nothing
// plays except when someone asks for it.

const SETTINGS_KEY = 'tirunculus.settings'

const voiceId = ref<string>(DEFAULT_VOICE)
let loaded = false
let player: HTMLAudioElement | undefined
/** Each request to play gets a number; a newer request cancels an older one. */
let request = 0

function loadSettings() {
  if (loaded || !import.meta.client) return
  loaded = true
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as { voice?: unknown }
    if (isVoiceId(saved.voice)) voiceId.value = saved.voice
  } catch {
    // Unreadable settings are ignored; the default voice is used.
  }
}

function setVoice(id: string) {
  if (!isVoiceId(id)) return
  voiceId.value = id
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as Record<string, unknown>
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...saved, voice: id }))
  } catch {
    // Storage may be unavailable (private browsing). The choice still holds for this visit.
  }
}

function stop() {
  request++
  player?.pause()
  player = undefined
}

/** Play one clip. Resolves true when it has finished, false if it could not be played. */
function playClip(base: string, text: string, voice: string, mine: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (mine !== request) return resolve(false)
    const audio = new Audio(`${base}/${clipPath(text, voice)}`)
    player = audio
    audio.addEventListener('ended', () => resolve(true), { once: true })
    audio.addEventListener('error', () => resolve(false), { once: true })
    audio.addEventListener('pause', () => resolve(mine === request), { once: true })
    audio.play().catch(() => resolve(false))
  })
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function useLatinAudio() {
  const toast = useToast()
  const base = String(useRuntimeConfig().public.audioBase).replace(/\/$/, '')
  onMounted(loadSettings)

  /**
   * Play a word, a sentence, or any run of words. A text that has its own
   * recording is played whole; anything else is played word by word.
   */
  async function play(text: string, voice: string = voiceId.value) {
    if (!transcribe(text)) return
    stop()
    const mine = request
    if (await playClip(base, text, voice, mine)) return
    if (mine !== request) return

    const words = wordsOf(text)
    if (words.length > 1) {
      for (const word of words) {
        const played = await playClip(base, word, voice, mine)
        if (mine !== request) return
        if (!played) return noRecording(word)
        await pause(140)
      }
      return
    }
    noRecording(text)
  }

  function noRecording(text: string) {
    toast.add({
      title: 'No recording yet',
      description: `There is no recording of “${text}” so far.`,
    })
  }

  return { voiceId: readonly(voiceId), setVoice, play, stop }
}
