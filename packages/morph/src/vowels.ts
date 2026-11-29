import { isLongVowel, isVowel, shortened } from './text'

export interface JoinOptions {
  /**
   * Keep a long vowel long before another vowel. The listed exceptions
   * (DESIGN 8.2, Bennett §362.1): fifth-declension -ēī after a vowel, the
   * genitive in -īus, and fīō.
   */
  keepLongBeforeVowel?: boolean
}

function vowelCount(word: string): number {
  let n = 0
  for (const ch of word) if (isVowel(ch)) n++
  return n
}

/**
 * Join a stem and an ending, applying the vowel-length rules of DESIGN 8.2
 * to the last vowel of the stem and to the ending. Earlier vowels of the stem
 * are left alone, so a stem that is an exception in itself (Aenēā-) stays as
 * the lexicon has it.
 *
 * 1. A long vowel shortens before final -m, -t, -nt.
 * 2. A long vowel shortens before final -r and -l in words of more than one syllable.
 * 3. A long vowel shortens before -nt- and -nd-.
 * 4. A long vowel shortens before another vowel, with the listed exceptions.
 */
export function joinForm(stem: string, ending: string, opts: JoinOptions = {}): string {
  const chars = [...(stem + ending).normalize('NFC')]
  // Start at the last vowel of the stem: that is the vowel the ending acts on.
  const stemChars = [...stem.normalize('NFC')]
  const from = Math.max(
    0,
    stemChars.findLastIndex((ch) => isVowel(ch)),
  )
  const last = chars.length - 1

  for (let i = from; i <= last; i++) {
    const ch = chars[i]!
    if (!isLongVowel(ch)) continue
    const rest = chars
      .slice(i + 1)
      .join('')
      .toLowerCase()
    const next = chars[i + 1]

    const beforeFinal = rest === 'm' || rest === 't' || rest === 'nt'
    const beforeFinalLiquid = (rest === 'r' || rest === 'l') && vowelCount(chars.join('')) > 1
    const beforeNtNd = rest.startsWith('nt') || rest.startsWith('nd')
    const beforeVowel = isVowel(next) && !opts.keepLongBeforeVowel

    if (beforeFinal || beforeFinalLiquid || beforeNtNd || beforeVowel) chars[i] = shortened(ch)
  }
  return chars.join('')
}
