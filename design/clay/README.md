# Clay

Hand-drawn pictures on flat, warm colors, with a lot of empty space. Color shapes are a little out of
line with their ink outlines, like a print made by hand.

![Every slide layout](preview-slides.jpg)

![Example handout](preview-handout.png)

The full example: [slides](example/slides.pdf) and [handout](example/handout.pdf). Layouts, limits and
diagrams are the same for every design: see [`design/README.md`](../README.md).

This design is inspired by the public website of Anthropic. It does not use its logo, fonts or
pictures: the fonts are open ones, and the pictures were drawn for this course. Do not add the logo or
the name of Anthropic as decoration. This course is not an official one, and must not look like it is.

## Principles

1. **Flat color.** No gradients, no shadows, no texture.
2. **One color per opening.** Clay, heather, cactus, then periwinkle. Text pages stay ivory.
3. **Ink everywhere.** Text, outlines and arrows are in the same near-black.
4. **Cards without borders.** Rounded corners and a flat background are enough.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Ivory | `#FAF9F5` | Background of slides. The handout stays white for printing |
| Ink | `#141413` | Text, titles and outlines |
| Clay | `#D97757` | Openings, `statement` slides and pictures |
| Dark clay | `#C6613F` | Terms and numbers in very large text |
| Clay for text | `#9C4424` | Links and bullets |
| Heather | `#CBCADB` | "Note", people and inputs in diagrams |
| Cactus | `#BCD1CA` | "Tip", activities, tools in diagrams |
| Coral | `#EBCECE` | "Warning" |
| Periwinkle | `#CDE2FB` | Openings |
| Oat | `#E3DACC` | Pictures |
| Olive | `#788C5D` | Leaves |
| Surface | `#F0EEE6` | Cards and code in the handout |

Never use color alone to carry information: add a label.

## Type

- **Hanken Grotesk**, bold, for titles and labels.
- **Source Serif 4** for text.
- **JetBrains Mono** for code.

All are free to share under the SIL Open Font License, included in `fonts/`.

## Pictures

Mountains, planets and plants, as SVG files in `backgrounds/`. To draw another one, use ink lines of 5 to
6 px with round ends, two or three flat colors, and move each color shape 5 px away from its outline.
