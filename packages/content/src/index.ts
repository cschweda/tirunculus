/**
 * The source allowlist (docs/SOURCES.md, docs/DESIGN.md section 2.2).
 * Every content record names one of these. Add a source to docs/SOURCES.md
 * before adding it here.
 */
export const SOURCE_IDS = ['bennett', 'dooge', 'lewis-el', 'lodge', 'ancient', 'original'] as const

export type SourceId = (typeof SOURCE_IDS)[number]

export function isSourceId(value: string): value is SourceId {
  return (SOURCE_IDS as readonly string[]).includes(value)
}

export {
  TEASER_NOUNS,
  TEASER_SENTENCES,
  VOICE_SAMPLE,
  VOICE_TRIAL_SENTENCES,
  VOICE_TRIAL_WORDS,
  audioTexts,
  type TeaserNoun,
  type TeaserSentence,
} from './teaser'
