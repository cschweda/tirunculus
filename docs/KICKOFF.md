# Tirunculus — Claude Code Kickoff Prompt

Paste everything below the line into Claude Code, from the root of the `tirunculus` repository after the starter files have been unzipped into it.

Repository: <https://github.com/cschweda/tirunculus>

---

You're helping me build **Tirunculus** (tirunculus.com), a web app that teaches and drills classical Latin in 50 chapters. I'm Chris, a senior web developer. I learned Latin years ago from a grammar-first textbook and I'm building the trainer I'd want for getting it back. I'll publish it, so it has to be correct, accessible, and legally clean.

## What's already here

The repository starts with these files. Read them; don't regenerate or overwrite them.

```
README.md             Project overview. Extend it as the project grows.
LICENSE               MIT.
.gitignore
.nvmrc                Node 24.
docs/DESIGN.md        The design document. Source of truth.
docs/KICKOFF.md       This prompt.
docs/SOURCES.md       The source allowlist.
docs/SEQUENCE-LOG.md  Log of changes to the chapter sequence.
ui/                   Static HTML mockups and screenshots, with their own README. The visual reference.
brand/og-image.png    The sharing image, with its HTML source.
```

## Read first

1. Read `docs/DESIGN.md` in full before doing anything. It is the source of truth for scope, conventions, data shapes, and phases. If something in this prompt and the design document disagree, stop and ask me which is right.
2. Open the three pages in `ui/` and look at the screenshots in `ui/screens/`. They show the intended look: dark ground, strict grid, hairline rules, one amber accent, endings highlighted in every table. Match them. They are reference mockups, not code to copy into the app.

## The one rule that outranks everything: clean sources

This project is an independent work built only from public-domain sources and original writing. Section 2 of the design document has the full policy. The parts that bind you directly:

