/**
 * The order of cases in every declension table (docs/DESIGN.md section 3.1).
 * Tables, drills, and fixtures take their row order from this constant and
 * from nowhere else.
 */
export const CASE_ORDER = ['nom', 'gen', 'dat', 'acc', 'abl'] as const

export type Case = (typeof CASE_ORDER)[number]

/** Singular above plural. */
export const NUMBER_ORDER = ['sg', 'pl'] as const

export type GrammaticalNumber = (typeof NUMBER_ORDER)[number]
