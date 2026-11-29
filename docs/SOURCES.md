# Sources

Tirunculus is built only from the sources listed here and from original writing. The full policy is in `DESIGN.md` section 2. A source is added to this file **before** anything from it enters the project.

United States rule of thumb for 2026: published before 1 January 1931.

## Allowlist

| ID | Work | Date | Used for | Copy obtained from | Status |
|---|---|---|---|---|---|
| `bennett` | Charles E. Bennett, *New Latin Grammar* | 1895; 3rd ed. 1918 | Reference grammar, paradigm test fixtures, attributed syntax examples | Project Gutenberg eBook #15665 | Public domain in the USA per Project Gutenberg. Strip the Gutenberg header and licence before reuse. |
| `dooge` | Benjamin L. D'Ooge, *Latin for Beginners* | 1911 | Model for lesson design and exercises; sentences may be adapted | Project Gutenberg eBook #18251 | Public domain in the USA per Project Gutenberg. Strip the Gutenberg header and licence before reuse. |
| `lewis-el` | Charlton T. Lewis, *An Elementary Latin Dictionary* | 1890 | Vowel quantities, principal parts, glossing reference | To be recorded (page scans preferred) | Work is public domain by date. Confirm the terms of any digital text before using it. |
| `lodge` | Gonzalez Lodge, *The Vocabulary of High School Latin* | 1907 | Frequency ranking for vocabulary selection | To be located | **To verify:** find a scan and confirm the date before relying on it. |
| `ancient` | Classical authors | Antiquity | Reading sentences | Record the public-domain edition per sentence | Cite author, work, and passage. |
| `original` | Written for Tirunculus | 2026– | Explanations, glosses, drill sentences, translations | — | Record the author. |

## Not sources

- In-copyright Latin textbooks of any kind, and decks, lists, or sites derived from them.
- Wiktionary (share-alike). Spot-checking a macron is fine; originating a record is not.
- Digital corpora and word lists with Creative Commons or unclear terms, unless added above with the licence recorded.

## Services

| Service | Used for | Terms confirmed |
|---|---|---|
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) speech model, run locally through `kokoro-js` (ONNX build: `onnx-community/Kokoro-82M-v1.0-ONNX`) | Synthesizing word and sentence clips from phonetic transcriptions | Apache 2.0, for both the model and the ONNX build, as stated on their Hugging Face pages on 29 November 2026. The licence allows the output to be stored and served publicly. The model is not a paid service; nothing is sent anywhere. |