- **Do not reproduce, recall, or imitate any in-copyright Latin textbook.** That covers chapter order, vocabulary lists, example sentences, and explanations from Wheelock's Latin or any other modern course. If I ever ask for something "like chapter N of" such a book, refuse and remind me of this rule.
- **Do not fetch or read** such textbooks, or decks and word lists derived from them, from the web.
- **You may download the two allowlisted Project Gutenberg texts** (`bennett`, eBook #15665, and `dooge`, eBook #18251) to work from. Keep the downloaded files out of the repository.
- **Every content record needs a `source` field** naming an allowlisted source or `original`. Never invent a citation. If you don't know where a form or a sentence came from, mark it `TODO-source` and tell me; the build should reject it.
- **Latin you write yourself is `original`**, and every form in it must be verified by the morphology engine or flagged for my review. Don't present an unverified Latin form as correct.
- **Don't add data dependencies** (word lists, corpora, morphology databases) without asking. Licences on these are often share-alike or unclear, which is why the engine is written from scratch.

The reason this matters: when the project launches I need to be able to show, record by record, where everything came from.

## Three conventions to get right from the first commit

These come from the design document. I'm repeating them because they shape everything.

1. **The table layout (section 3.1).** Case names run down the first column in the order Nominative, Genitive, Dative, Accusative, Ablative. Each word gets its own column, headed by its dictionary form, meaning, and stem. The singular block sits above the plural block. This is how I memorized Latin, and it is the only declension layout the app uses. `ui/chapter.html` shows it.
2. **Pronunciation is data (sections 3.5 and 9).** The engine's `ipa()` output will later drive audio clips for every word, so its correctness matters as much as the spelling. Don't add a speech provider or generate audio until the audio phases.
3. **Completion (sections 7.2 and 7.3).** A chapter is complete when its test is passed or when it is marked complete by hand. Completion is stored in `localStorage` and shown as a green check on the home page.

## Stack

- Nuxt 4 and Nuxt UI v4, TypeScript in strict mode, pnpm workspaces.
- Static generation (`nuxt generate`), deployed to Netlify.
- Vitest for unit tests. Playwright with axe for end-to-end and accessibility tests.
- Node 24, as pinned in `.nvmrc`.

Before scaffolding, check the current official Nuxt and Nuxt UI documentation for the right install commands and configuration. Don't rely on memory for version-specific setup. If you think Nuxt is the wrong fit for some part of this, say so explicitly.

## Target layout

```
packages/morph      Pure TypeScript morphology engine. Zero runtime dependencies.
packages/content    YAML content, validator, compiler to JSON.
apps/site           The Nuxt site.
tools/audio         Build-time audio pipeline (later phase).
docs/               Design, kickoff, sources, sequence log
ui/                 Design mockups (reference only)
brand/              og-image.png and brand assets
```

## What to do now: Phase 0, then Phase 1

Work through these in order. Stop after Phase 0 and show me the result before starting Phase 1.

### Phase 0 — Scaffold

1. Commit the starter files as they are, as the first commit. Create `staging` from that commit and push `staging`. Do not push `main` until I say so (see "Branches and deploys" below).
2. On a feature branch, with a pull request into `staging`, set up the pnpm workspace with `packages/morph`, `packages/content`, and `apps/site`, plus shared TypeScript config, ESLint, Prettier, and Vitest.
3. Build a single-page teaser in `apps/site`: the wordmark, the tagline "Latin for the raw recruit.", the dictionary line for *tīrunculus*, and one declension table in the house layout. Put *tīrunculus* and *verbum* side by side, each with its stem, singular above plural, endings in the accent color. Hard-code the forms for now. Use the tokens in section 10.2 and the look of `ui/`.
4. Wire up the sharing image and meta tags using `brand/og-image.png`.
5. Add `netlify.toml` for a static deploy, and a GitHub Actions workflow that runs lint, type-check, unit tests, and build on every pull request.
6. Extend `README.md` with how to install, run, test, and build.

**Done when:** `pnpm install && pnpm test && pnpm build` succeeds from a clean clone, the teaser renders its table as a real `<table>` (caption, `<th scope>` headers, `lang="la"` on Latin text), axe reports no violations on it, and Netlify deploys the `staging` branch. Going live at tirunculus.com is a separate step that waits for my go-ahead.

### Phase 1 — Morphology engine: nouns and adjectives

Build `packages/morph` test-first.

1. Define the types from section 6 (`Lexeme`, slots, `Parse`) and the `CASE_ORDER` constant.
2. Write the fixtures before the code, in two sets (section 8.3), each a JSON file of a full paradigm keyed by **case name**, not row position:
   - **Bennett's own model paradigms** for nouns and adjectives, transcribed from the Gutenberg text with their section numbers. These are the independent check on the engine. Do not write them from memory.
   - **The house model words** in section 3.6. Bennett does not print most of these, so list them in a table in your summary with any form you're unsure of marked. I'll review every one.
3. Implement `generate` and `form` for nouns of all five declensions, including the subtypes listed in section 8.2.
4. Implement adjectives: first and second declension, third declension of one, two, and three endings, and regular comparison. The adjective model words are in section 3.6.
5. Implement `stripMacrons` and `compare` (exact, macron-only difference, wrong).
6. Implement `syllabify`, `stress`, and `ipa` for restored classical pronunciation, with at least 30 fixture words to start (the design's target of 100 is due before content work, not now). Section 3.5 lists the spellings that do not settle the sound. Propose the shape of the `pron` override to me before you build it.
7. Apply the vowel-length rules of section 8.2 in the engine, not per word.

**Done when:** every fixture cell passes, there are no runtime dependencies in `packages/morph`, and the package has a README showing how to decline a noun in five lines of code.

Verbs, pronouns, `analyze`, audio, the content pipeline, chapter tests, and the real site come in later phases (section 11). Don't start them yet.

## How I'd like you to work

- **Ask before guessing on Latin.** If you aren't sure of a vowel quantity, a principal part, or a stem, say so and flag it. A wrong macron taught to a beginner is a real cost. I would much rather review ten flagged forms than find one silent error later.
- **Small commits on feature branches**, with pull requests into `staging` (`gh pr create --base staging`).
- **Branches and deploys.** Every production deploy on Netlify costs credits; the `staging` branch deploy and Deploy Previews are free. Never push to `main` and never merge into `main` unless I say so in that conversation. When I do, batch everything pending into one pull request from `staging` into `main`, merged with a merge commit.
- **Accessibility is a requirement, not polish.** I lead accessibility compliance in my day job. Real tables, `lang="la"`, keyboard operation, no color-only signals, visible focus.
- **Keep it simple.** No state library, no component abstractions, and no configuration options until something needs them.
- **Tell me what you verified and what you didn't.** At the end of each phase, give me a short summary: what was built, what the tests cover, which Latin forms need my eyes, and anything in the design document you think is wrong.

Start by reading `docs/DESIGN.md` and looking at `ui/`, then tell me your plan for Phase 0 in a few lines and begin.
