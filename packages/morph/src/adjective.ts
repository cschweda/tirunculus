import { first, secondMasculine, secondNeuter, third, type ThirdOptions } from './declensions'
import { strip } from './noun'
import type { AdjectiveGender, Declined, Degree } from './slots'
import type { Inflectable } from './types'
import { joinForm } from './vowels'

/** Adjective inflection classes. */
export const ADJECTIVE_CLASSES = {
  a12: 'First and second declension: bonus, bona, bonum; līber, lībera, līberum',
  a33: 'Third declension, three endings: ācer, ācris, ācre',
  a32: 'Third declension, two endings: fortis, forte',
  a31: 'Third declension, one ending: audāx, audācis (nominative and genitive)',
} as const

export type AdjectiveClass = keyof typeof ADJECTIVE_CLASSES

export type DeclinedAdjective = Record<Degree, Record<AdjectiveGender, Declined>>

/** The five adjectives in -ilis whose superlative is in -limus (Bennett §71.4). */
const SUPERLATIVE_IN_LIMUS = new Set(['facilis', 'difficilis', 'similis', 'dissimilis', 'humilis'])

/** Adjectives of the third declension follow the i-stems (Bennett §67a). */
const I_STEM: ThirdOptions = {
  ablativeI: true,
  genitiveIum: true,
  accusativeIs: true,
  neuterIa: true,
}

function firstAndSecond(
  masculine: string,
  stem: string,
  neuter: string,
): Record<AdjectiveGender, Declined> {
  // An adjective in -ius has the regular vocative in -ie (Bennett §63.1).
  const vocative = masculine.endsWith('us') ? stem + 'e' : masculine
  return {
    m: secondMasculine(masculine, stem, vocative),
    f: first(stem),
    n: secondNeuter(neuter, stem),
  }
}

function thirdDeclension(
  m: string,
  f: string,
  n: string,
  stem: string,
): Record<AdjectiveGender, Declined> {
  return {
    m: third(m, stem, I_STEM),
    f: third(f, stem, I_STEM),
    n: third(n, stem, { ...I_STEM, neuter: true }),
  }
}

/** Comparatives are consonant stems: fortior, fortius; genitive fortiōris (Bennett §69). */
function comparative(stem: string): Record<AdjectiveGender, Declined> {
  const long = stem + 'iōr'
  const common = third(joinForm(long, ''), long, { accusativeIs: true })
  return { m: common, f: common, n: third(stem + 'ius', long, { neuter: true }) }
}

/** -issimus; -rimus on the nominative of adjectives in -er; -limus for five in -ilis (Bennett §71). */
function superlative(masculine: string, stem: string): Record<AdjectiveGender, Declined> {
  const sup = masculine.endsWith('er')
    ? masculine + 'rim'
    : SUPERLATIVE_IN_LIMUS.has(masculine)
      ? stem + 'lim'
      : stem + 'issim'
  return firstAndSecond(sup + 'us', sup, sup + 'um')
}

export function declineAdjective(lexeme: Inflectable): DeclinedAdjective {
  const [a, b, c] = lexeme.parts
  if (a === undefined) throw new Error('An adjective needs its dictionary forms')

  let stem: string
  let pos: Record<AdjectiveGender, Declined>
  switch (lexeme.cls as AdjectiveClass) {
    case 'a12':
      stem = strip(b, 'a', `the feminine of ${a}`)
      pos = firstAndSecond(a, stem, strip(c, 'um', `the neuter of ${a}`) + 'um')
      break
    case 'a33':
      stem = strip(b, 'is', `the feminine of ${a}`)
      pos = thirdDeclension(a, b!, strip(c, 'e', `the neuter of ${a}`) + 'e', stem)
      break
    case 'a32':
      stem = strip(a, 'is', `the nominative ${a}`)
      pos = thirdDeclension(a, a, strip(b, 'e', `the neuter of ${a}`) + 'e', stem)
      break
    case 'a31':
      stem = strip(b, 'is', `the genitive of ${a}`)
      pos = thirdDeclension(a, a, a, stem)
      break
    default:
      throw new Error(`Unknown adjective class "${lexeme.cls}" for ${a}`)
  }
  return { pos, comp: comparative(stem), sup: superlative(a, stem) }
}
