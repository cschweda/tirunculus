import { describe, expect, it } from 'vitest'
import { form, generate, type Inflectable } from '../src/index'
import { expectedSlots, load, type ParadigmFixture } from './helpers'

/** Every cell the fixture lists must be exactly what the engine produces. */
function check(fixture: ParadigmFixture) {
  const expected = expectedSlots(fixture)
  const actual: Record<string, string[]> = {}
  for (const slot of Object.keys(expected)) actual[slot] = form(fixture.lexeme, slot).slice().sort()
  expect(actual).toEqual(expected)
}

const sets = [
  ["Bennett's nouns", 'bennett/nouns'],
  ["Bennett's adjectives", 'bennett/adjectives'],
  ['House model nouns', 'house/nouns'],
  ['House model adjectives', 'house/adjectives'],
] as const

for (const [title, file] of sets) {
  describe(title, () => {
    const fixtures = load<ParadigmFixture[]>(file)
    it.each(fixtures.map((f) => [f.id, f.source.loc ?? f.source.id, f] as const))(
      '%s (%s)',
      (_id, _loc, fixture) => check(fixture),
    )
  })
}

describe("Bennett's regular comparison (§71)", () => {
  const rows = load<{ lexeme: Inflectable; comp: string; sup: string }[]>('bennett/comparison')
  it.each(rows.map((r) => [r.lexeme.parts[0], r] as const))('%s', (_lemma, row) => {
    expect(form(row.lexeme, 'nom.sg.m.comp')).toEqual([row.comp])
    expect(form(row.lexeme, 'nom.sg.m.sup')).toEqual([row.sup])
  })
})

describe('the paradigm as a whole', () => {
  const porta: Inflectable = { pos: 'noun', parts: ['porta', 'portae'], cls: 'n1', gender: 'f' }
  const bonus: Inflectable = { pos: 'adj', parts: ['bonus', 'bona', 'bonum'], cls: 'a12' }

  it('gives a noun six cases in two numbers', () => {
    expect(Object.keys(generate(porta))).toHaveLength(12)
  })

  it('gives an adjective six cases, two numbers, three genders, three degrees', () => {
    expect(Object.keys(generate(bonus))).toHaveLength(108)
  })

  it('leaves out the slots a word lacks', () => {
    const vis: Inflectable = { pos: 'noun', parts: ['vīs', 'vis'], cls: 'n3i', lacks: ['gen.sg'] }
    expect(form(vis, 'gen.sg')).toEqual([])
    expect('gen.sg' in generate(vis)).toBe(false)
  })

  it('lets a wildcard drop a whole number', () => {
    const iuppiter: Inflectable = {
      pos: 'noun',
      parts: ['Iuppiter', 'Iovis'],
      cls: 'n3c',
      lacks: ['*.pl'],
    }
    expect(Object.keys(generate(iuppiter))).toHaveLength(6)
  })

  it('adds a slot that exists only by override, such as a locative', () => {
    const roma: Inflectable = {
      pos: 'noun',
      parts: ['Rōma', 'Rōmae'],
      cls: 'n1',
      overrides: { 'loc.sg': 'Rōmae' },
    }
    expect(form(roma, 'loc.sg')).toEqual(['Rōmae'])
  })

  it('gives fīlius its vocative in -ī (Bennett §25.3)', () => {
    const filius: Inflectable = { pos: 'noun', parts: ['fīlius', 'fīliī'], cls: 'n2m' }
    expect(form(filius, 'voc.sg')).toEqual(['fīlī'])
  })

  it('declines an adjective in -ius regularly (Bennett §63.1)', () => {
    const eximius: Inflectable = { pos: 'adj', parts: ['eximius', 'eximia', 'eximium'], cls: 'a12' }
    expect(form(eximius, 'gen.sg.m.pos')).toEqual(['eximiī'])
    expect(form(eximius, 'voc.sg.m.pos')).toEqual(['eximie'])
  })

  it('rejects principal parts that do not fit the class', () => {
    expect(() => generate({ pos: 'noun', parts: ['mīles', 'mīlitī'], cls: 'n3c' })).toThrow(
      /mīlitī/,
    )
    expect(() => generate({ pos: 'noun', parts: ['mīles'], cls: 'n3c' })).toThrow()
    expect(() => generate({ pos: 'noun', parts: ['porta', 'portae'], cls: 'n9' })).toThrow(/n9/)
  })

  it('does not decline what it has not been taught yet', () => {
    expect(() =>
      generate({ pos: 'verb', parts: ['parō', 'parāre', 'parāvī', 'parātum'], cls: 'v1' }),
    ).toThrow(/verb/)
  })
})
