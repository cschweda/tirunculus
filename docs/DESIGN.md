# Tirunculus — Design Document

**Domain:** tirunculus.com
**Tagline:** Latin for the raw recruit.
**Author:** Christopher Schweda (GitHub: cschweda)
**Status:** Draft 5, 29 November 2026 (audio is made by a free, open-source speech model run locally; Isabella is the default voice)
**Repository:** <https://github.com/cschweda/tirunculus>
**Companion:** `docs/KICKOFF.md` (the Claude Code kickoff prompt)

*tīrunculus, -ī, m.* A raw recruit; a beginner. Diminutive of *tīrō*, a new soldier.

---

## 1. What this is

Tirunculus is a web app that teaches and drills classical Latin the grammar-first way: learn a paradigm, drill it until it is automatic, then read real Roman sentences that use it. It is a 50-chapter course with a drill engine behind it.

It is for two kinds of people:

- **Returners.** People who learned Latin once from a grammar-first textbook and want it back.
- **Recruits.** Self-taught beginners who like tables, rules, and visible progress.

### Goals

1. A complete beginner's course in 50 chapters, each unlocking a small amount of grammar and about 25 words.
2. Drills that generate themselves from data: any word in the lexicon can be declined, conjugated, parsed, and quizzed.
3. Declension tables in one fixed arrangement, always: cases down the first column in the order **Nominative, Genitive, Dative, Accusative, Ablative**, one column per word, singular above plural.
4. Real Latin early. Every chapter ends with sentences from ancient authors that use only what has been taught.
5. Every item of content traceable to a public-domain source or to original writing.
6. Every Latin word can be heard. Click any word, or right-click it and choose **Play this**, for a clear recording in classical pronunciation. The default voice is a clear, feminine British one, and Settings offers others. Select a whole sentence and it is spoken as a sentence. Getting the sound of classical Latin right is a first-rank goal of the project, on a level with getting the forms right.
7. Every chapter ends with a proficiency test. Passing it marks the chapter complete with a green check on the course map.
8. Needs no account and meets WCAG 2.2 AA. Everything except audio works offline.

### Non-goals (version 1)

- No accounts, no server, no database.
- No human recordings. Version 1 plays words and sentences synthesized ahead of time (section 9).
- No free-form translation grading by AI. Translation is self-graded against a model answer.
- No medieval or church Latin. Classical vocabulary and classical pronunciation only.
- No mobile apps. The site is responsive and installable as a PWA later.

---

## 2. Clean-source policy

Tirunculus is an independent work. It follows the traditional American grammar-first method, which long predates any textbook still in copyright. This section is the rule set that keeps it independent. It applies to human and AI contributors equally.

### 2.1 Rules

1. **Never consult in-copyright Latin textbooks** while working on this project. That includes Wheelock's Latin in any edition, its workbook and reader, and any deck, list, or site derived from it. The same goes for every other modern course.
2. **Never ask an AI model to reproduce, imitate, or recall** the chapter order, vocabulary lists, sentences, or explanations of any in-copyright textbook. Prompts describe *our* chapter spec only.
3. **Every content record carries a `source`.** No source, no merge. The build fails on a record without one.
4. **Only sources on the allowlist (2.2) may be copied or adapted.** Adding a source means adding it to `docs/SOURCES.md` first, with its publication date and where the copy came from.
5. **Explanations are written fresh**, from the author's own understanding and the allowlisted grammars.
6. **Vocabulary is chosen from an allowlisted frequency source**, not from memory of any course.
7. **The chapter sequence is derived from the principles in section 5.1.** Changes to the sequence are recorded with their reason in `docs/SEQUENCE-LOG.md`.

### 2.2 Source allowlist

| ID | Work | Date | Use | Notes |
|---|---|---|---|---|
| `bennett` | Charles E. Bennett, *New Latin Grammar* | 1895; 3rd ed. 1918 | Reference grammar, paradigm test fixtures, attributed syntax examples | Project Gutenberg eBook #15665. Strip the Gutenberg header and licence before reuse. |
| `dooge` | Benjamin L. D'Ooge, *Latin for Beginners* | 1911 | Model for lesson design and exercises; sentences may be adapted | Project Gutenberg eBook #18251. Prints cases in our order. |
| `lewis-el` | Charlton T. Lewis, *An Elementary Latin Dictionary* | 1890 | Vowel quantities, principal parts, glossing reference | Work from page scans unless a digital text's licence is confirmed compatible. |
| `lodge` | Gonzalez Lodge, *The Vocabulary of High School Latin* | 1907 | Frequency ranking for vocabulary selection | **To verify:** locate a scan and confirm the date before relying on it. |
| `ancient` | Classical authors, from public-domain editions | Antiquity | Reading sentences | Cite author, work, and passage. Record the edition used. |
| `original` | Written for Tirunculus | 2026– | Explanations, glosses, drill sentences, translations | Record the author's name. |

United States rule of thumb for 2026: published before 1 January 1931.

### 2.3 Explicitly not sources

- **Wiktionary.** Openly licensed but share-alike. Use it only to spot-check a macron, never as the origin of a record.
- **Digital corpora and word lists with Creative Commons or unclear terms.** Not used unless added to the allowlist with the licence recorded and the consequences accepted.
- **AI output presented as fact.** A model may draft a sentence to our spec. A human or the morphology engine verifies every form, and the record's source is `original`.

### 2.4 Naming and wording

- Public copy describes the tradition: "a grammar-first Latin course built on classical authors."
- Other textbooks are named at most once, on the About page, descriptively: "If you learned from a grammar-first book such as Wheelock's Latin, the tables here will look familiar."
- No other publisher's name, cover, or logo appears in branding, titles, or metadata.
- The About page carries a plain statement: "Tirunculus is an independent project and is not affiliated with any textbook or publisher."

### 2.5 Before launch

Book one hour with an intellectual-property attorney. Bring `docs/SOURCES.md`, `docs/SEQUENCE-LOG.md`, and this section. The two questions are the chapter sequence and the About-page wording.

---

## 3. Conventions

These are fixed across the engine, the content, and the interface.

### 3.1 Declension tables

Every declension table in the app uses one arrangement: reference tables, drills, the teaser page, all of them.

1. **Case names run down the first column.**
2. **Each word gets its own column** to the right, headed by its dictionary form, meaning, and stem.
3. **The singular block sits above the plural block**, with the same case order in each.
4. **A final column may list the bare endings.**

Case order within each block:

