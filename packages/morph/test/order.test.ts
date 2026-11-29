import { describe, expect, it } from 'vitest'
import { CASE_ORDER, NUMBER_ORDER } from '../src/index'

describe('house table order', () => {
  it('runs nominative, genitive, dative, accusative, ablative', () => {
    expect(CASE_ORDER).toEqual(['nom', 'gen', 'dat', 'acc', 'abl'])
  })

  it('puts singular above plural', () => {
    expect(NUMBER_ORDER).toEqual(['sg', 'pl'])
  })
})
