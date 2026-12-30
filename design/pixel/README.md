# Pixel

Pixel gradients that start from blue, thin lines and a lot of empty space. The style is made for a lecture hall: it is quiet, professional and
easy to read from far away.

![Every slide layout](preview-slides.jpg)

The full example: [slides](example/slides.pdf), [lesson](example/handout.pdf) and
[lab](example/lab.pdf). Layouts, limits and diagrams are the same for every design: see [`design/README.md`](../README.md).

![Every page of a lesson and a lab](preview-booklets.jpg)

## Principles

1. **A slide is clear without the speaker.** Text is medium-sized, in full sentences, with strong contrast.
   Every diagram comes with its explanation. If the content does not fit, make two slides.
2. **The gradient frames, the content explains.** Gradients are for covers, openings and separations. Text, tables, code and
   diagrams stay on a plain white background.
3. **The style is neutral.** Text, diagrams, slides and booklets are blue, white or gray. On GitHub, each lesson has its
   own colors: see "Palettes". Every palette starts from the same dark blue, so a picture never has only yellow, orange and
   red: some vendors use a ramp of these colors as their brand.
4. **No characters, objects or emoji.** The only decoration is a gradient. The logo, with its small agent, and the signs of the
   lessons are the only drawings: see "Logo". A real photo is possible when it shows an example of
   the text: see "Photos" in [`design/README.md`](../README.md).
5. **Everything is flat and square.** A gradient is a grid of flat squares, never a smooth transition. No shadow, no rounded
   box. Thin lines hold the page.
6. **One strong element per page.** The rest stays quiet, with a lot of empty space.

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
    <td><code>#101A33</code></td>
    <td>Text, titles, and the background of covers and openings</td>
  </tr>
  <tr>
    <td>Blue</td>
    <td><code>#0B4FA8</code></td>
    <td>Links, bullets, large numbers, defined terms, "Note", "Tip", checks and the <code>statement</code> layout</td>
  </tr>
  <tr>
    <td>Blue tint</td>
    <td><code>#EEF4FC</code></td>
    <td>Background of notes and of the <code>activity</code> layout</td>
  </tr>
  <tr>
    <td>Light blue</td>
    <td><code>#8FB8F2</code></td>
    <td>Small labels on ink, and the outline of tips</td>
  </tr>
  <tr>
    <td>Muted</td>
    <td><code>#5A6680</code></td>
    <td>Footers, page numbers and code comments</td>
  </tr>
  <tr>
    <td>Line</td>
    <td><code>#D5DBE5</code></td>
    <td>Table lines</td>
  </tr>
  <tr>
    <td>Surface</td>
    <td><code>#F2F5FA</code></td>
    <td>Background of code and of the key points</td>
  </tr>
</table>

The gradients go from ink to pale blue `#CFE1FB`, or from white to blue at the end of a presentation.

### Palettes

A palette is a list of nine colors, from ink to a pale color. On GitHub, the header of a lesson, the header of its lab and
its square in the main README share one palette, and the box and the sign take the same colors. The lessons take the
palettes in order, so two lessons side by side never have the same colors.

<table>
  <tr>
    <th align="left" width="180">Palette</th>
    <th align="left" width="450">From ink and blue to</th>
    <th align="left" width="370">Lessons</th>
  </tr>
  <tr>
    <td><code>violet</code></td>
    <td>violet, then pink</td>
    <td>1.0 and 5</td>
  </tr>
  <tr>
    <td><code>teal</code></td>
    <td>turquoise, then pale green</td>
    <td>1.1 and 6, the banner of the main README, and the AI news</td>
  </tr>
  <tr>
    <td><code>amber</code></td>
    <td>amber, only for the two palest bands</td>
    <td>1.2 and 7</td>
  </tr>
  <tr>
    <td><code>lime</code></td>
    <td>cyan, then pale yellow</td>
    <td>2 and 8</td>
  </tr>
  <tr>
    <td><code>dusk</code></td>
    <td>violet, coral, then amber</td>
    <td>3 and 9</td>
  </tr>
  <tr>
    <td><code>blue</code></td>
    <td>pale blue</td>
    <td>4, the preface, the slides and the booklets</td>
  </tr>
</table>

The colors are in `PALETTES`, in `gradients.mjs`. Do not choose the colors of one picture by hand: add a palette there.

Diagrams look like the figures of a scientific article: a dark outline around each box, and pale tints. Pale blue `#C9DAF2` is the model or
the main part, white is people and inputs, and pale gray `#EDF0F5` is tools and results. The dark version uses `#1F4A8F`, the dark
background and `#2B3448`, with a light outline and light text.

