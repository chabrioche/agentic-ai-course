# Pixel

A pixel cat in a small frame, thin lines and a lot of empty space. The two cats are those of the
course's author: a tabby cat and a black cat. The rest is quiet, because the course compares LLM vendors and must not look
like one of them.

![Every slide layout](preview-slides.jpg)

The full example: [slides](example/slides.pdf), [lesson](example/handout.pdf) and
[lab](example/lab.pdf). Layouts, limits and diagrams are the same for every design: see [`design/README.md`](../README.md).

![Every page of a lesson and a lab](preview-booklets.jpg)

## Principles

1. **A slide is clear without the speaker.** Text is medium-sized, in full sentences, with strong contrast.
   Every diagram comes with its explanation. If the content does not fit, make two slides.
2. **The cat signs, the content explains.** A cat is small and stays in its frame. It is for covers, openings and
   separations. Text, tables, code and diagrams stay on a plain white background.
3. **The style is neutral.** Do not use orange, and do not make a ramp from yellow to red: some vendors use these
   colors as their brand.
4. **Color has a meaning.** Blue explains, green shows an example, yellow warns.
5. **Everything is flat and square.** No gradient, no shadow, no rounded box. Thin lines hold the page.
6. **One strong element per page.** The rest stays quiet, with a lot of empty space.

## Colors

| Name | Value | Use |
| --- | --- | --- |
| Page | `#FFFFFF` | Background of slides and of the booklets |
| Ink | `#101A33` | Text, titles, and the background of covers and openings |
| Blue | `#0B4FA8` | Links, bullets, large numbers, defined terms, "Note" and the `statement` layout |
| Blue tint | `#EEF4FC` | Background of notes |
| Pale blue | `#CFE1FB` | The `activity` layout, behind ink text |
| Green | `#2F6B3C` | "Tip" |
| Green tint | `#E9F3EA` | Background of tips |
| Yellow | `#8A5200` | "Warning" |
| Yellow tint | `#FFF4D6` | Background of warnings |
| Signal yellow | `#FFC533` | The small dots of the pictures, and labels on ink. Never a large area |
| Muted | `#5A6680` | Footers, page numbers and code comments |
| Line | `#D5DBE5` | Table lines |
| Surface | `#F2F5FA` | Background of code and of the key points |

The pictures use five blues, from `#CFE1FB` to `#0B4FA8`, on a dark blue background.

In diagrams, blue `#8FB8F2` is the model or the main part, yellow `#FFE08A` is people and inputs, and gray `#E3E8F1` is
tools and results. The dark version uses `#1F5FBF`, `#7A5900` and `#3B4660`, behind light text.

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

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Green | An example, something to try, or the "Go further" references at the end of a section |
| `> [!WARNING]` | Yellow | A limit or a risk |

## Pictures

The pictures are drawn by scripts, cell by cell, so there is no image to look for. The characters are always the same two cats:

- **the tabby cat** does the work, with a hard hat. It stretches or sleeps when the work is done;
- **the black cat** asks questions. It also watches and learns from its mug.

Their frame has a pale background, because the black cat would disappear on dark blue.

Around the frame, dotted wires and small squares with a white sign show what a model works with: a document, code,
numbers, a message, a key or an action. Do not add other subjects or characters, and do not make the cats speak.

- **Openings**: each part of a presentation opens on another picture. The export chooses them in order.
- **Covers**: the cat is in the middle of a circuit, on the title slide and on the booklets.
- **Night, books, question**: the pictures of the `picture` layout.
- **Strips**: on GitHub, a thin picture separates the sections of a lesson or a lab. Lessons share the same files, in order:
  `docs/images/sections/section-1.svg` to `section-8.svg`. The booklet does not show them, because each section starts
  a new page. The strips have their own background, so one file works in the light and dark modes of GitHub.
  They move on GitHub: a yellow signal runs along the wire in 4 seconds, and lights up the dots, the tiles and the
  frames that it passes. The cats blink, breathe or move their tail. Only one signal moves at a time, because the reader
  has text next to it. The pictures stay still for people who turned animations off, and
  the pictures of the PDFs never move.
- **Headers**: on GitHub, a lesson or a lab can open with a picture that carries its title, like the main README. Each one has
  its own scene, about its subject, with the two cats and no other text. The Markdown is
  `<h1><img alt="The title" src="..." width="100%"></h1>`: the booklet uses the `alt` text as its title. Draw the scene in
  `headers.mjs`, in the folder of the scripts below, then run `npm run headers`. Header files have their own background,
  so one file works in the light and dark modes of GitHub.

`npm run scenes` draws all the others again after a change in `.claude/skills/export-pdf/scripts/scenes.mjs`. In the same
folder, `pixels.mjs` contains the cats, and `drawings.mjs` contains the frame, the wires and the tiles.

## The main README

The banner shows a desk under the title, without any other text: an agent works in the terminal of a laptop, the black
cat looks out of its mug, and the tabby cat sits on the books. The day passes behind the window. At the end of the page,
it is night and both cats sleep. Each lesson of the table has a picture that shows its subject: a chip with squares inside each other for AI, a network of neurons for
LLMs, a magnifier, the tabby cat for agents, a tool for skills, the same cat with its instructions, commands, tools and
checks around it for the harness, and a checklist.

These pictures have their own background, so they look the same in the light and dark modes of GitHub, and the banner
can carry the title. The banner and the last strip move, and they stay still for people who turned animations off. They
are drawings of their own, `banner.svg` and `footer.svg` in `docs/images/readme/`: change them there. `npm run banner`
draws the pictures of the lessons again.

The other repositories of the author use the same colors and cats. Each header has its own scene, which shows the
subject of the repository, and only its title as text. Their badges are blue: `#0B4FA8` and `#2468CC`, with a label in
`#101A33`.
