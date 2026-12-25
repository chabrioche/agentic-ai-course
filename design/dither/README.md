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
3. **Color has a meaning.** Blue explains, olive shows an example, gold warns.
4. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#FAF9F5` | Background of slides. The handout stays white for printing |
| Ink | `#141413` | Text, titles and the background of part slides |
| Clay | `#8A3418` | Links, bullets and code |
| Blue | `#24507A` | "Note" |
| Olive | `#435230` | "Tip" |
| Gold | `#664700` | "Warning" |
| Muted | `#4F4D46` | Page numbers and code comments |
| Line | `#D9D6CA` | Table lines |
| Surface | `#F0EEE6` | Background of code in the handout |

The style is inspired by Claude Code: a warm page, clay, serif titles, dark terminals and boxes with a
thin border. Do not use the logo, mascot or name of Claude or Anthropic as decoration: this course is
not an official one.

Dithered images use the brighter tones `#D97757`, `#6A9BCC` and `#788C5D`. They are too light for text on a pale
background. The `statement` layout uses `#D97757` behind very large ink text.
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
| `> [!TIP]` | Olive | An example or something to try |
| `> [!WARNING]` | Gold | A limit or a risk |

## Pictures

- **Mountains**: each part of a presentation opens on another landscape: night peaks, dunes, a green
  valley, then a canyon.
- **Planet, plant, mountain**: the pictures of the `picture` layout.

`npm run dither -- --backgrounds` draws them again after a change in
`.claude/skills/export-pdf/scripts/dither.mjs` or in `sources/`.

To give the same style to your own photo of a mountain, a planet or a plant:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color olive --cells 120
```

- `--color` is `multi` by default. Use `clay`, `blue` or `olive` for a quieter image.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.
