// Restored classical pronunciation, computed from the macronized spelling.
// Sounds follow Bennett §3, syllables §4, quantity §5 and §362, accent §6.
//
// Spelling does not always settle the sound (DESIGN 3.5). These are the
// default rules; the per-lexeme override for the exceptions is not built yet.

import { isLongVowel, isVowel } from './text'

interface Segment {
  /** Where the segment sits in the word. */
  start: number
  end: number
  vowel: boolean
  /** A long vowel or a diphthong. */
  long: boolean
  /** One sound, or two for a double consonant: x is k + s, consonantal i between vowels is j + j. */
  sounds: string[]
  /** A double consonant makes the syllable before it long (Bennett §5.B.1, §362.5). */
  double: boolean
}

const VOWEL_SOUNDS: Record<string, string> = {
  a: 'a',
  ā: 'aː',
  e: 'ɛ',
  ē: 'eː',
  i: 'ɪ',
  ī: 'iː',
  o: 'ɔ',
  ō: 'oː',
  u: 'ʊ',
  ū: 'uː',
  y: 'ʏ',
  ȳ: 'yː',
}

const DIPHTHONG_SOUNDS: Record<string, string> = {
  ae: 'ae̯',
  au: 'au̯',
  oe: 'oe̯',
  ei: 'ɛi̯',
  eu: 'ɛu̯',
  ui: 'ʊi̯',
}

const CONSONANT_SOUNDS: Record<string, string> = {
  b: 'b',
  c: 'k',
  d: 'd',
  f: 'f',
  g: 'ɡ',
  h: 'h',
  k: 'k',
  l: 'l',
  m: 'm',
  n: 'n',
  p: 'p',
  r: 'r',
  s: 's',
  t: 't',
  v: 'w',
  z: 'z',
}

const MUTES = new Set(['p', 'b', 't', 'd', 'c', 'g', 'ph', 'th', 'ch'])
const LIQUIDS = new Set(['l', 'r'])

/** ae, au, oe are always diphthongs. The rest are diphthongs only in these words (Bennett §3.2). */
const EU_WORDS = /^(?:seu|neu|heu|ceu|neut(?:er|r[a-zāēīōū]*))$/
const UI_WORDS = /^(?:cui|huic|hui)$/
const EI_WORDS = /^(?:ei|hei|dein|deinde|deinceps)$/

/** su sounds as sw in suādeō, suāvis, suēscō and their relatives (Bennett §3.3). */
const SU_AS_SW = /^su(?:ād|ās|āv|ēsc|ēt|ēv)/

function segments(word: string): Segment[] {
  const w = word.normalize('NFC').toLowerCase()
  const out: Segment[] = []
  const push = (
    start: number,
    end: number,
    vowel: boolean,
    long: boolean,
    sounds: string[],
    double = false,
  ) => out.push({ start, end, vowel, long, sounds, double })

  let i = 0
  while (i < w.length) {
    const ch = w[i]!
    const next = w[i + 1]
    const two = ch + (next ?? '')
    const afterVowel = out.at(-1)?.vowel === true

    if (isVowel(ch)) {
      // Consonantal i: at the start of a word before a vowel, and between vowels.
      if (ch === 'i' && isVowel(next) && (out.length === 0 || afterVowel)) {
        if (afterVowel) push(i, i + 1, false, false, ['j', 'j'], true)
        else push(i, i + 1, false, false, ['j'])
        i += 1
        continue
      }
      const diphthong =
        two === 'ae' ||
        two === 'au' ||
        two === 'oe' ||
        (two === 'eu' && EU_WORDS.test(w)) ||
        (two === 'ui' && UI_WORDS.test(w)) ||
        (two === 'ei' && EI_WORDS.test(w))
      if (diphthong) {
        push(i, i + 2, true, true, [DIPHTHONG_SOUNDS[two]!])
        i += 2
        continue
      }
      push(i, i + 1, true, isLongVowel(ch), [VOWEL_SOUNDS[ch]!])
      i += 1
      continue
    }

    if (two === 'qu') {
      push(i, i + 2, false, false, ['kʷ'])
      i += 2
    } else if (two === 'gu' && w[i - 1] === 'n' && isVowel(w[i + 2])) {
      push(i, i + 2, false, false, ['ɡʷ'])
      i += 2
    } else if (two === 'su' && SU_AS_SW.test(w.slice(i))) {
      push(i, i + 2, false, false, ['sw'])
      i += 2
    } else if (two === 'ch' || two === 'ph' || two === 'th') {
      push(i, i + 2, false, false, [CONSONANT_SOUNDS[ch]! + 'ʰ'])
      i += 2
    } else if (ch === 'x') {
      push(i, i + 1, false, false, ['k', 's'], true)
      i += 1
    } else {
      let sound = CONSONANT_SOUNDS[ch] ?? ch
      // n before c, g, qu, x is the ng of "sing"; bs and bt are ps and pt (Bennett §3.3).
      if (ch === 'n' && next !== undefined && 'cgqx'.includes(next)) sound = 'ŋ'
      if (ch === 'b' && (next === 's' || next === 't')) sound = 'p'
      push(i, i + 1, false, false, [sound], ch === 'z')
      i += 1
    }
  }
  return out
}