| # | Case | Abbreviation |
|---|---|---|
| 1 | Nominative | Nom. |
| 2 | Genitive | Gen. |
| 3 | Dative | Dat. |
| 4 | Accusative | Acc. |
| 5 | Ablative | Abl. |

A worked example, as the chapter 11 reference table would show it:

| | *rēx,* m. king | *mīles,* m. soldier | *virtūs,* f. courage | Endings |
|---|---|---|---|---|
| Stem | rēg- | mīlit- | virtūt- | |
| **Singular** | | | | |
| Nom. | rēx | mīles | virtūs | — |
| Gen. | rēgis | mīlitis | virtūtis | -is |
| Dat. | rēgī | mīlitī | virtūtī | -ī |
| Acc. | rēgem | mīlitem | virtūtem | -em |
| Abl. | rēge | mīlite | virtūte | -e |
| **Plural** | | | | |
| Nom. | rēgēs | mīlitēs | virtūtēs | -ēs |
| Gen. | rēgum | mīlitum | virtūtum | -um |
| Dat. | rēgibus | mīlitibus | virtūtibus | -ibus |
| Acc. | rēgēs | mīlitēs | virtūtēs | -ēs |
| Abl. | rēgibus | mīlitibus | virtūtibus | -ibus |

Further rules:

- **A single word** (the Tables browser, a one-word drill) is the same table with one word column.
- **Adjectives** use the same arrangement with masculine, feminine, and neuter as the three columns.
- **Vocative** is added as a sixth row in a block only where it differs from the nominative (for example *tīruncule*). Otherwise a footnote says "Vocative as nominative."
- **Locative** is shown only for the words that have one.
- This is the arrangement Bennett prints: cases at the left, model words side by side with their stems, singular over plural, and a column of terminations. It is the traditional layout, not any one textbook's.
- The case order lives in one constant, `CASE_ORDER`. Bennett prints the vocative between accusative and ablative, so fixtures transcribed from Bennett are keyed by case name and never by row position.

### 3.2 Conjugation tables

- Persons run 1st, 2nd, 3rd, singular in the left column and plural in the right.
- Tenses run present, imperfect, future, perfect, pluperfect, future perfect.
- Indicative before subjunctive, active before passive.
- Verbs are listed with four principal parts: *dūcō, dūcere, dūxī, ductum*.

### 3.3 Dictionary forms

| Part of speech | Listed as | Example |
|---|---|---|
| Noun | Nominative, genitive, gender | *mīles, mīlitis,* m. |
| Adjective | Masculine, feminine, neuter | *bonus, bona, bonum* |
| Verb | Four principal parts | *parō, parāre, parāvī, parātum* |
| Preposition | Form and case governed | *cum* + abl. |

### 3.4 Spelling

- **Macrons are always stored** on long vowels, including hidden quantities where the sources agree.
- **Input is macron-lenient by default.** *tirunculi* is accepted for *tīrunculī* and the correct form is shown. A strict mode requires macrons.
- Consonantal *i* is written *i* (no *j*). *u* and *v* are distinguished.
- Sentences begin with a capital. Proper names are capitalized.

### 3.5 Pronunciation

Restored classical pronunciation, following Bennett §§1–6. The engine computes three things from the macronized spelling:

1. **Syllables:** tī · run · cu · lus
2. **Stress:** on the second-to-last syllable if it is long, otherwise the third-to-last. tī · **RUN** · cu · lus
3. **Phonetic transcription:** [tiːˈrʊŋkʊlʊs]

No pronouncing dictionary is needed. The macronized lexicon is the pronunciation data. The same transcription drives the audio clips (section 9).

Spelling does not always settle the sound, so the engine has default rules and a per-lexeme override for the exceptions (the `pron` field in 6.1):

- ***i* as consonant or vowel.** Consonantal at the start of a word before a vowel (*iam*) and between vowels, where it is doubled in sound (*maior*, *eius*). Exceptions need the override: *iēns*, Greek names, and compounds such as *coniungō*.
- ***u* after *s*, *g*, and *q*.** *qu* is always one consonant. *su* and *gu* vary: *suādeō* against *suus*, *lingua* against *arguō*.
- ***ui* and *eu*.** Diphthongs in a few words (*cui*, *huic*, *seu*), two syllables in most (*meus*, *fuit*).
- **Compounds** divide at the prefix (*ab-rumpō*), which changes the syllables.

### 3.6 Model words

Each inflection class has one model word that appears in its reference table. These are our own choices, with a recruit's-life theme. Any regular word would do.

| Class | Model | Meaning |
|---|---|---|
| 1st declension | *silva, silvae,* f. | forest |
| 2nd declension, masculine | *tīrunculus, tīrunculī,* m. | recruit |
| 2nd declension, *-er* | *puer, puerī,* m. and *ager, agrī,* m. | boy; field |
| 2nd declension, neuter | *verbum, verbī,* n. | word |
| 3rd declension, consonant stem | *mīles, mīlitis,* m. | soldier |
| 3rd declension, neuter | *nōmen, nōminis,* n. | name |
| 3rd declension, i-stem | *hostis, hostis,* m. | enemy |
| 3rd declension, neuter i-stem | *mare, maris,* n. | sea |
| 4th declension | *exercitus, exercitūs,* m. | army |
| 4th declension, neuter | *cornū, cornūs,* n. | horn; wing of an army |
| 2nd declension, *-ius* and *-ium* | *gladius, gladiī,* m. and *praesidium, praesidiī,* n. | sword; garrison |
| 3rd declension, mixed i-stem | *urbs, urbis,* f. | city |
| 5th declension | *diēs, diēī,* m. and *rēs, reī,* f. | day; thing |
| Adjective, 1st and 2nd declension | *bonus, bona, bonum* | good |
| Adjective, 1st and 2nd declension, *-er* | *līber, lībera, līberum* and *pulcher, pulchra, pulchrum* | free; beautiful |
| Adjective, 3rd declension, three endings | *ācer, ācris, ācre* | keen, fierce |
| Adjective, 3rd declension, two endings | *fortis, forte* | brave |
| Adjective, 3rd declension, one ending | *audāx, audācis* | bold |
| Regular comparison | *fortis, fortior, fortissimus* | brave, braver, bravest |
| 1st conjugation | *parō, parāre, parāvī, parātum* | prepare |
| 2nd conjugation | *exerceō, exercēre, exercuī, exercitum* | train, drill |
| 3rd conjugation | *dūcō, dūcere, dūxī, ductum* | lead |
| 3rd conjugation, *-iō* | *capiō, capere, cēpī, captum* | take |
| 4th conjugation | *mūniō, mūnīre, mūnīvī, mūnītum* | fortify |

