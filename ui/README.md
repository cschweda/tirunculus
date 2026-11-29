# UI mockups

Static design mockups for Tirunculus. They are the visual reference for the build: dark ground, strict grid, hairline rules, one amber accent, and the ending of every form highlighted.

They are plain HTML with inline styles. Open them in a browser. **They are not production code** and should not be copied into the app; the tokens and layout rules they follow are in `docs/DESIGN.md` sections 3.1 and 10.2.

| Page | Screenshot | Shows |
|---|---|---|
| `course-map.html` | `screens/course-map.png` | Home. Ten parts, fifty chapters, a green check on each completed chapter, the current chapter in amber. |
| `chapter.html` | `screens/chapter.png` | Chapter 11. The declension table in the house layout (cases down the left, one column per word, singular above plural), the play menu, vocabulary with play buttons, drills, reading, and the chapter test. |
| `table-drill.html` | `screens/table-drill.png` | A working table drill for two nouns. Type in the cells; answers are marked when you leave a cell. |

Notes:

- Progress figures and scores are invented for illustration.
- The play buttons and the play menu are drawn but silent. Audio is designed in `docs/DESIGN.md` section 9.
- The pages load Inter and Inter Tight from Google Fonts and fall back to system fonts offline.
- The two quoted sentences (Seneca, *Epistulae* 7.8; Vergil, *Eclogae* 10.69) should be checked against an edition before they are used as course content.
