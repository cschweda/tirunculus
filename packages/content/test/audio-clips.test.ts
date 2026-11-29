import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { VOICES, clipPath } from '@tirunculus/audio'
import { audioTexts } from '../src/index'

const audioRoot = fileURLToPath(new URL('../../../apps/site/public/audio/', import.meta.url))

describe('recordings', () => {
  it('exist for every text the site can play, in every voice', () => {
    const missing: string[] = []
    for (const voice of VOICES)
      for (const text of audioTexts())
        if (!existsSync(audioRoot + clipPath(text, voice.id))) missing.push(`${voice.id}: ${text}`)
    // If this fails, run `pnpm audio` and commit the new clips.
    expect(missing).toEqual([])
  })
})