---

## 4. Architecture

One pnpm workspace, three packages. Everything compiles to a static site.

```
tirunculus/
├─ packages/
│  ├─ morph/        Pure TypeScript. Generates and analyses Latin forms. No dependencies.
│  └─ content/      YAML source of truth. Validator and compiler to JSON.
├─ apps/
│  └─ site/         Nuxt 4 + Nuxt UI. Statically generated. Deployed to Netlify.
├─ tools/
│  └─ audio/        Build-time script that synthesizes one clip per distinct pronunciation.
├─ docs/            DESIGN.md, KICKOFF.md, SOURCES.md, SEQUENCE-LOG.md
├─ ui/              Static HTML mockups and screenshots (visual reference only)
├─ brand/           og-image and brand assets
├─ README.md
├─ LICENSE          MIT
├─ .gitignore
└─ .nvmrc           Node 24
```

### 4.1 Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | Nuxt 4, Nuxt UI v4 | House default |
| Language | TypeScript, strict | The engine is all types and tables |
| Package manager | pnpm workspaces | House default |
| Rendering | `nuxt generate` (fully static) | No server needed; every page is known at build time |
| Hosting | Netlify | Static output; no functions required |
| Progress storage | `localStorage` for completed chapters; IndexedDB for the review schedule | No account; works offline |
| Spaced repetition | FSRS algorithm via a small library | Better scheduling than fixed intervals. Verify the library's licence before adding it. |
| Audio | Clips synthesized at build time and served from object storage behind a CDN | Too many files for the repository or the Netlify deploy (section 9.6) |
| Tests | Vitest (unit), Playwright with axe (end-to-end and accessibility) | |
| Node | 24, pinned in `.nvmrc` | |

Nuxt on Netlify fits the site itself without caveats. **The one thing that does not belong on Netlify is the audio library:** tens of thousands of small files, a few hundred megabytes in all. Those live on object storage with a CDN in front, at a subdomain such as `audio.tirunculus.com`. Nothing needs a long-running process or a serverless function.

### 4.2 Data flow

```
YAML (packages/content/src)
   │  validate: schema, sources, chapter rule, forms checked by morph
   ▼
JSON bundles (one per chapter, plus lexicon and index)
   │  imported at build time
   ▼
Nuxt static pages  ──►  browser  ──►  localStorage (completion), IndexedDB (review schedule)
                           │
                           ├─ morph runs in the browser to build tables and check answers
                           └─ audio clips fetched on demand from the CDN, addressed by pronunciation

Every form of every lexeme  ──►  tools/audio  ──►  speech engine  ──►  clips on object storage
```

The morphology engine runs in two places: at build time to validate content, and in the browser to generate tables and grade answers. It must stay small and dependency-free.

---

## 5. The course

### 5.1 Sequencing principles

The chapter order comes from these rules, in priority order.

1. **A sentence on day one.** Start with nouns and *est*, because "X is Y" needs no verb paradigm. D'Ooge opens the same way.
2. **One new paradigm family per chapter.** Never a new declension and a new conjugation together.
3. **Alternate nouns and verbs** so neither side gets far ahead.
4. **Each case arrives with its commonest use**, and further uses are added later.
5. **Present system before perfect system. Active before passive. Indicative before subjunctive.**
6. **High-frequency irregulars early** (*sum*, *possum*), rare ones late.
7. **Every fifth chapter is a muster:** no new grammar or words, only review and longer reading.
8. **A construction is taught when enough real sentences need it** to fill the chapter's reading section.

Fifty chapters therefore make ten parts of five: four chapters of new material and one muster.

### 5.2 The chapter rule

A sentence may appear in chapter *N* only if:

- every word in it was introduced in chapter *N* or earlier, **or** is glossed in place (at most two glossed words per sentence, and never in a drill that asks the learner to produce Latin); and
- every grammatical feature in it was unlocked in chapter *N* or earlier.

The validator enforces this at build time. A sentence that breaks the rule fails the build with the offending word or feature named.

### 5.3 Draft chapter map

This draft was written from the principles above, with Bennett and D'Ooge as the only models. It was not checked against any modern textbook. Treat it as a first proposal and log changes in `docs/SEQUENCE-LOG.md`.

Each part carries an optional rank, a light way to mark progress.

**Part I — First sentences** · rank: *Tīrunculus*

| Ch. | New material |
|---|---|
| 1 | Sounds, syllables, and stress. Reading aloud. *est* and *sunt*. |
| 2 | First declension. The five cases named. Nominative as subject and predicate; genitive of possession. |
| 3 | Present active of the 1st and 2nd conjugations. Accusative as direct object. |
| 4 | Second declension masculine. Dative as indirect object. |
| 5 | **Muster I** |

**Part II — Describing and placing** · rank: *Tīrō*

| Ch. | New material |
|---|---|
| 6 | Second declension neuter. Adjectives of the 1st and 2nd declensions; agreement. |
| 7 | *sum* in the present, imperfect, and future. Ablative and accusative with prepositions. |
| 8 | Imperfect and future active of the 1st and 2nd conjugations. |
| 9 | Third conjugation, including *-iō* verbs: present, imperfect, future active. |
| 10 | **Muster II** |

**Part III — The third declension** · rank: *Mīles*

| Ch. | New material |
|---|---|
| 11 | Third declension consonant stems, masculine and feminine. |
| 12 | Third declension neuters and i-stems. |
| 13 | Fourth conjugation present system. Imperative. Vocative. |
| 14 | Personal and reflexive pronouns. Possessive adjectives. *possum*. |
| 15 | **Muster III** |

**Part IV — Completed action** · rank: *Immūnis*

| Ch. | New material |
|---|---|
| 16 | Principal parts. Perfect active indicative. |
| 17 | Pluperfect and future perfect active. |
| 18 | Demonstratives: *hic, ille, iste, is*. |
| 19 | Third-declension adjectives. Ablative of means, manner, and accompaniment. |
| 20 | **Muster IV** |

**Part V — The passive** · rank: *Tesserārius*

| Ch. | New material |
|---|---|
| 21 | Present system passive, 1st and 2nd conjugations. Ablative of agent. |
| 22 | Present system passive, 3rd and 4th conjugations. |
| 23 | Perfect passive participle. Perfect system passive. |
| 24 | Relative pronoun. Interrogative pronoun and adjective. |
| 25 | **Muster V** |

**Part VI — Counting and comparing** · rank: *Optiō*

