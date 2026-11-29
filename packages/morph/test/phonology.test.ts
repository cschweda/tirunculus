import { describe, expect, it } from 'vitest'
import { ipa, stress, syllabify } from '../src/index'
import { load } from './helpers'

interface Row {
  word: string
  syllables: string[]
  stress: number
  ipa: string
}

const rows = load<Row[]>('phonology')

describe('restored classical pronunciation (Bennett §§3–6)', () => {
  it('has at least thirty hand-checked words', () => {
    expect(rows.length).toBeGreaterThanOrEqual(30)
  })
  it.each(rows.map((r) => [r.word, r] as const))('%s', (_word, row) => {
    expect(syllabify(row.word)).toEqual(row.syllables)
    expect(stress(row.word)).toBe(row.stress)
    expect(ipa(row.word)).toBe(row.ipa)
  })
})
