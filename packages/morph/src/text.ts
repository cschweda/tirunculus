const COMBINING_MACRON = /̄/g

const LONG_TO_SHORT: Record<string, string> = {
  ā: 'a',
  ē: 'e',
  ī: 'i',
  ō: 'o',
  ū: 'u',
  ȳ: 'y',
  Ā: 'A',
  Ē: 'E',
  Ī: 'I',
  Ō: 'O',
  Ū: 'U',
  Ȳ: 'Y',
}

const VOWELS = new Set('aeiouyāēīōūȳ')

/** Remove every macron, and nothing else. */
export function stripMacrons(s: string): string {
  return s.normalize('NFD').replace(COMBINING_MACRON, '').normalize('NFC')
}

export function isVowel(ch: string | undefined): boolean {
  return ch !== undefined && VOWELS.has(ch.toLowerCase())
}

export function isLongVowel(ch: string | undefined): boolean {
  return ch !== undefined && ch in LONG_TO_SHORT
}

export function shortened(ch: string): string {
  return LONG_TO_SHORT[ch] ?? ch
}

export type Comparison = 'exact' | 'macron' | 'wrong'

export interface CompareOptions {
  /** Treat capitals as significant. Off by default. */
  caseSensitive?: boolean
}

/**
 * Compare a learner's answer with the expected form.
 * 'exact'  the same, macrons and all
 * 'macron' the same letters, with a macron missing or misplaced
 * 'wrong'  anything else
 * Whether 'macron' counts as a pass is the caller's decision (strict mode).
 */
export function compare(given: string, expected: string, opts: CompareOptions = {}): Comparison {
  const tidy = (s: string) => {
    const t = s.normalize('NFC').trim().replace(/\s+/g, ' ')
    return opts.caseSensitive ? t : t.toLowerCase()
  }
  const a = tidy(given)
  const b = tidy(expected)
  if (a === b) return 'exact'
  if (stripMacrons(a) === stripMacrons(b)) return 'macron'
  return 'wrong'
}
