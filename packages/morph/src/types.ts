// Data shapes from docs/DESIGN.md section 6.

export type Pos = 'noun' | 'adj' | 'verb' | 'pron' | 'adv' | 'prep' | 'conj' | 'interj' | 'num'

export type Gender = 'm' | 'f' | 'n' | 'c'

export interface SourceRef {
  id: 'bennett' | 'dooge' | 'lewis-el' | 'lodge' | 'ancient' | 'original'
  /** '§23', 'Lesson XII', 'p. 412', 'Cic. Off. 1.22' */
  loc?: string
  /** For 'ancient': the public-domain edition used. */
  edition?: string
  /** For 'original': the author. */
  by?: string
}

/** What the engine needs in order to inflect a word. Every Lexeme is one. */
export interface Inflectable {
  pos: Pos
  /** Noun: nominative and genitive. Adjective: its dictionary forms. Macronized. */
  parts: string[]
  /** Inflection class: 'n1', 'n3c', 'a12', ... See NOUN_CLASSES and ADJECTIVE_CLASSES. */
  cls: string
  gender?: Gender
  /** Irregular forms, keyed by slot. A slot that exists only here (a locative) is added. */
  overrides?: Record<string, string | string[]>
  /** Slots that do not exist. '*' stands for any one part: '*.pl' is every plural. */
  lacks?: string[]
}

export interface Lexeme extends Inflectable {
  id: string
  /** Macronized dictionary headword. */
  lemma: string
  gloss: string[]
  /** The chapter that introduces the word. */
  chapter: number
  /** Frequency rank. */
  rank?: number
  /** Pronunciation override where spelling is ambiguous (DESIGN 3.5). Shape not yet settled. */
  pron?: string
  notes?: string
  /** Origin of the quantities and principal parts. */
  source: SourceRef
}

/** One cell of a paradigm: a lexeme and a slot such as 'gen.pl' or 'dat.sg.f.pos'. */
export interface Parse {
  lexeme: string
  slot: string
}

/** Every form of a word, keyed by slot. A cell holds more than one form where variants exist. */
export type Paradigm = Record<string, string[]>
