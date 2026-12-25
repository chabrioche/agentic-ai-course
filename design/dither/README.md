# Dither

Dithering draws many shades with few colors, by placing dots closer or further apart. Early computer
screens needed it. It fits this course: a simple rule, repeated many times, makes a rich picture.

![Every slide layout](preview-slides.jpg)

The full example: [slides](example/slides.pdf) and [handout](example/handout.pdf). Layouts, limits and
diagrams are the same for every design: see [`design/README.md`](../README.md).

![Example handout](preview-handout.png)

## Principles

1. **The last row can read it.** Slides are made for a lecture hall: large text, few words and strong
   contrast. If the content does not fit, make two slides. Never make the text smaller.
2. **Dither is for pictures.** Use it on openings and illustrations. Text, tables, code and diagrams
   stay on a plain background.
3. **Color has a meaning.** Blue explains, slate shows an example, gold warns.
4. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#F7FAFC` | Background of slides. The handout stays white for printing |
| Ink | `#0F1B2D` | Text, titles, code slides, the first and the fourth openings |
| Blue | `#1D5585` | Links, bullets, code and "Note" |
| Slate | `#24414A` | "Tip" and the `activity` layout |
| Gold | `#5C4300` | "Warning" and numbers in code |
| Muted | `#46566A` | Page numbers and code comments |
| Line | `#CCD8E2` | Table lines |
| Surface | `#E9F0F5` | Background of code in the handout |

Dithered images use the brighter tones `#5B9BD0`, `#EEBF4E` and `#85A9B3`. They are too light for text on a
pale background. The `statement` layout uses yellow, `#F2C550`, behind very large ink text.

In diagrams, yellow is the model or the main part, blue is people and inputs, and slate is tools.

Every text color in the table has a contrast of at least 7 on its background, because projectors make
colors look paler.

Never use color alone to carry information: add a label.

## Type

- **Source Serif 4** for titles.
- **Atkinson Hyperlegible Next** for text. The Braille Institute made it so that similar letters are
  easy to tell apart.
- **Atkinson Hyperlegible Mono** for code.

All are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Handout (A4) |
| --- | --- | --- |
| Main title | 104 px | 34 pt |
| Slide or section title | 52 px | 18 pt |
| Text | 34 px | 11.5 pt |
| Code | 27 px, or 24 px in a split slide | 9 pt |
| Page number | 20 px | 9 pt |

## Notes

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Slate | An example or something to try |
| `> [!WARNING]` | Gold | A limit or a risk |

## Pictures

- **Openings**: each part of a presentation opens on another landscape: night peaks, dunes, slate peaks,
  then a signal.
- **Peaks, dunes, signal**: the pictures of the `picture` layout. The signal is a set of lines that look
  like both a mountain range and a recording.

Do not add other subjects, such as planets, plants or objects.

What keeps them clean:

- at most three mountain ranges, or seven lines;
- one light color and one dark color for each range, never more;
- a plain edge at the top of each range, with the dots below it;
- an empty sky, where the title goes.

`npm run dither -- --backgrounds` draws them again after a change in
`.claude/skills/export-pdf/scripts/dither.mjs`.

To give the same style to your own photo of a mountain:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color blue --cells 120
```

- `--color` is `multi` by default. Use `blue`, `gold` or `slate` for a quieter image.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.
