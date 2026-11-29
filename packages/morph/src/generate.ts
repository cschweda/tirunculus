import { declineAdjective } from './adjective'
import { declineNoun } from './noun'
import { DEGREE_ORDER, GENDER_ORDER, GENERATED_CASES, NUMBER_ORDER } from './slots'
import type { Inflectable, Paradigm } from './types'

/** 'gen.pl' is matched by 'gen.pl', '*.pl', and 'gen.*'. */
function matches(pattern: string, slot: string): boolean {
  const want = pattern.split('.')
  const have = slot.split('.')
  return want.length === have.length && want.every((part, i) => part === '*' || part === have[i])
}

function regularForms(lexeme: Inflectable): Paradigm {
  const out: Paradigm = {}
  if (lexeme.pos === 'noun') {
    const noun = declineNoun(lexeme)
    for (const number of NUMBER_ORDER)
      for (const kase of GENERATED_CASES) out[`${kase}.${number}`] = noun[number][kase]
    return out
  }
  if (lexeme.pos === 'adj') {
    const adjective = declineAdjective(lexeme)
    for (const degree of DEGREE_ORDER)
      for (const gender of GENDER_ORDER)
        for (const number of NUMBER_ORDER)
          for (const kase of GENERATED_CASES)
            out[`${kase}.${number}.${gender}.${degree}`] = adjective[degree][gender][number][kase]
    return out
  }
  throw new Error(`The engine cannot inflect a ${lexeme.pos} yet (${lexeme.parts[0] ?? '?'})`)
}

/**
 * Every form of a word, keyed by slot.
 * Noun slots:      'gen.pl'           (case.number)
 * Adjective slots: 'dat.sg.f.pos'     (case.number.gender.degree)
 * Slots the word lacks are absent. Overrides replace or add whole cells.
 */
export function generate(lexeme: Inflectable): Paradigm {
  const paradigm = regularForms(lexeme)
  for (const [slot, forms] of Object.entries(lexeme.overrides ?? {}))
    paradigm[slot] = Array.isArray(forms) ? [...forms] : [forms]
  const lacks = lexeme.lacks ?? []
  return Object.fromEntries(
    Object.entries(paradigm).filter(([slot]) => !lacks.some((pattern) => matches(pattern, slot))),
  )
}

/** One cell. An empty list means the word has no such form. */
export function form(lexeme: Inflectable, slot: string): string[] {
  return generate(lexeme)[slot] ?? []
}
