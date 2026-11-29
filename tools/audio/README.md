# tools/audio

Makes the recordings the site plays: one clip for every Latin word and sentence, in every voice.

```bash
pnpm audio        # from the repository root
```

It needs `ffmpeg` on the path. The first run downloads the speech model (about 330 MB) into a local cache. It costs nothing to run: the model is open source and runs on your own machine.

## Publishing

```bash
pnpm audio:publish    # copy the recordings to audio.tirunculus.com
```

The recordings are served from a web server we already run, at `audio.tirunculus.com`, as plain files. The script copies only what is new, then checks that every voice can be fetched. It needs SSH access to that server. The site reads its recordings from wherever `NUXT_PUBLIC_AUDIO_BASE` points when it is built; without it, from its own `public/audio` folder.

## How it works

1. `@tirunculus/content` lists every text the site can play.
2. `@tirunculus/morph` turns each word into its classical sounds (`ipa`), from the macronized spelling.
3. `@tirunculus/audio` maps those sounds onto the phones of the British voices, and names the clip by a hash of the sounds.
4. The speech model is given the phones, never Latin spelling, so it cannot apply English habits to it.
5. Each clip is cut, faded at the edges, levelled, and written to `apps/site/public/audio/<voice>/<hash>.mp3`.

The site works out the same name from the text and the chosen voice, so there is no manifest. A test (`packages/content/test/audio-clips.test.ts`) fails if any text lacks a clip, which is the reminder to run this again.

## Things learned the hard way

- **No full stop after the last word.** It makes the model voice an extra syllable.
- **The model breathes in before a word.** The start of each clip is cut where the sound first holds a tenth of its peak.
- **A final _s_ is very quiet.** The end is cut where the sound last rises above a two-hundredth of the peak, and 160 ms more is kept. A higher bar clips the last sound.
- **Some voices add a sound after a final _s_.** If voiced sound follows the last stretch of hiss in a word that ends in _s_, it is removed. The script prints each case.

## The model

[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache 2.0, run through `kokoro-js`. The voices are its British feminine ones. The voice list, speeds, and the sound mapping are in `packages/audio/src/index.ts`. Changing the mapping means raising `MAPPING_VERSION` there, which renames every clip.
