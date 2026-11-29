export type { Inflectable, Lexeme, Paradigm, Parse, Pos, Gender, SourceRef } from './types'
export {
  CASE_ORDER,
  NUMBER_ORDER,
  GENERATED_CASES,
  GENDER_ORDER,
  DEGREE_ORDER,
  type Case,
  type GrammaticalNumber,
  type GeneratedCase,
  type AdjectiveGender,
  type Degree,
} from './slots'
export { generate, form } from './generate'
export { NOUN_CLASSES, type NounClass } from './noun'
export { ADJECTIVE_CLASSES, type AdjectiveClass } from './adjective'
export { joinForm, type JoinOptions } from './vowels'
export { stripMacrons, compare, type Comparison, type CompareOptions } from './text'
export { syllabify, stress, ipa } from './phonology'