| Ch. | New material |
|---|---|
| 26 | Fourth and fifth declensions. |
| 27 | Numerals. Genitive of the whole. Expressions of time. Adjectives with genitive in *-īus*. |
| 28 | Regular comparison of adjectives. *quam* and the ablative of comparison. |
| 29 | Irregular comparison. Adverbs and their comparison. |
| 30 | **Muster VI** |

**Part VII — Verbal nouns and adjectives** · rank: *Signifer*

| Ch. | New material |
|---|---|
| 31 | Participles: present, perfect, future. |
| 32 | Ablative absolute. |
| 33 | Infinitives of all tenses. Indirect statement. |
| 34 | Deponent and semi-deponent verbs. |
| 35 | **Muster VII** |

**Part VIII — The subjunctive** · rank: *Aquilifer*

| Ch. | New material |
|---|---|
| 36 | Present subjunctive. Commands and exhortations. Purpose clauses. |
| 37 | Imperfect subjunctive. Result clauses. Sequence of tenses. |
| 38 | Perfect and pluperfect subjunctive. Indirect questions. |
| 39 | *cum* clauses. *ferō*. |
| 40 | **Muster VIII** |

**Part IX — Conditions and irregulars** · rank: *Centuriō*

| Ch. | New material |
|---|---|
| 41 | Conditional sentences. |
| 42 | *volō, nōlō, mālō. eō. fīō.* Negative commands. |
| 43 | Indirect commands. Clauses of fearing. |
| 44 | Dative with special and compound verbs. Dative of possession and purpose. Impersonal verbs. |
| 45 | **Muster IX** |

**Part X — Finishing** · rank: *Prīmus Pīlus*

| Ch. | New material |
|---|---|
| 46 | Gerund and gerundive. Passive periphrastic and dative of agent. |
| 47 | Supine. Locative and expressions of place. |
| 48 | Relative clauses of characteristic. Subordinate clauses in indirect statement. |
| 49 | Reading connected Latin: word order, the periodic sentence, a first look at metre. |
| 50 | **Final muster** |

### 5.4 Anatomy of a chapter

Every chapter page has the same six sections, in the same order.

1. **Brief.** Three or four sentences on what the chapter unlocks and why it matters.
2. **Grammar.** Short original explanations, each linked to the Bennett section it rests on. Reference tables are generated live by the engine and set several of the chapter's words side by side, one column each (section 3.1).
3. **Vocabulary.** About 25 words in dictionary form, with gloss, a play button, syllabified pronunciation, and an English derivative where one helps.
4. **Drill.** The five drill types from section 7, scoped to this chapter and everything before it.
5. **Reading.** Ten or so sentences from ancient authors, each with its citation, a tap-to-parse view, and a hidden model translation.

6. **Test.** The proficiency test that completes the chapter (section 7.2).

A muster chapter replaces sections 2 and 3 with a checklist of the part's paradigms and a longer connected reading. Its test covers the whole part.

### 5.5 Vocabulary

- **Size:** about 1,000 words. Forty content chapters at 25 words each.
- **Selection:** by frequency rank from the allowlisted frequency source, adjusted so each chapter's words fit the grammar it teaches (a chapter on the third declension introduces third-declension nouns).
- **Glosses:** written fresh, two or three English equivalents at most.
- **Each word records:** frequency rank, chapter introduced, source of the vowel quantities.

### 5.6 Sentences

Each chapter needs two pools.

| Pool | Count per chapter | Origin | Purpose |
|---|---|---|---|
| Drill sentences | About 20 | `original`, or adapted from `dooge` | Simple, controlled, built to exercise the chapter's forms |
| Reading sentences | About 10 | `ancient`, some via `bennett`'s attributed examples | Real Latin with citations |

Rules for reading sentences:

- Quote from a public-domain edition and cite author, work, and passage.
- Shortening is allowed and is flagged `adapted: true`. Rewording is not.
- Early chapters will have few usable ancient sentences. Inscriptions, proverbs, and mottoes are good sources there. If a chapter cannot reach ten, it ships with fewer.

---

## 6. Data model

All content is YAML in `packages/content/src`, compiled to JSON. Shapes below are TypeScript for precision.

### 6.1 Lexeme

```ts
type Pos = 'noun' | 'adj' | 'verb' | 'pron' | 'adv' | 'prep' | 'conj' | 'interj' | 'num';

interface Lexeme {
  id: string;              // 'miles'
  pos: Pos;
  lemma: string;           // 'mīles' (macronized)
  parts: string[];         // noun: ['mīles','mīlitis']; verb: four principal parts
  cls: string;             // 'n3c' | 'n2m' | 'v1' | 'v3io' | 'a12' | ...
  gender?: 'm' | 'f' | 'n' | 'c';
  gloss: string[];         // ['soldier']
  chapter: number;         // chapter that introduces it
  rank?: number;           // frequency rank
  overrides?: Record<string, string | string[]>;  // irregular forms keyed by slot
  pron?: string;           // pronunciation override where spelling is ambiguous (section 3.5); exact shape settled in Phase 1
  lacks?: string[];        // slots that do not exist (defective words)
  notes?: string;
  source: SourceRef;       // origin of quantities and principal parts
}
```

### 6.2 Slots and parses

A slot names one cell of a paradigm. A parse is a lexeme plus a slot.

```ts
// Noun slot:  'gen.pl'
// Adj slot:   'dat.sg.f.pos'           (case.number.gender.degree)
// Verb slot:  'ind.pres.act.3.pl' | 'inf.perf.act' | 'ptc.fut.act.nom.sg.m'

interface Parse { lexeme: string; slot: string; }
```

### 6.3 Chapter

```ts
interface Chapter {
  n: number;               // 1–50
  part: number;            // 1–10
  kind: 'content' | 'muster';
  title: string;
  brief: string;           // markdown
  unlocks: string[];       // feature ids: 'n1', 'case.gen.possession', 'v12.pres.act'
  grammar: GrammarNote[];  // { id, title, body (markdown), bennett?: string[] }
  vocabulary: string[];    // lexeme ids
  source: SourceRef;
}
```

### 6.4 Sentence

```ts
interface Sentence {
  id: string;
  pool: 'drill' | 'reading';
  latin: string;                       // macronized
  tokens: Token[];                     // one per word, disambiguated
  english: string;                     // model translation
  accept?: string[];                   // other accepted Latin answers (English-to-Latin drills)
  features: string[];                  // syntax features: 'abl.means', 'subj.purpose'
  glossed?: Record<string, string>;    // out-of-scope words glossed in place
  cite?: string;                       // 'Caes. B.G. 1.1'
  adapted?: boolean;
  chapter?: number;                    // assigned by the build, not by hand
  source: SourceRef;
}

interface Token { form: string; lexeme: string; slot: string; }
```

