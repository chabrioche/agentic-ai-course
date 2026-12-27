# Pixel

Big flat pixels, bright colors, a black bar and a few cats. It is the style of the other repositories of the
course's author, so a slide, a booklet and a README belong to the same family.

![Every slide layout](preview-slides.jpg)

The full example: [slides](example/slides.pdf), [lesson](example/handout.pdf) and
[lab](example/lab.pdf). Layouts, limits and diagrams are the same for every design: see [`design/README.md`](../README.md).

![Every page of a lesson and a lab](preview-booklets.jpg)

## Principles

1. **A slide is clear without the speaker.** Text is medium-sized, in full sentences, with strong contrast.
   Every diagram comes with its explanation. If the content does not fit, make two slides.
2. **The cats open, the content explains.** Scenes are for covers, openings and separations. Text, tables, code and
   diagrams stay on a plain white background, with only the head of the cat in the black bar.
3. **Color has a meaning.** Blue explains, green shows an example, yellow warns.
4. **Everything is flat and square.** No gradient, no shadow, no rounded box.
5. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#FFFFFF` | Background of slides and of the booklets |
| Ink | `#18181B` | Text, titles and the black bar |
| Orange | `#FA500F` | Bullets, large numbers and defined terms. Too light for small text |
| Blue | `#0550AE` | Links, "Note" and the `statement` layout |
| Blue tint | `#DFEEFF` | Background of notes, sky of the scenes and cover of a lesson |
| Green | `#4A7300` | "Tip" |
| Green tint | `#E6F5C4` | Background of tips |
| Yellow | `#8A5200` | "Warning" |
| Yellow tint | `#FFEDBD` | Background of warnings and of the key points |
| Bright yellow | `#FFC533` | The `activity` layout and the cover of a lab, behind ink text |
| Muted | `#5D6883` | Page numbers of the booklets and code comments |
| Line | `#D5DBE5` | Table lines |
| Surface | `#EEF4FC` | Background of code |

The scenes also use the brighter tones of the banners: orange `#FF8204`, green `#78B900` and blue `#2F81F7`.

In diagrams, bright yellow `#FFC533` is the model or the main part, blue `#CCE2FF` is people and inputs, and green
`#C5E57E` is tools and results. The dark version uses `#8A5200`, `#0550AE` and `#4A7300`, behind light text.

Links, labels and small text have a contrast of at least 4.5 on their background. Orange has a contrast of 3.4 on
white, which is enough only for large text and shapes.

Never use color alone to carry information: add a label.

## Type

- **Inter** for titles and for the black bar, as in the banners.
- **IBM Plex Sans** for text. Its letters stay easy to tell apart from far away, such as a capital I and a small l.
- **IBM Plex Mono** for code. It belongs to the same family as the text.

All are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Booklets (A4) |
| --- | --- | --- |
| Main title | 104 px | 46 pt |
| Slide or section title | 40 px | 20 pt |
| Text | 24 px, or 22 px under a diagram | 11 pt |
| Code | 22 px, or 20 px in a split slide | 9.5 pt |
| Black bar | 16 px | |
| Page number | 16 px | 9 pt |

## Notes

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Green | An example or something to try |
| `> [!WARNING]` | Yellow | A limit or a risk |

## Pictures

The pictures are drawn by scripts, cell by cell, so there is no image to look for. The characters are always the same:

- **the cat with a hard hat** does the work;
- **the kitten in its mug** watches and learns;
- **the dark cat** talks and asks questions;
- **the big cat** stretches or sleeps, when the work is done.

They live among desk objects: a laptop, books, mugs, a lamp and a window. Do not add other subjects or
characters, and do not make the cats speak: a bubble contains only dots or a question mark.

- **Openings**: each part of a presentation opens on another scene: the books, the discussion, the night, then the garden.
- **Covers**: a lesson has a pale blue cover, and a lab has a yellow one, with the workbench. The top of the picture
  disappears first when the text of the cover is long.
- **Night, books, question**: the pictures of the `picture` layout.
- **Strips**: on GitHub, a thin scene separates the sections of a lesson. Lessons share the same files, in order:
  `docs/images/sections/section-1.svg` to `section-8.svg`. The booklet does not show them, because each section starts
  a new page. The strips have their own background, so one file works in the light and dark modes of GitHub.
  They move on GitHub: the cats blink, breathe or move their tail. The movements are small, because the reader has text
  next to them. The pictures stay still for people who turned animations off, and the pictures of the PDFs never move.

`npm run scenes` draws all of them again after a change in `.claude/skills/export-pdf/scripts/scenes.mjs`. The cats, the
objects and the colors of the day are in `pixels.mjs`, in the same folder, and the banner of the main README uses them too.

## The main README

Its subject is a desk. In the banner, an agent works in the terminal of a laptop, while the city behind the window goes
from day to night. At the end of the page, the laptop is closed. Each lesson of the table has a picture that shows its
subject: a network of neurons for LLMs, a magnifier, a cat with a hard hat for agents, a tool for skills, the same cat
with its instructions, commands, tools and checks around it for the harness, and a checklist.

These pictures have their own background, so they look the same in the light and dark modes of GitHub, and the banner
can carry the title. They move in steps, and they stay still for people who turned animations off.
`npm run banner` draws them again in `docs/images/readme/`. The letters of the banner are shapes, in
`design/pixel/banner-words.json`, because GitHub does not load fonts in a picture.