Text has a contrast of at least 4.5 on its background.

Never use color alone to carry information: add a label.

## Type

- **Inter** for titles, in medium weight.
- **IBM Plex Sans** for text. Its letters stay easy to tell apart from far away, such as a capital I and a small l.
- **IBM Plex Mono** for code, and for footers and small labels in capital letters. It belongs to the same family as the text.

All are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Booklets (A4) |
| --- | --- | --- |
| Main title | 96 px | 46 pt |
| Slide or section title | 44 px | 24 pt, or 20 pt in a lab |
| Text | 30 px, 27 px next to a picture, or 26 px on a slide with a table and in a list under a diagram | 10.5 pt |
| Code | 22 px, or 20 px in a split slide | 9.5 pt |
| Footer and page number | 14 px | 8 pt |

## Notes

| Markdown | Look | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Pale blue | A definition or useful context |
| `> [!TIP]` | White with a blue outline | An example, something to try, or the "Go further" references at the end of a section |
| `> [!WARNING]` | Gray with a dark line | A limit or a risk |

## Logo

<img alt="The logo on a light page" src="../../docs/images/logo/logo-light.svg" width="160"> <img alt="The logo on a dark page" src="../../docs/images/logo/logo-dark.svg" width="160">

The logo is a small agent that comes out of an open box. A **black box** is a system that we use without knowing what happens
inside. Here the box is open: the courses open it and show what is inside.

- **The agent is the only character**: it is a square head with two eyes, without a mouth or an expression. Do not draw it in
  another place, and do not add other characters.
- **The logo moves**: the agent goes down into the box and comes out again, about every 9 seconds. It is the only drawing that
  moves. The [pictures of OpenCode](../README.md#pictures-of-opencode) do not move. The logo stays still for a reader who asked their system to reduce motion, and in a PDF.
- **The sign of a lesson**: each lesson has a smaller box with its own sign above it, such as a prompt for prompt engineering
  or a loop for loop engineering. The sign does not move. It is in the header of the lesson and of its lab, and in the table
  of the main README.
- **Two files**: `docs/images/logo/logo-light.svg` is for a light page and `logo-dark.svg` for a dark page. In a header, the
  logo is on the dark background of the picture, so one file works in both modes of GitHub.
- **Size**: show the logo at 48 px or more.
- **Do not change it by hand**: the logo is drawn square by square by `logo.mjs`, like the other pictures. To add a lesson,
  add its sign to `SIGNS` in this file, in a square of 19 by 19. A lesson without a sign shows the agent.

## Pictures

The pictures are drawn by a script, square by square, so there is no image to look for. There are two kinds of gradient.
In the slides, the booklets and the strips, the squares are large and each one takes the color of its place, with a small
random difference from its neighbors. In the headers, the squares are small and the colors make flat bands, one above the
other: the edge of a band goes up and down by steps, and no square stands alone. The result is the same each time the script
runs. These pictures do not move, except the logo.

- **Openings**: each part of a presentation opens on a gradient that comes from another side. The export chooses them in order.
- **Covers**: the gradient rises from the bottom, on the title slide and on the booklets.
- **Up, down, side**: the panels of the `picture` layout, named after the direction of the gradient.
- **Strips**: on GitHub, a thin gradient separates the sections of a lesson or a lab. Lessons share the same files, in order:
  `docs/images/sections/section-1.svg` to `section-8.svg`. The booklet does not show them, because each section starts
  a new page.
- **Headers**: on GitHub, a lesson or a lab opens with a picture that carries the box and the sign of the lesson, then its
  title, without any other text. The Markdown is
  `<h1><img alt="The title" src="..." width="100%"></h1>`, on the first line. The script reads the title and the name of the file
  there, and the booklet uses the `alt` text as its title. The picture has the palette of its lesson, and the place where
  the bands are highest moves from left to right, from the first lesson to the last.
- **The main README**: a banner with the logo and the title, a square with the sign of each lesson in its palette, and a
  strip at the end.

The strips, headers and squares have their own background, so one file works in the light and dark modes of GitHub.

`npm run pictures` draws all of them again. In `.claude/skills/export-pdf/scripts/`, `gradients.mjs` contains the colors, the palettes
and the gradients, `logo.mjs` contains the logo and the signs, and `pictures.mjs` contains the shape of each picture.

Badges are blue or gray, with a label in ink. They are files in `docs/images/badges/`.