`chapter` is computed: the earliest chapter whose unlocked features and vocabulary cover the sentence.

### 6.5 Source reference

```ts
interface SourceRef {
  id: 'bennett' | 'dooge' | 'lewis-el' | 'lodge' | 'ancient' | 'original';
  loc?: string;      // '§23', 'Lesson XII', 'p. 412', 'Cic. Off. 1.22'
  edition?: string;  // for 'ancient': the public-domain edition used
  by?: string;       // for 'original': author
}
```

### 6.6 Progress (browser only)

Two stores, both in the browser. Completion lives in `localStorage` because it is tiny and must be readable before first paint. The review schedule lives in IndexedDB because it is larger and changes constantly.

```ts
interface ReviewItem {
  key: string;        // 'vocab:miles' | 'slot:n3c:dat.pl' | 'table:v2:ind.pres.act'
  due: number;        // epoch ms
  state: unknown;     // scheduler state
  seen: number;
  lapses: number;
}

interface Completion {
  chapter: number;
  at: string;               // ISO date
  how: 'test' | 'manual';
  score?: number;           // out of 20, when how is 'test'
}
// localStorage key 'tirunculus.completed': Record<number, Completion>
// localStorage key 'tirunculus.best':      Record<number, number>   (best test score so far)

interface Settings {
  strictMacrons: boolean;
  theme: 'dark' | 'light' | 'system';
  dailyGoal: number;
  voice: string;           // id of the chosen voice; the default is the feminine British voice
  showRanks: boolean;
}
```

Skills are tracked per **class and slot** (for example "third-declension consonant stem, dative plural"), exercised with a random in-scope word each time. That keeps the review queue to a few hundred items and stops learners memorizing one word's answer.

---

## 7. Drills and tests

### 7.1 Drills

| Drill | Prompt | Answer | Grading |
|---|---|---|---|
| **Table** | An empty paradigm in the house layout: one column per word, one to three words | Type every cell | Per cell, by the engine |
| **Form** | "Dative plural of *mīles*" | Type the form | By the engine |
| **Parse** | *mīlitibus* | Choose lexeme, case, number (and so on) | Any valid parse is correct; the other valid parses are then shown |
| **Read** | A Latin sentence | Reveal the model translation and self-grade | Self-graded: again, hard, good, easy |
| **Write** | An English sentence | Type the Latin | Compared with accepted answers, ignoring word order and (by default) macrons |

Details:

- **Ambiguity is a feature.** *mīlitibus* is dative or ablative plural. The Parse drill accepts either and then shows both.
- **Near misses are named.** A right form with a wrong macron passes with a note. A right stem with the wrong ending says which case the learner actually produced.
- **Word order is free.** The Write drill compares the learner's words as an unordered set against each accepted answer.
- **Macron entry.** Buttons for ā ē ī ō ū sit under every input, and typing a vowel followed by `-` or `_` converts it.
- **Hear the answer.** Once a cell is marked, its form can be played like any other Latin word.
- **Sessions are short.** The default daily session is the due reviews plus one new skill, about ten minutes.

### 7.2 The chapter test

Every chapter ends with a proficiency test. Drills are practice and can be repeated forever; the test is the gate that says the chapter is learned.

| Property | Value |
|---|---|
| Length | 20 questions |
| Pass mark | 16 correct (80%) |
| Scope | This chapter's grammar and vocabulary, with a few questions from earlier chapters |
| Source | Generated fresh each attempt by the engine and the chapter's sentence pool, so a retake is never the same paper |
| Attempts | Unlimited. No waiting period. |
| Timing | Untimed |

Question types:

| Type | Example | Control |
|---|---|---|
| **Multiple choice** | "*rēgem* is which case and number?" | Radio group, four options |
| **Select all** | "Which of these can *mīlitibus* be?" | Checkbox group |
| **Fill in the blank** | "Dative plural of *mīles*: ____" | Text input, macron-lenient |
| **Complete the sentence** | "*Hominēs, dum ____, discunt.*" with the verb given in dictionary form | Text input |
| **Meaning** | "*virtūs* means…" | Radio group |
| **Table cells** | Three blank cells in a table laid out as in section 3.1 | Text inputs |

Rules:

- **Marking is by the engine**, with the same leniency settings as the drills. Wrong options in choice questions are real forms from the same paradigm, never nonsense.
- **Results are shown at the end**, question by question, with the right answer and a link to the grammar note it rests on.
- **Missed items join the review queue**, pass or fail.
- **A pass** records the chapter as complete (section 7.3) and shows the green check at once.
- **A fail** records nothing except the best score so far, and offers the drills that match the missed questions.
- **Nothing is locked.** Any chapter can be opened and any test taken in any order. A returner can test out of early chapters on day one.

### 7.3 Completion

A chapter is complete when its test has been passed, or when the learner marks it complete by hand.

- **Where it shows:** the course map (home) puts a green check and the word "Done" on every completed chapter. Colour is never the only signal.
- **Where it is stored:** `localStorage`, under one key, as a small JSON record per chapter. It is read synchronously on page load so the checks never flicker in. The statically generated HTML carries no checks, so this needs a small inline script in the document head that applies them before first paint; reading the record during hydration would flash or mismatch.
- **Marking by hand:** every chapter page and every cell on the course map offers **Mark as completed** and, once complete, **Mark as not completed**. This is the recovery path if browser storage is cleared, and the shortcut for someone who already knows the material.
- **How it was completed is recorded** (`test` or `manual`) but both show the same green check.
- **"Current chapter"** is simply the lowest-numbered chapter that is not complete.
- **Backup:** completion is included in the Export and Import file in Settings.

---

## 8. The morphology engine (`packages/morph`)

This is the riskiest part and is built first.

### 8.1 Public interface

```ts
generate(lexeme: Lexeme): Paradigm              // every form, keyed by slot
form(lexeme: Lexeme, slot: string): string[]    // one cell (may hold variants)
analyze(form: string, lexicon: Lexeme[]): Parse[]   // every valid parse; macron-insensitive option

syllabify(word: string): string[]
stress(word: string): number                    // index of the stressed syllable
ipa(word: string): string

stripMacrons(s: string): string
compare(given: string, expected: string, opts): 'exact' | 'macron' | 'wrong'
```

`analyze` uses a reverse index built by generating every form of every lexeme. With about 1,000 lexemes this is small enough to build in the browser at startup or ship precomputed.

### 8.2 Coverage

