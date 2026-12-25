# Dither

Dithering draws many shades with few colors, by placing dots closer or further apart. Early computer
screens needed it. It fits this course: a simple rule, repeated many times, makes a rich picture.

![Example slides](preview-slides.png)

![Example handout](preview-handout.png)

## Principles

1. **Dither is for pictures.** Use it on openings and illustrations. Text, tables, code and diagrams
   stay on a plain background, so they are easy to read.
2. **Color has a meaning.** Blue explains, green shows an example, yellow warns.
3. **One strong element per page.** The rest stays quiet, with a lot of white space.
4. **Many colors in pictures, few in text.** The mountains change color with distance. A text page
   uses ink, and one color for each kind of note.
5. **Easy on the eyes.** Neighboring tones stay close to each other. Avoid black dots on bright colors.

## Colors

| Name | Value | Use |
| --- | --- | --- |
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

In a diagram, use the tints to fill shapes, and ink for text and arrows. Never use color alone to carry
information: add a label.

## Type

- **Atkinson Hyperlegible Next** for all text. The Braille Institute made it so that similar letters
  are easy to tell apart.
- **Atkinson Hyperlegible Mono** for code.

Both are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Handout (A4) |
| --- | --- | --- |
| Main title | 92 px | 34 pt |
| Section title | 46 px | 18 pt |
| Text | 32 px | 11.5 pt |
| Code | 23 px, or 20 px in a split slide | 9 pt |

## Notes

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Green | An example or something to try |
| `> [!WARNING]` | Yellow | A limit or a risk |

## Slide layouts

| Layout | Use |
| --- | --- |
| `<!-- _class: title -->` | First slide: the topic and its question, on 3 lines at most |
| `<!-- _class: section -->` | Opens a new part: a title on 2 lines at most |
| No class | One idea: a title and its content |
| `<!-- _class: split -->` | A title, then exactly two blocks side by side, such as code and a note |

The `split` layout fits lines of code up to 34 characters.

## Images

Turn a photo or a drawing into a dithered image:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color blue --cells 120
```

- `--color` is `multi` by default. Use `blue`, `green` or `yellow` for a quieter image, or to follow
  the meaning of colors.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Choose an image with one clear subject and strong contrast.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.
