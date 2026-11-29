import { describe, expect, it } from 'vitest'
import {
  DEFAULT_VOICE,
  VOICES,
  VOICE_GROUPS,
  clipPath,
  isVoiceId,
  toModelPhones,
  transcribe,
  wordsOf,
} from '../src/index'

describe('voices', () => {
  it('defaults to Isabella', () => {
    expect(DEFAULT_VOICE).toBe('isabella')
  })
  it('puts every voice in exactly one group, with distinct ids', () => {
    expect(VOICE_GROUPS.flatMap((g) => g.voices)).toHaveLength(VOICES.length)
    expect(new Set(VOICES.map((v) => v.id)).size).toBe(VOICES.length)
  })
  it('knows its own voices and no others', () => {
    expect(VOICES.every((v) => isVoiceId(v.id))).toBe(true)
    expect(isVoiceId('nobody')).toBe(false)
    expect(isVoiceId(undefined)).toBe(false)
  })
})

describe('transcribe', () => {
  it('transcribes a word', () => {
    expect(transcribe('tīrunculus')).toBe('tiːˈrʊŋkʊlʊs')
  })
  it('keeps the pauses inside a sentence and drops the punctuation that ends it', () => {
    expect(transcribe('Vēnī, vīdī, vīcī.')).toBe('ˈweːniː, ˈwiːdiː, ˈwiːkiː')
    expect(transcribe('Omnia vincit Amor.')).toBe('ˈɔmnɪa ˈwɪŋkɪt ˈamɔr')
  })
  it('gives the same result however the text is spaced or punctuated at its edges', () => {
    expect(transcribe('  vēnī,\n vīdī ')).toBe(transcribe('Vēnī, vīdī!'))
    expect(transcribe(', vēnī')).toBe(transcribe('vēnī'))
  })
  it('is empty when there is nothing to say', () => {
    expect(transcribe(' . ')).toBe('')
  })
})

describe('wordsOf', () => {
  it('lists the words without punctuation', () => {
    expect(wordsOf('Hominēs, dum docent, discunt.')).toEqual([
      'Hominēs',
      'dum',
      'docent',
      'discunt',
    ])
  })
})

describe('toModelPhones', () => {
  it('maps Latin sounds to British phones and moves the stress mark to the vowel', () => {
    expect(toModelPhones('tiːˈrʊŋkʊlʊs')).toBe('tiːɹˈʊŋkʊlʊs')
    expect(toModelPhones('ˈreːɡeːs')).toBe('ɹˈɛːɡɛːs')
    expect(toModelPhones('ˈkae̯sar')).toBe('kˈIsaɹ')
    expect(toModelPhones('ˈakʷa')).toBe('ˈakwa')
  })
  it('gives American voices an open vowel for short o', () => {
    expect(toModelPhones('ˈhɔmɪneːs')).toBe('hˈɒmɪnɛːs')
    expect(toModelPhones('ˈhɔmɪneːs', 'american')).toBe('hˈɑmɪnɛːs')
  })
})

describe('clipPath', () => {
  it('names a clip by its voice and its sounds', () => {
    expect(clipPath('rēgēs', 'isabella')).toMatch(/^isabella\/[0-9a-f]{16}\.mp3$/)
  })
  it('gives the same clip to words that sound the same, however they are written', () => {
    expect(clipPath('Rēgēs', 'emma')).toBe(clipPath('rēgēs', 'emma'))
    expect(clipPath('Vēnī, vīdī, vīcī.', 'lily')).toBe(clipPath('vēnī, vīdī, vīcī', 'lily'))
  })
  it('gives different clips to different sounds and different voices', () => {
    expect(clipPath('rēgēs', 'emma')).not.toBe(clipPath('rēgis', 'emma'))
    expect(clipPath('rēgēs', 'emma')).not.toBe(clipPath('rēgēs', 'lily'))
  })
})
