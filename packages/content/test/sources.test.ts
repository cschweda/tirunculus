import { describe, expect, it } from 'vitest'
import { isSourceId } from '../src/index'

describe('source allowlist', () => {
  it('accepts an allowlisted source', () => {
    expect(isSourceId('bennett')).toBe(true)
    expect(isSourceId('original')).toBe(true)
  })

  it('rejects anything else, including a placeholder', () => {
    expect(isSourceId('wiktionary')).toBe(false)
    expect(isSourceId('TODO-source')).toBe(false)
  })
})
