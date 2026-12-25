# Dither

Dithering draws many shades with few colors, by placing dots closer or further apart. Early computer
screens needed it. It fits this course: a simple rule, repeated many times, makes a rich picture.

![Every slide layout](preview-slides.png)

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

In a diagram, use ink for text and arrows, and thick lines. Never use color alone to carry information:
add a label.

## Type

- **Source Serif 4** for titles.
- **Atkinson Hyperlegible Next** for text. The Braille Institute made it so that similar letters are
  easy to tell apart.
- **Atkinson Hyperlegible Mono** for code.

All are free to share under the SIL Open Font License, included in `fonts/`. Titles are in sentence
case and aligned left.

| | Slides (1280 x 720) | Handout (A4) |
| --- | --- | --- |
| Main title | 120 px | 34 pt |
| Slide or section title | 60 px | 18 pt |
| Text | 42 px | 11.5 pt |
| Code | 33 px, or 29 px in a split slide | 9 pt |
| Page number | 24 px | 9 pt |

Text on a diagram or chart in a slide is at least 28 px high at the size of the slide.

## Notes

| Markdown | Color | Use it for |
| --- | --- | --- |
| `> [!NOTE]` | Blue | A definition or useful context |
| `> [!TIP]` | Olive | An example or something to try |
| `> [!WARNING]` | Gold | A limit or a risk |

## Slide layouts

[`example/slides/slides.md`](example/slides/slides.md) shows every layout, and
[`slides.pdf`](example/slides/slides.pdf) is the result. Copy a slide from it, then change the words.

| Layout | Use it to | Content |
| --- | --- | --- |
| `title` | Open the presentation | `#` topic, then its question. 3 short lines at most |
| `section` | Open a part | `#` title, on 2 lines at most |
| `statement` | Say the one sentence to remember | `#` sentence, then a short line |
| `definition` | Introduce a new term | `##` term, its meaning, then an optional detail |
| No class | Explain one idea | `##` title, then bullets, a table, an image or code |
| `compare` | Put two things side by side | `##` title, then twice: `###` name and one list or paragraph |
| `steps` | Show a process | `##` title, then a numbered list of 3 or 4 steps |
| `split` | Comment on code or a diagram | `##` title, then exactly two blocks |
| `![bg left:42%](...)` | Set a scene with a picture | An image on the side, `##` title and text |
| `number` | Make a number memorable | `#` number of 1 to 4 characters, then its meaning |
| `quiz` | Ask the room | `##` question, then a numbered list of 2 to 4 answers |
| `terminal` | Show a demo or a conversation | `##` title, then a `text` or code block |
| `activity` | Make students work | `##` "Your turn", `###` time, then a numbered list |
| `recap` | Close the presentation | `##` title, then 3 points |

Write the layout before the content of the slide: `<!-- _class: quiz -->`. A quiz takes two slides: the
question, then the same list with the right answer in `**bold**`.

### Rhythm

- Do not use the same layout more than 3 times in a row.
- Ask something of the room, with `quiz` or `activity`, about every 10 minutes.
- Use `statement` once or twice in a presentation. More often, it loses its effect.
- Choose the layout for the content. Do not add a slide only for variety.

### Landscapes

Each part opens on a different landscape: night peaks, dunes, a green valley, then a canyon. The export
chooses them in this order and starts again after the fourth. To choose one, write
`<!-- _class: section scene-3 -->`.

### Limits

On a slide, stay within these limits:

- a title of 35 characters, to stay on one line;
- 4 bullets of 8 words, or 3 bullets and a note;
- 8 lines of code, with 30 characters a line in a `split` slide and 50 in a normal one.

## Images

Turn a photo or a drawing into a dithered image:

```bash
npm run dither -- photo.jpg docs/images/NN-topic/photo.png
npm run dither -- photo.jpg docs/images/NN-topic/photo.png --color blue --cells 120
```

- `--color` is `multi` by default. Use `clay`, `blue` or `olive` for a quieter image, or to follow
  the meaning of colors.
- `--cells` is the number of dots across the image. Fewer dots give a stronger effect and less detail.
- Choose an image with one clear subject and strong contrast.
- Do not dither a screenshot, a chart or a diagram, because its text becomes hard to read.

`npm run dither -- --backgrounds` draws the landscapes again after a change in
`.claude/skills/export-pdf/scripts/dither.mjs`.
