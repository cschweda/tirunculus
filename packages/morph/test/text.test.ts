import { describe, expect, it } from 'vitest'
import { CASE_ORDER, NUMBER_ORDER, compare, joinForm, stripMacrons } from '../src/index'

describe('house table order (DESIGN 3.1)', () => {
  it('runs nominative, genitive, dative, accusative, ablative', () => {
    expect(CASE_ORDER).toEqual(['nom', 'gen', 'dat', 'acc', 'abl'])
  })
  it('puts singular above plural', () => {
    expect(NUMBER_ORDER).toEqual(['sg', 'pl'])
  })
})

describe('stripMacrons', () => {
  it('removes macrons and nothing else', () => {
    expect(stripMacrons('tīrunculōrum')).toBe('tirunculorum')
    expect(stripMacrons('Rōmae, mīlitēs!')).toBe('Romae, milites!')
  })
  it('handles a macron typed as a combining mark', () => {
    expect(stripMacrons('rēx')).toBe('rex')
  })
})

describe('compare', () => {
  it('is exact when the forms match, macrons and all', () => {
    expect(compare('rēgem', 'rēgem')).toBe('exact')
    expect(compare('  rēgem ', 'rēgem')).toBe('exact')
    expect(compare('rēgem', 'rēgem')).toBe('exact')
  })
  it('reports a difference of macrons only', () => {
    expect(compare('regem', 'rēgem')).toBe('macron')
    expect(compare('rēgēm', 'rēgem')).toBe('macron')
  })
  it('is wrong otherwise', () => {
    expect(compare('rēgis', 'rēgem')).toBe('wrong')
    expect(compare('', 'rēgem')).toBe('wrong')
  })
  it('ignores capitals unless told otherwise', () => {
    expect(compare('Rēgem', 'rēgem')).toBe('exact')
    expect(compare('Rēgem', 'rēgem', { caseSensitive: true })).toBe('wrong')
  })
})

describe('vowel-length rules at the join of stem and ending (DESIGN 8.2)', () => {
  it('shortens a long vowel before final -m, -t, -nt', () => {
    expect(joinForm('portā', 'm')).toBe('portam')
    expect(joinForm('diē', 'm')).toBe('diem')
    expect(joinForm('parā', 't')).toBe('parat')
    expect(joinForm('parā', 'nt')).toBe('parant')
  })
  it('shortens before final -r and -l in words of more than one syllable', () => {
    expect(joinForm('fortiōr', '')).toBe('fortior')
    expect(joinForm('animāl', '')).toBe('animal')
    expect(joinForm('pār', '')).toBe('pār')
    expect(joinForm('sōl', '')).toBe('sōl')
  })
  it('shortens before -nt- and -nd-', () => {
    expect(joinForm('parā', 'ntis')).toBe('parantis')
    expect(joinForm('parā', 'ndus')).toBe('parandus')
  })
  it('shortens before another vowel, unless told the vowel stays long', () => {
    expect(joinForm('rē', 'ī')).toBe('reī')
    expect(joinForm('monē', 'ō')).toBe('moneō')
    expect(joinForm('diē', 'ī', { keepLongBeforeVowel: true })).toBe('diēī')
  })
  it('leaves the inside of the stem alone', () => {
    expect(joinForm('Aenēā', 's')).toBe('Aenēās')
    expect(joinForm('fortiōr', 'is')).toBe('fortiōris')
  })
})
