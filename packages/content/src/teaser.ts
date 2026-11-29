// What the teaser and the settings page show. Until the content pipeline of
// Phase 3 exists, this is also the list of everything the site can play.

import { generate, type Inflectable } from '@tirunculus/morph'

export interface TeaserNoun {
  lexeme: Inflectable
  /** Shown in the table, and taken off each form to leave the ending. */
  stem: string
  gender: string
  gloss: string
}

export const TEASER_NOUNS: TeaserNoun[] = [
  {
    lexeme: { pos: 'noun', parts: ['tīrunculus', 'tīrunculī'], cls: 'n2m', gender: 'm' },
    stem: 'tīruncul',
    gender: 'm.',
    gloss: 'recruit',
  },
  {
    lexeme: { pos: 'noun', parts: ['verbum', 'verbī'], cls: 'n2n', gender: 'n' },
    stem: 'verb',
    gender: 'n.',
    gloss: 'word',
  },
]

export interface TeaserSentence {
  latin: string
  cite: string
}

/** Not yet checked against an edition; see ui/README.md. */
export const TEASER_SENTENCES: TeaserSentence[] = [
  { latin: 'Hominēs, dum docent, discunt.', cite: 'Seneca, Epistulae 7.8' },
  { latin: 'Omnia vincit Amor.', cite: 'Vergil, Eclogae 10.69' },
]

/** Played on the settings page to try a voice. */
export const VOICE_SAMPLE = 'Vēnī, vīdī, vīcī.'

/** Other single words the pages show. */
const LOOSE_WORDS = ['tīrō']

/**
 * Every text the site can play: each form in the teaser table, each sentence,
 * and each word of each sentence (a partial selection is played word by word).
 */
export function audioTexts(): string[] {
  const texts = new Set<string>(LOOSE_WORDS)
  for (const noun of TEASER_NOUNS)
    for (const forms of Object.values(generate(noun.lexeme)))
      for (const form of forms) texts.add(form)
  for (const sentence of [...TEASER_SENTENCES.map((s) => s.latin), VOICE_SAMPLE]) {
    texts.add(sentence)
    for (const word of sentence.match(/\p{L}+/gu) ?? []) texts.add(word)
  }
  return [...texts]
}
