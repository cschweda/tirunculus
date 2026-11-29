import {
  fifth,
  first,
  fourth,
  fourthNeuter,
  secondMasculine,
  secondNeuter,
  third,
} from './declensions'
import type { Declined } from './slots'
import type { Inflectable } from './types'

/** Noun inflection classes. */
export const NOUN_CLASSES = {
  n1: 'First declension: silva, silvae',
  n2m: 'Second declension in -us, -er, -ir, -ius: tīrunculus, puer, ager, vir, gladius',
  n2n: 'Second declension neuter in -um, -ium: verbum, praesidium',
  n3c: 'Third declension, consonant stem, masculine or feminine: mīles, mīlitis',
  n3n: 'Third declension, consonant stem, neuter: nōmen, nōminis',
  n3i: 'Third declension, i-stem, masculine or feminine: hostis, hostis',
  n3in: 'Third declension, i-stem, neuter: mare, maris',
  n3m: 'Third declension, mixed i-stem: urbs, urbis',
  n4m: 'Fourth declension in -us: exercitus, exercitūs',
  n4n: 'Fourth declension neuter in -ū: cornū, cornūs',
  n5: 'Fifth declension: diēs, diēī',
} as const

export type NounClass = keyof typeof NOUN_CLASSES

/** Take an expected ending off a principal part, or say plainly what is wrong with it. */
export function strip(part: string | undefined, ending: string, what: string): string {
  if (part === undefined) throw new Error(`Missing principal part: ${what}`)
  if (!part.endsWith(ending) || part.length <= ending.length)
    throw new Error(`Expected ${what} to end in -${ending}, but got "${part}"`)
  return part.slice(0, part.length - ending.length)
}

/**
 * The vocative singular of a second-declension masculine (Bennett §§19, 23, 25).
 * -us gives -e. Proper names in -ius, and fīlius and genius, give -ī.
 * Words in -er and -ir are unchanged.
 */
export function secondVocative(nominative: string, stem: string): string {
  if (!nominative.endsWith('us')) return nominative
  const isProperName = nominative[0] !== nominative[0]?.toLowerCase()
  if (nominative.endsWith('ius') && (isProperName || /^(?:fīlius|genius)$/.test(nominative)))
    return stem.slice(0, -1) + 'ī'
  return stem + 'e'
}

export function declineNoun(lexeme: Inflectable): Declined {
  const [nominative, genitive] = lexeme.parts
  if (nominative === undefined) throw new Error('A noun needs its nominative singular')
  const stemBy = (ending: string) => strip(genitive, ending, `the genitive of ${nominative}`)

  switch (lexeme.cls as NounClass) {
    case 'n1':
      return first(stemBy('ae'))
    case 'n2m': {
      const stem = stemBy('ī')
      return secondMasculine(nominative, stem, secondVocative(nominative, stem))
    }
    case 'n2n':
      return secondNeuter(nominative, stemBy('ī'))
    case 'n3c':
      return third(nominative, stemBy('is'))
    case 'n3n':
      return third(nominative, stemBy('is'), { neuter: true })
    case 'n3i':
      return third(nominative, stemBy('is'), { genitiveIum: true, accusativeIs: true })
    case 'n3in':
      return third(nominative, stemBy('is'), {
        neuter: true,
        ablativeI: true,
        genitiveIum: true,
        neuterIa: true,
      })
    case 'n3m':
      return third(nominative, stemBy('is'), { genitiveIum: true, accusativeIs: true })
    case 'n4m':
      stemBy('ūs')
      return fourth(strip(nominative, 'us', `the nominative ${nominative}`))
    case 'n4n':
      stemBy('ūs')
      return fourthNeuter(strip(nominative, 'ū', `the nominative ${nominative}`))
    case 'n5':
      return fifth(strip(nominative, 's', `the nominative ${nominative}`))
    default:
      throw new Error(`Unknown noun class "${lexeme.cls}" for ${nominative}`)
  }
}
