# Poster

Black, white and one strong color. A bold typeface, a strict grid and very large numbers. The style follows the Swiss posters and
the technical manuals of the 20th century: it is made to be read from far away, in a lecture hall.

The full example: [slides](example/slides.pdf), [lesson](example/handout.pdf) and
[lab](example/lab.pdf). Layouts, limits and diagrams are the same for every design: see [`design/README.md`](../README.md).

## Principles

1. **A slide is clear at first reading.** One idea, a few words in large letters, or one figure with its caption.
2. **The grid holds the page.** A thick black line is at the top of every slide and of every header. Text is aligned left.
3. **One color in the documents.** Slides and booklets are black, white and blue. The other colors are only on GitHub.
4. **Numbers are the decoration.** The number of the lesson and the number of the part are very large. There is no
   illustration, no character, no gradient and no emoji. A real photo is possible when it shows an example of the text: see
   "Photos" in [`design/README.md`](../README.md).
5. **Everything is flat.** No shadow, no rounded box, no transparency except the number behind a title.
6. **The style is neutral.** It must not look like the brand of an LLM vendor.

## Colors

<table>
  <tr>
    <th align="left" width="180">Name</th>
    <th align="left" width="180">Value</th>
    <th align="left" width="640">Use</th>
  </tr>
  <tr>
    <td>Page</td>
    <td><code>#FFFFFF</code></td>
    <td>Background of slides and of the booklets</td>
  </tr>
  <tr>
    <td>Ink</td>
    <td><code>#111111</code></td>
    <td>Text, titles, lines, and the background of the openings of parts and of the cover of a lab</td>
  </tr>
  <tr>
    <td>Blue</td>
    <td><code>#1437E6</code></td>
    <td>The title slide and the cover of a lesson, large numbers, defined terms, links, bullets and checks</td>
  </tr>
  <tr>
    <td>Blue tint</td>
    <td><code>#CDD5FF</code></td>
    <td>The model or the main part in a diagram</td>
  </tr>
  <tr>
    <td>Surface</td>
    <td><code>#F2F2F2</code></td>
    <td>Background of code, of notes and of the key points</td>
  </tr>
  <tr>
    <td>Red</td>
    <td><code>#E4002B</code></td>
    <td>On GitHub only</td>
  </tr>
  <tr>
    <td>Yellow</td>
    <td><code>#FFD400</code></td>
    <td>On GitHub only</td>
  </tr>
</table>

On GitHub, each lesson has one full color: red, yellow, blue, then black, in the order of the lessons. The header of a lesson, the
header of its lab and its square in the main README share this color. Text is white on red, blue and black, and black on yellow.

Diagrams look like the figures of a scientific article: a dark outline around each box, and pale tints. Pale blue is the model or
the main part, white is people and inputs, and pale gray is tools and results.

Text has a contrast of at least 4.5 on its background. Never use color alone to carry information: add a label.

## Type

- **Archivo** for titles and text. Titles are in weight 800, large numbers in weight 900, and text in weight 400.
- **IBM Plex Mono** for code.

Both are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence case and aligned left.
Letters are a little closer in titles.

| | Slides (1280 x 720) | Booklets (A4) |
| --- | --- | --- |
| Main title | 128 px, or 96 px for a long title | 54 pt |
| Slide or section title | 46 px | 25 pt, or 20 pt in a lab |
| Text | 30 px, or 26 px on a slide with a table and under a diagram | 10.2 pt |
| Code | 22 px, or 20 px in a split slide | 9.5 pt |
| Line at the top and page number | 18 px | 8.5 pt |

## Notes

| Markdown | Look | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Gray, with a black line on the left | A definition or useful context |
| `> [!TIP]` | White with a black outline and a blue line | An example, something to try, or the "Go further" references at the end of a section |
| `> [!WARNING]` | Gray with a black line | A limit or a risk |

## Logo

<img alt="The logo" src="../../docs/images/logo/logo-light.svg" width="160">

The logo is a square made of four squares: red, black with a yellow disc, yellow with a black quarter of a circle, and blue with a
white quarter of a circle. Its shapes move slowly on GitHub. It has its own colors, so the same picture works on a light page and on a dark page. Show it at 48 px
or more, and do not change it by hand: `pictures.mjs` draws it.

## Pictures

The pictures are drawn by a script, so there is no image to look for. They are only on GitHub: slides and booklets take their
colors and their large numbers from the CSS files.

- **The banner of the main README**: the title alone, in two lines, and the logo. No subtitle.
- **Headers**: a lesson or a lab opens with a picture in the color of the lesson: its number, the word "Lesson" or "Lab", then its
  title. The Markdown is `<h1><img alt="The title" src="..." width="100%"></h1>`, on the first line. The script reads the title
  and the name of the file there, and the booklet uses the `alt` text as its title.
- **Squares**: in the table of the main README, the number of each lesson in its color.
- **Strips**: a black line with a block of color separates the sections of a lesson or a lab. Lessons share the same files, in
  order: `docs/images/sections/section-1.svg` to `section-8.svg`. The booklet does not show them, because each section starts
  a new page.

**Motion**: the banner and the headers move a little. A quarter of a circle turns by a quarter of a turn, or a disc goes to the
next corner of its square, then the shape waits a few seconds. Text never moves. The shapes stay still for a reader who asked
their system to reduce motion. Slides, booklets and diagrams do not move.

A picture on GitHub cannot load a font. The titles are drawn with the outlines of Archivo, in `letters.mjs`.

`npm run pictures` draws all of them again. In `.claude/skills/export-pdf/scripts/`, `pictures.mjs` contains the colors and the
shape of each picture.

Badges use the same colors. A topic badge is red, yellow or blue. A link badge is black, with its icon in a yellow square. They are files in `docs/images/badges/`.