**Nouns:** five declensions; second-declension *-er* (both types), *-ius* and *-ium*; third-declension consonant stems, i-stems, mixed i-stems, and neuters; fourth-declension neuters; irregulars (*vīs, domus, deus, Iuppiter*) by override.

**Adjectives:** first and second declension; third declension of one, two, and three endings; the nine with genitive in *-īus*; regular and irregular comparison; adverb formation.

**Pronouns:** stored as complete paradigms. They are a small closed class and not worth generating.

**Verbs:** four conjugations plus third *-iō*; all six indicative tenses and four subjunctive tenses, active and passive; imperatives; six infinitives; four participles (declined as adjectives); gerund, gerundive, and supine; deponents and semi-deponents; irregulars (*sum, possum, volō, nōlō, mālō, eō, ferō, fīō*) as stored paradigms or heavy overrides.

**Vowel-length rules.** These are applied by the engine, not stored per word. Each is confirmed against Bennett when its fixtures are transcribed.

- A long vowel shortens before final *-m*, *-t*, and *-nt* (*parem*, *parat*, *parant*).
- A long vowel shortens before final *-r* and *-l* in words of more than one syllable (*parer*, *animal*). Monosyllables keep it (*pār*, *cūr*, *sōl*).
- A long vowel shortens before *-nt-* and *-nd-* inside a word (*parantis*, *parandus*). A vowel is long before *ns* and *nf* (*parāns*).
- A long vowel shortens before another vowel (*moneō* from *monē-*). Exceptions are listed, not derived: the fifth declension keeps *-ēī* after a vowel (*diēī*) and has *-eī* after a consonant (*reī*, *fideī*); the genitive in *-īus*; and *fīō*.

### 8.3 Testing

- **Fixtures from Bennett.** These are the independent check on the engine, because the code and its tests must not come from the same head. Every model paradigm in Bennett's inflection chapters is transcribed to JSON from the allowlisted Project Gutenberg text, keyed by case name, with its section number. Known anchors: first declension §§20–22, second §§23–27, third §§28–47, fourth §§48–50, fifth §§51–53, adjectives §§62–70, pronouns §§82–92, verbs from §93, *sum* §100. Confirm each against the text when transcribing.
- **Round trip.** For every lexeme and slot, `analyze(form(lexeme, slot))` must include that lexeme and slot.
- **House model fixtures.** The model words in section 3.6 each get a fixture as well. Bennett does not print most of them, so every form is reviewed by Chris and unsure forms are flagged.
- **Phonology fixtures.** At least 30 words with hand-checked syllables, stress, and transcription in Phase 1, growing to at least 100 before content work starts.
- **Coverage gate.** The engine package requires 100% of fixture cells to pass before content work starts.

---

## 9. Audio

### 9.1 What the learner gets

Any Latin word on any page can be played: a headword, a cell in a table, a word in a sentence, an answer in a drill.

- **Click** a word to hear it.
- **Right-click** a word to open a small menu: **Play this**, Show parse, Look up.
- **Select a sentence**, or any run of words, and the same menu offers **Play selection**. A sentence from the course is played as one recording, spoken as a sentence. Any other selection is played word by word.
- **Settings** (in the top navigation) chooses the voice. The default is a clear, feminine British voice.
- **Touch:** long-press opens the same menu.
- **Keyboard:** the menu key or Shift+F10 on a focused word opens it. Vocabulary rows and table cells also carry a visible play button, so nobody has to find the menu to hear a word.
- Holding Shift while right-clicking gives the browser's own menu.

### 9.2 What "correct" means

The recordings follow the restored classical pronunciation in section 3.5.

| Feature | Rule |
|---|---|
| *c, g* | Always hard, as in *cat* and *get* |
| *v* | As English *w* |
| *ae, au, oe* | Diphthongs: as in *eye*, *out*, *boy* |
| Consonantal *i* | As English *y* |
| *s* | Always voiceless, never *z* |
| Long and short vowels | Distinguished in every clip |
| Stress | Placed by the rule in 3.5, never by English habit |

The voice is **British English**. That has honest limits, which the About page states plainly:

- *r* is the English *r*, not trilled.
- Long *ē* and *ō* are approximated by the nearest British vowels; they are not the pure vowels of Italian or German.
- Doubled consonants are not held longer.

The result is Latin as a careful British classicist reads it aloud: every sound in the right place, with an English accent.

### 9.3 How clips are made

No general speech engine speaks classical Latin reliably. Left alone they apply English or Romance stress and vowel habits. So the engine is never asked to read Latin spelling. It is given the exact sounds.

1. `tools/audio` asks `morph` for every form of every lexeme and takes `ipa()` of each.
2. Identical transcriptions are merged. *rēgēs* nominative and *rēgēs* accusative are one clip.
3. Each transcription is mapped onto the phone set of the chosen British voice (9.4).
4. The mapped phones are given to the speech model directly, as phones, one word or one sentence per request. No closing punctuation is sent: a full stop after the last word makes the model voice an extra syllable.
5. Each clip is trimmed of silence, loudness-normalized, and encoded as MP3.
6. The file is named by a hash of the transcription, the voice, and the mapping version, then uploaded.

Because the name is derived from the transcription, **there is no manifest.** The browser computes `ipa(form)` with the same engine, derives the same name, and fetches the clip. A missing clip shows "No recording yet."

### 9.4 Draft sound mapping

The mapping in use is in `packages/audio/src/index.ts`; this table is the reasoning behind it. The generator refuses any sound the model does not know. Where the two differ, the code is right and this table is to be corrected.

| Latin | Target sound | Nearest British phone | As in |
|---|---|---|---|
| *ā* | [aː] | ɑː | f**a**ther |
| *a* | [a] | ʌ | c**u**p |
| *ē* | [eː] | eɪ or ɛə (choose by ear) | d**ay** / squ**are** |
| *e* | [ɛ] | ɛ | p**e**t |
| *ī* | [iː] | iː | mach**i**ne |
| *i* | [ɪ] | ɪ | p**i**t |
| *ō* | [oː] | ɔː | s**aw** |
| *o* | [ɔ] | ɒ | p**o**t |
| *ū* | [uː] | uː | r**u**de |
| *u* | [ʊ] | ʊ | p**u**t |
| *ae* | [ae̯] | aɪ | **eye** |
| *au* | [au̯] | aʊ | **ou**t |
| *oe* | [oe̯] | ɔɪ | b**oy** |
| *c, ch* | [k] | k | **c**at |
| *g* | [ɡ] | ɡ | **g**et |
| *n* before *c, g, qu* | [ŋ] | ŋ | si**ng** |
| *qu* | [kʷ] | kw | **qu**ick |
| *v* | [w] | w | **w**ine |
| consonantal *i* | [j] | j | **y**es |
| *r* | [r] | ɹ | **r**ed (not trilled) |
| *s* | [s] | s | **s**it |
| *x* | [ks] | ks | a**x**e |
| *ph, th* | [pʰ, tʰ] | p, t | **p**in, **t**in |

