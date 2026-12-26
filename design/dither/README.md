# Dither

Dithering draws many shades with few colors, by placing dots closer or further apart. Early computer
screens needed it. It fits this course: a simple rule, repeated many times, makes a rich picture.

![Every slide layout](preview-slides.jpg)

The full example: [slides](example/slides.pdf), [lesson](example/handout.pdf) and
[lab](example/lab.pdf). Layouts, limits and diagrams are the same for every design: see [`design/README.md`](../README.md).

![Every page of a lesson and a lab](preview-booklets.jpg)

## Principles

1. **A slide is clear without the speaker.** Text is medium-sized, in full sentences, with strong contrast.
   Every diagram comes with its explanation. If the content does not fit, make two slides.
2. **Dither is for pictures.** Use it on openings and illustrations. Text, tables, code and diagrams
   stay on a plain background.
3. **Color has a meaning.** Blue explains, green shows an example, yellow warns.
4. **Easy on the eyes.** Neighboring tones in a picture stay close to each other.
5. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#FFFFFF` | Background of slides and of the booklets |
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

The `statement` layout and the key points of a lesson use `#FAE17D` behind ink text. The `activity`
layout and the cover of a lab use `#044F1E` behind white text. In diagrams, yellow is the model or the main part, blue is people and inputs, and green is tools.

Text is in ink, which has a contrast above 15 on white. The colors of links and labels have a contrast of
at least 4.5. Use them for short and large words only on a slide.

Never use color alone to carry information: add a label.

## Type

- **IBM Plex Sans** for titles and text. Its letters stay easy to tell apart from far away, such as a
  capital I and a small l.
- **IBM Plex Mono** for code. It belongs to the same family.

Both are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Booklets (A4) |
| --- | --- | --- |
| Main title | 104 px | 46 pt |
| Slide or section title | 40 px | 20 pt |
| Text | 24 px, or 22 px under a diagram | 11 pt |
| Code | 22 px, or 20 px in a split slide | 9.5 pt |
| Page number | 18 px | 9 pt |

## Notes

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Green | An example or something to try |
| `> [!WARNING]` | Yellow | A limit or a risk |

## Pictures

- **Openings**: each part of a presentation opens on other mountains: night peaks, dunes by a lake, a
  green valley, then a canyon.
- **Covers**: a lesson opens on day mountains under a white sky, and a lab on green mountains under a
  dark one. The picture gets shorter when the text of the cover is long.
- **Peaks, valley, dunes**: the pictures of the `picture` layout.

The mountains change color with distance: blue, then green, then yellow. Do not add other subjects, such
as planets, plants or objects.

`npm run dither -- --backgrounds` draws them again after a change in
`.claude/skills/export-pdf/scripts/dither.mjs`.

The main README uses neither dither nor mountains. It has the style of the other repositories of the course's
author: big flat pixels, bright colors, a black bar and a large title. Its subject is a desk. In the banner, an agent
works in the terminal of a laptop, while the city behind the window goes from day to night. At the end of the page,
the laptop is closed. Each lesson of the table has a picture that shows its subject: a network of neurons for LLMs, a
magnifier, a cat with a hard hat for agents, a tool for skills, the same cat with
its instructions, commands, tools and checks around it for the harness, and a checklist.

These pictures have their own background, so they look the same in the light and dark modes of GitHub, and the banner
can carry the title. They move in steps, and they stay still for people who turned animations off.
`npm run banner` draws them again in `docs/images/readme/`. The letters of the banner are shapes, in
`design/dither/banner-words.json`, because GitHub does not load fonts in a picture.

A lesson has a thin strip of mountains above each numbered section and above the key points, to separate them
on GitHub. The strips have no text, so all lessons share the same files, in order: `docs/images/sections/section-1-light.png`
and `section-1-dark.png`, up to 8. The booklet does not show them, because each section starts a new page.
In light mode their colors are stronger than on the covers, because pale mountains
disappear on a white page.
`npm run dither -- --sections` draws them again.

To give the same style to your own photo of a mountain:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color blue --cells 120
```

- `--color` is `multi` by default. Use `blue`, `green` or `yellow` for a quieter image.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.
