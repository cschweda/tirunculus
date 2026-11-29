![Tirunculus: a Latin course in fifty chapters. The wordmark, the dictionary entry for tīrunculus, and its declension with the endings in amber.](brand/og-image.png)

# Tirunculus

**Latin for the raw recruit.** A grammar-first Latin course built on classical authors: fifty chapters, a drill engine, and every form traceable to a public-domain source or to original writing.

*tīrunculus, -ī, m.* A raw recruit; a beginner. Diminutive of *tīrō*, a new soldier.

Site: [tirunculus.com](https://tirunculus.com) (not yet live)

## Status

Phases 0 and 1 are done: the workspace, the checks, a one-page teaser, and the morphology engine for nouns and adjectives ([`packages/morph`](packages/morph/README.md)). The next step is Phase 2, verbs.

## What it will be

- **A course in 50 chapters.** Ten parts of five: four chapters of new grammar and one muster of review and longer reading.
- **Drills generated from data.** Any word in the lexicon can be declined, conjugated, parsed, and quizzed by a morphology engine written from scratch.
- **One table layout, always.** Cases down the first column (Nominative, Genitive, Dative, Accusative, Ablative), one column per word, singular above plural, endings highlighted.
- **Real Latin early.** Every chapter ends with sentences from ancient authors that use only what has been taught.
- **Every word can be heard**, in restored classical pronunciation. Click a word, or select a sentence. Four British voices; no speech service is used.
- **No account.** Progress stays in the browser. WCAG 2.2 AA throughout.

## Documents

| File | What it is |
|---|---|
| [`docs/DESIGN.md`](docs/DESIGN.md) | The design document. Source of truth for scope, conventions, data shapes, and phases. |
| [`docs/KICKOFF.md`](docs/KICKOFF.md) | The prompt that starts the build (Phase 0 and Phase 1). |
| [`docs/SOURCES.md`](docs/SOURCES.md) | The source allowlist. |
| [`docs/SEQUENCE-LOG.md`](docs/SEQUENCE-LOG.md) | Every change to the chapter sequence, with its reason. |
| [`ui/`](ui/README.md) | Static HTML mockups and screenshots. The visual reference, not production code. |
| [`brand/`](brand/) | The sharing image and its HTML source. |

## Layout

```
packages/morph      Pure TypeScript morphology engine. Zero runtime dependencies.
packages/content    YAML content, validator, compiler to JSON.
apps/site           The Nuxt 4 site, statically generated.
packages/audio      Voices, the sound mapping, and clip names, shared by the site and the generator.
tools/audio         Makes the recordings with an open-source speech model. Installed on its own.
```

Stack: Nuxt 4, Nuxt UI v4, TypeScript (strict), pnpm workspaces, Vitest, Playwright with axe, Node 24, Netlify.

## Install, run, test, build

You need Node 24 (`nvm use` reads `.nvmrc`) and pnpm.

```bash
pnpm install          # install everything in the workspace
pnpm dev              # run the site at http://localhost:3000
pnpm build            # generate the static site into apps/site/.output/public
pnpm preview          # serve the generated site at http://localhost:3000
```

Checks, which also run on every pull request:

```bash
pnpm lint             # ESLint
pnpm format:check     # Prettier (pnpm format rewrites files)
pnpm typecheck        # TypeScript, in every package and the site
pnpm test             # unit tests (Vitest)
pnpm test:e2e         # end-to-end and axe accessibility tests (Playwright)
```

Recordings, when the Latin on the site changes:

```bash
pnpm audio            # regenerate every clip in every voice (needs ffmpeg; see tools/audio/README.md)
pnpm audio:publish    # copy new clips to audio.tirunculus.com (needs SSH access to that server)
```

The recordings are not in the repository. To hear them while developing without generating them yourself, put `NUXT_PUBLIC_AUDIO_BASE=https://audio.tirunculus.com` in `apps/site/.env`.

`pnpm test:e2e` runs against the generated site, so run `pnpm build` first. The first time, install its browser with `pnpm --filter @tirunculus/site exec playwright install chromium`.

TypeScript is held at 6.0 because the linting and Vue type-checking tools do not yet support TypeScript 7.

## Branches and deploys

- Feature branches open pull requests into **`staging`**. Netlify deploys `staging` as a free branch deploy.
- **`main` is production.** Every production deploy costs Netlify credits, so nothing is pushed or merged to `main` without Chris's explicit go-ahead. Pending work is batched into one merge from `staging`.

## Clean sources

Tirunculus is built only from public-domain sources and original writing. Every content record names its source, and the build rejects one that does not. The policy is in `docs/DESIGN.md` section 2 and the allowlist is in `docs/SOURCES.md`.

Tirunculus is an independent project and is not affiliated with any textbook or publisher.

## Licence

Code: MIT. See [`LICENSE`](LICENSE). The licence for the original course content is an open decision (`docs/DESIGN.md` section 13).
