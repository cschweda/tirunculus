![Tirunculus: a Latin course in fifty chapters. The wordmark, the dictionary entry for tīrunculus, and its declension with the endings in amber.](brand/og-image.png)

# Tirunculus

**Latin for the raw recruit.** A grammar-first Latin course built on classical authors: fifty chapters, a drill engine, and every form traceable to a public-domain source or to original writing.

*tīrunculus, -ī, m.* A raw recruit; a beginner. Diminutive of *tīrō*, a new soldier.

Site: [tirunculus.com](https://tirunculus.com) (not yet live)

## Status

Design stage. No application code yet. The next step is Phase 0 (the scaffold and a teaser page), described in `docs/KICKOFF.md`.

## What it will be

- **A course in 50 chapters.** Ten parts of five: four chapters of new grammar and one muster of review and longer reading.
- **Drills generated from data.** Any word in the lexicon can be declined, conjugated, parsed, and quizzed by a morphology engine written from scratch.
- **One table layout, always.** Cases down the first column (Nominative, Genitive, Dative, Accusative, Ablative), one column per word, singular above plural, endings highlighted.
- **Real Latin early.** Every chapter ends with sentences from ancient authors that use only what has been taught.
- **Every word can be heard**, in restored classical pronunciation.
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

## Planned layout

```
packages/morph      Pure TypeScript morphology engine. Zero runtime dependencies.
packages/content    YAML content, validator, compiler to JSON.
apps/site           The Nuxt 4 site, statically generated.
tools/audio         Build-time audio pipeline.
```

Stack: Nuxt 4, Nuxt UI v4, TypeScript (strict), pnpm workspaces, Vitest, Playwright with axe, Node 24, Netlify.

## Install, run, test, build

To be written in Phase 0, when there is something to install.

## Branches and deploys

- Feature branches open pull requests into **`staging`**. Netlify deploys `staging` as a free branch deploy.
- **`main` is production.** Every production deploy costs Netlify credits, so nothing is pushed or merged to `main` without Chris's explicit go-ahead. Pending work is batched into one merge from `staging`.

## Clean sources

Tirunculus is built only from public-domain sources and original writing. Every content record names its source, and the build rejects one that does not. The policy is in `docs/DESIGN.md` section 2 and the allowlist is in `docs/SOURCES.md`.

Tirunculus is an independent project and is not affiliated with any textbook or publisher.

## Licence

Code: MIT. See [`LICENSE`](LICENSE). The licence for the original course content is an open decision (`docs/DESIGN.md` section 13).
