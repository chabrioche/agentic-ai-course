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
3. **Color has a meaning.** Blue explains, green shows an example, yellow warns.
4. **Easy on the eyes.** Neighboring tones in a picture stay close to each other.
5. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#FFFFFF` | Background of slides and of the handout |
| Ink | `#1F2328` | Text, titles and the background of part slides |
| Blue | `#0969DA` | Links, bullets, "Note" |
| Blue tint | `#DDF4FF` | Background of notes |
| Green | `#1A7F37` | "Tip" |
| Green tint | `#DAFBE1` | Background of tips |
| Yellow | `#9A6700` | "Warning" |
| Yellow tint | `#FFF8C5` | Background of warnings |
| Muted | `#59636E` | Page numbers and code comments |
| Line | `#D1D9E0` | Table lines |
| Surface | `#F6F8FA` | Background of code |

The palette comes from [Primer](https://primer.style/), the design system of GitHub. Notes therefore
have the same colors in the PDF as in the lesson on GitHub. Dithered images also use lighter tones of
the same blue, green and yellow. Those are too light for text.

The `statement` layout uses `#FAE17D` behind very large ink text, and `activity` uses `#044F1E` behind white
text. In diagrams, yellow is the model or the main part, blue is people and inputs, and green is tools.

Text is in ink, which has a contrast above 15 on white. The colors of links and labels have a contrast of
at least 4.5. Use them for short and large words only on a slide.

Never use color alone to carry information: add a label.

## Type

- **IBM Plex Sans** for titles and text. Its letters stay easy to tell apart from far away, such as a
  capital I and a small l.
- **IBM Plex Mono** for code. It belongs to the same family.

Both are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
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
| `> [!TIP]` | Green | An example or something to try |
| `> [!WARNING]` | Yellow | A limit or a risk |

## Pictures

- **Openings**: each part of a presentation opens on other mountains: night peaks, dunes by a lake, a
  green valley, then a canyon.
- **Peaks, valley, dunes**: the pictures of the `picture` layout.

The mountains change color with distance: blue, then green, then yellow. Do not add other subjects, such
as planets, plants or objects.

`npm run dither -- --backgrounds` draws them again after a change in
`.claude/skills/export-pdf/scripts/dither.mjs`.

To give the same style to your own photo of a mountain:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color blue --cells 120
```

- `--color` is `multi` by default. Use `blue`, `green` or `yellow` for a quieter image.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.
