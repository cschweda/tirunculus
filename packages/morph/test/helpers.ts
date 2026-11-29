import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Inflectable } from '../src/index'

export interface ParadigmFixture {
  id: string
  source: { id: string; loc?: string; by?: string }
  lexeme: Inflectable
  forms: unknown
  note?: string
  unsure?: string[]
}

export function load<T>(name: string): T {
  const path = fileURLToPath(new URL(`./fixtures/${name}.json`, import.meta.url))
  return JSON.parse(readFileSync(path, 'utf8')) as T
}

type Cell = string | string[]

/** A cell is a form, a list of variant forms, or variants written "a/b". */
function variants(cell: Cell): string[] {
  return (Array.isArray(cell) ? cell : cell.split('/')).slice().sort()
}

/**
 * Flatten a fixture, which is keyed by case name, into engine slots.
 * Nouns:      forms.sg.nom           -> 'nom.sg'
 * Adjectives: forms.pos.sg.nom.m     -> 'nom.sg.m.pos'
 *             (or "m f n" in one string, masculine first)
 */
export function expectedSlots(fixture: ParadigmFixture): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  if (fixture.lexeme.pos === 'noun') {
    const forms = fixture.forms as Record<string, Record<string, Cell>>
    for (const [number, cases] of Object.entries(forms))
      for (const [kase, cell] of Object.entries(cases)) out[`${kase}.${number}`] = variants(cell)
    return out
  }
  const forms = fixture.forms as Record<
    string,
    Record<string, Record<string, string | Record<string, Cell>>>
  >
  for (const [degree, numbers] of Object.entries(forms))
    for (const [number, cases] of Object.entries(numbers))
      for (const [kase, row] of Object.entries(cases)) {
        const byGender =
          typeof row === 'string'
            ? Object.fromEntries(row.split(' ').map((cell, i) => ['mfn'[i]!, cell]))
            : row
        for (const [gender, cell] of Object.entries(byGender))
          out[`${kase}.${number}.${gender}.${degree}`] = variants(cell)
      }
  return out
}