### 9.5 Getting it right

- **Spike first.** Before the pipeline is built, synthesize about 60 test words that cover every sound in the table and every stress pattern. Listen to all of them. Adjust the mapping. Only then generate the library.
- **Compare voices.** Run the spike with two or three British voices and pick by ear for clarity.
- **Listening checklist.** For each test word: right stress, long vowels long, hard *c* and *g*, *v* as *w*, no English reduction of unstressed vowels to "uh".
- **Regeneration is cheap.** A change to the mapping bumps its version, which changes every file name, and the library is rebuilt.
- **Report link.** The play menu includes "Report this pronunciation," which opens a prefilled issue.

### 9.6 Size, hosting, and cost

These are rough estimates to be replaced with real counts once the engine exists.

| Quantity | Estimate |
|---|---|
| Distinct pronunciations for 1,000 lexemes | About 50,000, most of them verb forms |
| Clip size | About 6 KB (one second of speech-quality MP3) |
| Library size | About 300 MB |
| Text sent to the speech engine | About half a million characters, once |

- **Hosting:** object storage with a CDN, on its own subdomain, with long cache lifetimes. Not in the repository and not in the Netlify deploy.
- **Launch subset:** if the full library is not ready, ship the clips for every form that appears in course content (headwords, model tables, vocabulary, sentences) and add the rest later. The file naming makes this invisible to the site.
- **Cost:** none. The model runs on a developer's machine.
- **Where they live:** on a web server the project already runs, at `audio.tirunculus.com`, as plain files with a one-year cache lifetime. `pnpm audio:publish` copies new clips there. They are not in the repository and not in the Netlify deploy. No paid storage is used.
- **Bandwidth:** a word is about 9 KB and a sentence about 25 KB, and each is fetched once per browser. A thousand learners a day is on the order of 90 GB a month.

### 9.7 The speech model

No money is spent on a voice. The clips are made by [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), an open-source speech model under the Apache 2.0 licence, run on a developer's machine by `tools/audio` (`pnpm audio`). Nothing is sent to a speech service, and no key exists to leak.

What the model had to offer, and does:

1. It accepts phones directly, so it is never asked to read Latin spelling.
2. It has clear British feminine voices.
3. Its licence allows the generated audio to be stored and served publicly.

The voices are all voices of this one model. Isabella was chosen as the default by ear on 29 November 2026.

| Group | Voices |
|---|---|
| British, feminine | Isabella (the default), Isabella a little slower (0.92 of her pace), Emma, Lily, Alice |
| British, masculine | George, Daniel, Lewis, Fable |
| American, feminine | Heart, Bella |
| American, masculine | Michael, Adam |

The Voices page (`/voices`) lets a learner pick a voice and hear eighteen words and eighteen sentences in it before settling. Settings has the same chooser. American voices are given the same sounds, with an open vowel in place of the British short *o*.

A speech model is not a phone player. Left to itself it breathes in before a word, and some voices add a sound after a final *s*. `tools/audio` cuts both off, and its README records how. Each time the mapping or the cutting changes, `MAPPING_VERSION` rises and every clip is renamed.

The browser's own speech synthesis is not used: it cannot be given exact sounds, and a British device voice reads Latin by English rules.

### 9.8 Sentences

Word clips played in a row do not sound like a sentence: there is no phrasing and no elision. So every sentence in the course is synthesized as one clip, at build time, by sending the whole sentence in one request with each word inside its own phoneme tag. The clip is named by a hash of the sentence's transcription, the voice, and the mapping version, as word clips are.

- A selection that matches a course sentence plays that sentence's clip.
- Any other selection plays its words one after another, with a short gap. This is a fallback and sounds like one.
- Elision between words is not attempted in version 1. It is noted on the About page.

### 9.9 Later

- **Human recordings.** A British classicist records the 1,000 headwords. A recorded clip replaces the synthesized one under the same name.
- **A second voice,** for example an Italian-accented one for learners who prefer rolled *r* and pure vowels.

---

## 10. The site (`apps/site`)

### 10.1 Routes

| Route | Page |
|---|---|
| `/` | Home: the course map. Ten parts, fifty chapters, a green check on each completed one. First-time visitors see a short introduction above it. |
| `/course` | The same map without the introduction |
| `/course/[n]` | A chapter: brief, grammar, vocabulary, drill, reading, test |
| `/course/[n]/test` | The chapter's proficiency test |
| `/drill` | Today's session: due reviews, then new material |
| `/tables` | Paradigm browser: pick any word, see every form |
| `/lexicon` | All words, filterable by chapter, part of speech, and class |
| `/grammar` | Reference grammar, modernized from Bennett, by section number |
| `/about` | Method, sources, provenance, the independence statement |
| `/voices` | Choose a voice and try it on sample words and sentences. Linked from the top navigation. |
| `/settings` | Voice, macron strictness, theme, daily goal, export and import, reset progress. Linked from the top navigation. |

### 10.2 Visual design

The mockups in `ui/` are the visual reference. Dark by default, with a light theme. Swiss in spirit: a strict grid, left alignment, hairline rules, large numerals, generous space, one accent color.

| Token | Dark | Use |
|---|---|---|
| `--bg` | `#0B0B0C` | Page ground |
| `--surface` | `#141416` | Cards, table headers |
| `--rule` | `#2A2A2E` | Hairlines |
| `--text` | `#F3F1EA` | Body text |
| `--muted` | `#8E8C85` | Labels, secondary text |
| `--control` | `#6B6A64` | Borders of inputs and round play buttons (at least 3:1 against the ground) |
| `--accent` | `#F2B33D` | Wax amber: endings, current chapter, primary action |
| `--good` | `#5FD39A` | Correct answers; the completed-chapter check (always paired with an icon or word) |
| `--bad` | `#FF6B5E` | Incorrect (always paired with an icon or word) |

