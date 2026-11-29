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

/**
 * The cases the engine generates for every noun and adjective: the five of
 * the house table, then the vocative. A table shows the vocative only where
 * it differs from the nominative. The locative exists only by override.
 */
export const GENERATED_CASES = [...CASE_ORDER, 'voc'] as const

export type GeneratedCase = (typeof GENERATED_CASES)[number]

export const GENDER_ORDER = ['m', 'f', 'n'] as const

export type AdjectiveGender = (typeof GENDER_ORDER)[number]

export const DEGREE_ORDER = ['pos', 'comp', 'sup'] as const

export type Degree = (typeof DEGREE_ORDER)[number]

/** One number of one word: the forms of each case, with variants. */
export type CaseForms = Record<GeneratedCase, string[]>

/** Both numbers of one word. */
export type Declined = Record<GrammaticalNumber, CaseForms>