interface Syllable {
  segments: Segment[]
  heavy: boolean
}

function letters(word: string, seg: Segment): string {
  return word.slice(seg.start, seg.end).toLowerCase()
}

/** Divide into syllables by Bennett §4. */
function syllables(word: string): Syllable[] {
  const w = word.normalize('NFC')
  const segs = segments(w)
  const vowelAt = segs.flatMap((s, i) => (s.vowel ? [i] : []))
  if (vowelAt.length === 0) return [{ segments: segs, heavy: false }]

  // starts[k] is the index of the first segment of syllable k.
  const starts = [0]
  for (let v = 1; v < vowelAt.length; v++) {
    const from = vowelAt[v - 1]! + 1
    const to = vowelAt[v]!
    const cluster = segs.slice(from, to)
    let goLeft: number
    if (cluster.length === 0) goLeft = 0
    else if (cluster.length === 1)
      // A single consonant joins the following vowel (§4.1); x joins the preceding one (§4.5).
      goLeft = letters(w, cluster[0]!) === 'x' ? 1 : 0
    else if (
      cluster.length === 2 &&
      MUTES.has(letters(w, cluster[0]!)) &&
      LIQUIDS.has(letters(w, cluster[1]!))
    )
      // A mute followed by l or r: both join the following vowel (§4.4).
      goLeft = 0
    // Otherwise the first consonant joins the preceding vowel (§4.2, §4.3).
    else goLeft = 1
    starts.push(from + goLeft)
  }

  return starts.map((start, k) => {
    const end = starts[k + 1] ?? segs.length
    const own = segs.slice(start, end)
    const nucleus = own.find((s) => s.vowel)
    const closed = own.at(-1)?.vowel === false
    const beforeDouble = segs[end]?.double === true
    return { segments: own, heavy: nucleus?.long === true || closed || beforeDouble }
  })
}

/** tīrunculus -> ['tī', 'run', 'cu', 'lus'] */
export function syllabify(word: string): string[] {
  const w = word.normalize('NFC')
  return syllables(w).map((s) => w.slice(s.segments[0]!.start, s.segments.at(-1)!.end))
}

function stressOf(syls: Syllable[]): number {
  if (syls.length <= 2) return 0
  return syls.at(-2)!.heavy ? syls.length - 2 : syls.length - 3
}

/**
 * The index of the stressed syllable (Bennett §6): the second-to-last if it
 * is long, otherwise the third-to-last. Enclitics (-que, -ne, -ve) are not
 * handled here; pass the word without them.
 */
export function stress(word: string): number {
  return stressOf(syllables(word))
}

/** tīrunculus -> 'tiːˈrʊŋkʊlʊs'. The stress mark stands before the stressed syllable. */
export function ipa(word: string): string {
  const syls = syllables(word)
  const stressed = stressOf(syls)
  // A double consonant between vowels is shared: its first sound closes one
  // syllable and its second opens the next (ax-is is [ak.sis]).
  const parts = syls.map((s) => s.segments.flatMap((seg) => seg.sounds))
  for (let k = 0; k < syls.length - 1; k++) {
    const lastOfThis = syls[k]!.segments.at(-1)!
    const firstOfNext = syls[k + 1]!.segments[0]!
    if (lastOfThis.double && firstOfNext.vowel) parts[k + 1]!.unshift(parts[k]!.pop()!)
    else if (firstOfNext.double && lastOfThis.vowel) parts[k]!.push(parts[k + 1]!.shift()!)
  }
  return parts.map((sounds, k) => (k === stressed ? 'ˈ' : '') + sounds.join('')).join('')
}