- **Type:** Inter for interface and Latin, Inter Tight for display headings and large numerals. Both are self-hosted, never loaded from a third party (section 10.4). Tabular numerals. Small uppercase labels with wide tracking.
- **The signature device:** in every table the stem is in the text color and the **ending is in amber**. The learner's eye goes to what changes.
- **Chapter numbers are large.** Each chapter page opens with its two-digit number at display size.
- **Every Latin word is one component.** `<LatinWord>` renders the word with `lang="la"`, knows its transcription, and owns the play menu. Nothing else in the app plays audio.
- **Check contrast** for every token pair when implementing; amber on the dark ground is for large text and marks, not for small body copy unless it passes 4.5:1.

### 10.3 Accessibility

- WCAG 2.2 AA throughout.
- **Latin text is marked `lang="la"`** so screen readers do not read it with English rules.
- Paradigms are real tables with `<th scope>` headers and a caption.
- Every drill works by keyboard alone. Enter submits, and focus moves to the feedback.
- Feedback is announced through a live region and never signalled by color alone.
- Macron buttons are labelled ("a with macron").
- **Audio never depends on right-click alone.** The play menu follows the ARIA menu pattern, opens from the keyboard and by long-press, and closes with Escape. Play buttons in tables and vocabulary are real buttons with names such as "Play mīlitibus".
- Audio plays only on a user's action. Nothing plays by itself.
- Test questions are real form controls: each choice question is a `<fieldset>` with a `<legend>`, and results are announced as text.
- Motion is minimal and respects `prefers-reduced-motion`.
- Automated axe checks run in CI on every route. A manual screen-reader pass with NVDA and VoiceOver comes before launch.

### 10.4 Progress and privacy

- All progress stays in the browser. Nothing is sent anywhere. Clearing site data erases it, which is why chapters can be marked complete by hand. The only network requests after page load are for audio clips. Fonts are served from the site itself.
- Settings offers **Export** (a JSON file) and **Import**, which is how progress moves between devices in version 1.
- No analytics in version 1.

---

## 11. Phases

| Phase | Deliverable | Done when |
|---|---|---|
| **0. Scaffold** | Workspace, CI, lint, tests, a teaser page with the og:image | Install, tests, and build pass from a clean clone; the teaser passes axe; Netlify deploys the `staging` branch. The teaser goes live at tirunculus.com when Chris approves the merge to `main`. |
| **1. Nouns** | `morph`: nouns, adjectives; syllables, stress, IPA | All noun and adjective fixtures pass |
| **2. Verbs** | `morph`: verbs, participles, irregulars; pronouns as stored paradigms; `analyze` | All verb and pronoun fixtures and the round-trip test pass |
| **2a. Audio spike** | 60 test words and a few sentences through two or three British voices, feminine first; the sound mapping tuned by ear | Chris has listened to every test word and approved a default voice and a mapping |
| **2b. Audio pipeline** | `tools/audio`; click to play, the play menu, the voice setting, sentence playback (done for the teaser, 29 November 2026); clips served from `audio.tirunculus.com` | Every form in Part I plays |
| **3. Content pipeline** | Schemas, validator, compiler; the registry of feature ids and the mapping from slots to them; Part I content (chapters 1–5) | The build enforces the chapter rule and the source rule |
| **4. Vertical slice** | Chapter page, all five drills, the chapter test, completion with green checks and manual marking, scheduler, tables browser, `<LatinWord>` with the play menu | Part I is fully usable start to finish |
| **5. Scale-up** | Parts II–X content; lexicon page; reference grammar; full audio library | Fifty chapters pass validation |
| **6. Launch** | Accessibility audit, PWA and offline, export and import, About page, attorney review | Public launch |

Phase 4 is the decision point. If Part I does not feel good to use, change the format before writing 45 more chapters.

### 11.1 Branches and deploys

Every production deploy on Netlify costs credits. Branch deploys and Deploy Previews are free.

- Feature branches open pull requests into **`staging`**, a long-lived branch that Netlify deploys as a branch deploy.
- **Nothing is pushed or merged to `main` without Chris's explicit go-ahead.** When he gives it, everything pending goes in one pull request from `staging` into `main`, merged with a merge commit.
- A fix made on `main` is merged back into `staging`.

---

## 12. Risks

| Risk | Mitigation |
|---|---|
| Morphology edge cases eat the schedule | Fixtures first; irregulars as stored paradigms; ship regular classes before chasing rarities |
| Content volume (1,000 words, about 1,500 sentences) | Part I first; tooling that proposes token analyses for the author to confirm; adapt D'Ooge where it fits |
| Vowel quantities disagree between sources | Record the source per lexeme; Bennett wins for paradigms, Lewis for the lexicon; log disagreements |
| The frequency source turns out unusable | Fallback: rank words by counting lemmas in a public-domain corpus with our own engine |
| A source's digital text has licence strings attached | Work from page scans; record where every copy came from |
| Synthesized Latin sounds wrong or unclear | Spike before pipeline (9.5); phoneme input, never raw spelling; a human listens before anything ships; human recordings as the fallback for headwords |
| The speech model's licence forbids public redistribution of its output | The model in use is Apache 2.0 (recorded in `docs/SOURCES.md`); the pipeline keeps the model behind one script, so switching is contained |
| Sequence resembles other grammar-first courses | Expected and unavoidable. The principles, the muster structure, and the sequence log document independent derivation. |

---

## 13. Open decisions

1. **Licence for the content.** The repository is MIT. Decide whether the original course content (explanations, sentences, translations) is covered by that or carries its own licence such as CC BY 4.0.
2. **Ranks.** Keep the optional Roman-rank labels for the ten parts, or drop them?
3. **Vocative row.** Sixth row where it differs (current design), or always a footnote?
4. **Frequency source.** Confirm Lodge, or commit to the corpus-count fallback.
5. **Reference grammar scope.** A full modernized Bennett, or only the sections chapters link to?
6. **Light theme at launch,** or dark only?
7. **Speech provider and voice.** Decided by ear on 29 November 2026: no paid provider; the open-source Kokoro model, run locally. Isabella is the default voice. Settings also offers Isabella very slightly slowed, Emma, and Lily.
8. **Long *ē* and *ō*.** Which British vowels stand in for them (9.4)? Decide in the spike.
9. **Pass mark and length.** 16 of 20 is a proposal. Stricter for musters?
10. **Where the clips live.** Object storage on the existing DigitalOcean account, or another CDN.
11. **The sharing image.** `brand/og-image.png` sets singular and plural side by side, which is not the house layout (3.1). Redraw it, or accept it as the one exception.
12. **Tests for chapter 1 and the musters.** What twenty generated questions look like for sounds and stress, and for a chapter with no new material.
13. **The added model words in 3.6** (*gladius, praesidium, urbs* and the adjectives). Proposed in Draft 3; confirm or replace.
