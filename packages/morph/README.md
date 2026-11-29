# @tirunculus/morph

The Latin morphology engine for Tirunculus. Pure TypeScript, no runtime dependencies. It runs at build time to check content and in the browser to build tables and mark answers.

## Decline a noun

```ts
import { form, generate } from '@tirunculus/morph'

const miles = { pos: 'noun', parts: ['mīles', 'mīlitis'], cls: 'n3c' } as const
generate(miles) // { 'nom.sg': ['mīles'], 'gen.sg': ['mīlitis'], ... 'abl.pl': ['mīlitibus'] }
form(miles, 'dat.pl') // ['mīlitibus']
```

A cell is a list because some cells have variants: the accusative plural of _hostis_ is `['hostēs', 'hostīs']`. An empty list means the word has no such form.

## What it covers

| Function | Does |
|---|---|
| `generate(lexeme)` | Every form of a noun or adjective, keyed by slot |
| `form(lexeme, slot)` | One cell |
| `syllabify(word)` | `tīrunculus` → `['tī', 'run', 'cu', 'lus']` |
| `stress(word)` | Index of the stressed syllable: `1` |
| `ipa(word)` | `tiːˈrʊŋkʊlʊs` |
| `stripMacrons(text)` | `tīrunculī` → `tirunculi` |
| `compare(given, expected)` | `'exact'`, `'macron'` (right letters, wrong macrons), or `'wrong'` |
| `joinForm(stem, ending)` | Joins the two and applies the vowel-length rules |

Verbs, pronouns, and `analyze` come in Phase 2.

## Slots

- **Nouns:** `case.number`, for example `gen.pl`.
- **Adjectives:** `case.number.gender.degree`, for example `dat.sg.f.pos`. Degrees are `pos`, `comp`, `sup`.
- Cases are `nom`, `gen`, `dat`, `acc`, `abl`, and `voc`. `CASE_ORDER` holds the first five, the order of every table. A locative exists only where a lexeme supplies one as an override (`loc.sg`).

## Classes

| Class | Pattern | Principal parts |
|---|---|---|
| `n1` | First declension | _silva, silvae_ |
| `n2m` | Second declension in _-us, -er, -ir, -ius_ | _tīrunculus, tīrunculī_ |
| `n2n` | Second declension neuter | _verbum, verbī_ |
| `n3c` | Third declension consonant stem, masculine or feminine | _mīles, mīlitis_ |
| `n3n` | Third declension consonant stem, neuter | _nōmen, nōminis_ |
| `n3i` | Third declension i-stem, masculine or feminine | _hostis, hostis_ |
| `n3in` | Third declension i-stem, neuter | _mare, maris_ |
| `n3m` | Third declension mixed i-stem | _urbs, urbis_ |
| `n4m` | Fourth declension in _-us_ | _exercitus, exercitūs_ |
| `n4n` | Fourth declension neuter | _cornū, cornūs_ |
| `n5` | Fifth declension | _diēs, diēī_ |
| `a12` | Adjective, first and second declension | _bonus, bona, bonum_ |
| `a33` | Adjective, third declension, three endings | _ācer, ācris, ācre_ |
| `a32` | Adjective, third declension, two endings | _fortis, forte_ |
| `a31` | Adjective, third declension, one ending | _audāx, audācis_ |

## Irregular words

A lexeme can carry `overrides` (whole cells, keyed by slot) and `lacks` (slots that do not exist; `*` stands for any one part).

```ts
const vis = {
  pos: 'noun', parts: ['vīs', 'vis'], cls: 'n3i',
  lacks: ['gen.sg', 'dat.sg'],
  overrides: { 'acc.sg': 'vim', 'abl.sg': 'vī', 'nom.pl': 'vīrēs' /* ... */ },
}
```

## Tests and fixtures

`pnpm test` from the repository root. The fixtures are in `test/fixtures`:

- `bennett/` holds the model paradigms of Bennett's _New Latin Grammar_, transcribed by script from the Project Gutenberg text (eBook #15665), each with its section number. These are the independent check on the engine.
- `house/` holds the Tirunculus model words that Bennett does not print. They were written out by hand and are for review.
- `phonology.json` holds words with hand-checked syllables, stress, and transcription.

Bennett writes consonantal _i_ as _j_ and marks some short vowels with a breve. The fixtures write _i_ and drop the breve, as the rest of the project does.
