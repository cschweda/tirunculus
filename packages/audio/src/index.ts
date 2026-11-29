// The site and the clip generator (tools/audio) both build on this file. The
// site works out a clip's name from the Latin text and the chosen voice; the
// generator writes the clip under the same name. There is no manifest.

import { ipa } from '@tirunculus/morph'

export type Accent = 'british' | 'american'

export interface Voice {
  /** Used in settings and in clip paths. */
  id: string
  name: string
  accent: Accent
  kind: 'feminine' | 'masculine'
  /** A few words on the voice, where there is something to say. */
  note?: string
  /** The voice of the speech model that makes the clips. */
  model: string
  /** 1 is the voice's own pace. */
  speed: number
}

const voice = (
  id: string,
  name: string,
  accent: Accent,
  kind: Voice['kind'],
  model: string,
  extra: Partial<Voice> = {},
): Voice => ({ id, name, accent, kind, model, speed: 1, ...extra })

/** The first voice is the default. All are voices of the same open-source model. */
export const VOICES: readonly Voice[] = [
  voice('isabella', 'Isabella', 'british', 'feminine', 'bf_isabella', { note: 'The default.' }),
  voice('isabella-slow', 'Isabella, a little slower', 'british', 'feminine', 'bf_isabella', {
    note: 'The same voice, very slightly slowed.',
    speed: 0.92,
  }),
  voice('emma', 'Emma', 'british', 'feminine', 'bf_emma'),
  voice('lily', 'Lily', 'british', 'feminine', 'bf_lily', { note: 'Precise.' }),
  voice('alice', 'Alice', 'british', 'feminine', 'bf_alice'),
  voice('george', 'George', 'british', 'masculine', 'bm_george'),
  voice('daniel', 'Daniel', 'british', 'masculine', 'bm_daniel'),
  voice('lewis', 'Lewis', 'british', 'masculine', 'bm_lewis'),
  voice('fable', 'Fable', 'british', 'masculine', 'bm_fable'),
  voice('heart', 'Heart', 'american', 'feminine', 'af_heart'),
  voice('bella', 'Bella', 'american', 'feminine', 'af_bella'),
  voice('michael', 'Michael', 'american', 'masculine', 'am_michael'),
  voice('adam', 'Adam', 'american', 'masculine', 'am_adam'),
]

/** The voices in the order a chooser shows them. */
export const VOICE_GROUPS = (
  [
    ['British, feminine', 'british', 'feminine'],
    ['British, masculine', 'british', 'masculine'],
    ['American, feminine', 'american', 'feminine'],
    ['American, masculine', 'american', 'masculine'],
  ] as const
).map(([title, accent, kind]) => ({
  title,
  voices: VOICES.filter((v) => v.accent === accent && v.kind === kind),
}))

export const DEFAULT_VOICE = VOICES[0]!.id

export function isVoiceId(id: unknown): id is string {
  return typeof id === 'string' && VOICES.some((v) => v.id === id)
}

/**
 * Bump this when the sound mapping or the way clips are cut changes. It is
 * part of every clip name, so old clips can never be played by mistake.
 */
export const MAPPING_VERSION = 1

/** The Latin words in a text, without punctuation. */
export function wordsOf(text: string): string[] {
  return text.normalize('NFC').match(/\p{L}+/gu) ?? []
}

/**
 * The sounds of a word or a sentence: each word's transcription, a comma for
 * each pause inside the sentence, and nothing for the punctuation that ends it.
 * 'Vēnī, vīdī, vīcī.' -> 'ˈweːniː, ˈwiːdiː, ˈwiːkiː'
 */
export function transcribe(text: string): string {
  return text
    .normalize('NFC')
    .trim()
    .split(/(\p{L}+)/u)
    .map((part, i) =>
      i % 2 === 1 ? ipa(part) : /[,;:—–]/.test(part) ? ', ' : part === '' ? '' : ' ',
    )
    .join('')
    .trim()
    .replace(/[\s,]+$/, '')
    .replace(/^[\s,]+/, '')
    .replace(/\s+/g, ' ')
}

/**
 * Latin sounds mapped onto the nearest phones of the model's voices
 * (docs/DESIGN.md section 9.4). The model wants the stress mark directly
 * before the vowel, not before the syllable. American voices have no short
 * rounded o (British "pot"), so they get the nearest open vowel.
 */
export function toModelPhones(transcription: string, accent: Accent = 'british'): string {
  const british = toBritishPhones(transcription)
  return accent === 'american' ? british.replace(/ɒ/g, 'ɑ') : british
}

function toBritishPhones(transcription: string): string {
  return transcription
    .replace(/ae̯/g, 'I')
    .replace(/au̯/g, 'W')
    .replace(/oe̯/g, 'Y')
    .replace(/ɛi̯/g, 'A')
    .replace(/ɛu̯/g, 'ɛʊ')
    .replace(/ʊi̯/g, 'ʊɪ')
    .replace(/aː/g, 'ɑː')
    .replace(/eː/g, 'ɛː')
    .replace(/oː/g, 'ɔː')
    .replace(/yː/g, 'iː')
    .replace(/ɔ(?!ː)/g, 'ɒ')
    .replace(/ʏ/g, 'ɪ')
    .replace(/kʷ/g, 'kw')
    .replace(/ɡʷ/g, 'ɡw')
    .replace(/ʰ/g, '')
    .replace(/r/g, 'ɹ')
    .replace(/ˈ([^aɑɒɔɛɪʊiuAIWY]*)/g, '$1ˈ')
}

/** A small, fast, well-spread hash (cyrb53). Names clips; not for security. */
function hash(text: string): string {
  let h1 = 3735928559
  let h2 = 1103547991
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')
}

/**
 * Where the clip for a text lives, relative to the audio root:
 * 'isabella/3f9a1c0b7d2e4a61.mp3'. Words that sound the same share a clip.
 */
export function clipPath(text: string, voiceId: string): string {
  return `${voiceId}/${hash(`${MAPPING_VERSION}|${transcribe(text)}`)}.mp3`
}
