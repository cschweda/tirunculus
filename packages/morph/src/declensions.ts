// The declension patterns themselves, shared by nouns and adjectives.
// Each function returns both numbers of one word, vocative included.

import type { CaseForms, Declined } from './slots'
import { isVowel } from './text'
import { joinForm } from './vowels'

type Row = [
  nom: string[],
  gen: string[],
  dat: string[],
  acc: string[],
  abl: string[],
  voc: string[],
]

function cases([nom, gen, dat, acc, abl, voc]: Row): CaseForms {
  return { nom, gen, dat, acc, abl, voc }
}

/** stem + each ending */
const on = (stem: string, ...endings: string[]) => endings.map((e) => stem + e)

/** First declension. stem: 'port' */
export function first(stem: string): Declined {
  const nom = on(stem, 'a')
  const pl = on(stem, 'ae')
  return {
    sg: cases([
      nom,
      on(stem, 'ae'),
      on(stem, 'ae'),
      [joinForm(stem + 'ā', 'm')],
      on(stem, 'ā'),
      nom,
    ]),
    pl: cases([pl, on(stem, 'ārum'), on(stem, 'īs'), on(stem, 'ās'), on(stem, 'īs'), pl]),
  }
}

/** Second declension, masculine: -us, -er, -ir. vocative is supplied by the caller. */
export function secondMasculine(nominative: string, stem: string, vocative: string): Declined {
  const pl = on(stem, 'ī')
  return {
    sg: cases([
      [nominative],
      on(stem, 'ī'),
      on(stem, 'ō'),
      on(stem, 'um'),
      on(stem, 'ō'),
      [vocative],
    ]),
    pl: cases([pl, on(stem, 'ōrum'), on(stem, 'īs'), on(stem, 'ōs'), on(stem, 'īs'), pl]),
  }
}

/** Second declension, neuter. */
export function secondNeuter(nominative: string, stem: string): Declined {
  const nom = [nominative]
  const pl = on(stem, 'a')
  return {
    sg: cases([nom, on(stem, 'ī'), on(stem, 'ō'), nom, on(stem, 'ō'), nom]),
    pl: cases([pl, on(stem, 'ōrum'), on(stem, 'īs'), pl, on(stem, 'īs'), pl]),
  }
}

export interface ThirdOptions {
  neuter?: boolean
  /** Ablative singular in -ī (i-stem neuters, and adjectives). */
  ablativeI?: boolean
  /** Genitive plural in -ium. */
  genitiveIum?: boolean
  /** Accusative plural in -īs beside -ēs (masculine and feminine i-stems and mixed stems). */
  accusativeIs?: boolean
  /** Neuter plural in -ia. */
  neuterIa?: boolean
}

/** Third declension. The nominative singular is given; everything else is built on the stem. */
export function third(nominative: string, stem: string, o: ThirdOptions = {}): Declined {
  const nom = [nominative]
  const ablative = on(stem, o.ablativeI ? 'ī' : 'e')
  const genitivePlural = on(stem, o.genitiveIum ? 'ium' : 'um')
  if (o.neuter) {
    const pl = on(stem, o.neuterIa ? 'ia' : 'a')
    return {
      sg: cases([nom, on(stem, 'is'), on(stem, 'ī'), nom, ablative, nom]),
      pl: cases([pl, genitivePlural, on(stem, 'ibus'), pl, on(stem, 'ibus'), pl]),
    }
  }
  const pl = on(stem, 'ēs')
  const accusativePlural = o.accusativeIs ? on(stem, 'ēs', 'īs') : pl
  return {
    sg: cases([nom, on(stem, 'is'), on(stem, 'ī'), on(stem, 'em'), ablative, nom]),
    pl: cases([pl, genitivePlural, on(stem, 'ibus'), accusativePlural, on(stem, 'ibus'), pl]),
  }
}

/** Fourth declension, masculine and feminine. stem: 'frūct' */
export function fourth(stem: string): Declined {
  const nom = on(stem, 'us')
  const pl = on(stem, 'ūs')
  return {
    sg: cases([nom, on(stem, 'ūs'), on(stem, 'uī'), on(stem, 'um'), on(stem, 'ū'), nom]),
    pl: cases([pl, on(stem, 'uum'), on(stem, 'ibus'), pl, on(stem, 'ibus'), pl]),
  }
}

/** Fourth declension, neuter. stem: 'corn' */
export function fourthNeuter(stem: string): Declined {
  const nom = on(stem, 'ū')
  const pl = on(stem, 'ua')
  return {
    sg: cases([nom, on(stem, 'ūs'), nom, nom, nom, nom]),
    pl: cases([pl, on(stem, 'uum'), on(stem, 'ibus'), pl, on(stem, 'ibus'), pl]),
  }
}

/**
 * Fifth declension. stem: 'diē', 'rē'. The genitive and dative singular keep
 * -ēī after a vowel (diēī) and have -eī after a consonant (reī): Bennett §52.1.
 */
export function fifth(stem: string): Declined {
  const afterVowel = isVowel([...stem].at(-2))
  const nom = on(stem, 's')
  const genitive = [joinForm(stem, 'ī', { keepLongBeforeVowel: afterVowel })]
  return {
    sg: cases([nom, genitive, genitive, [joinForm(stem, 'm')], [stem], nom]),
    pl: cases([nom, on(stem, 'rum'), on(stem, 'bus'), nom, on(stem, 'bus'), nom]),
  }
}
