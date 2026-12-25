# Designs

Each folder is a complete visual style (a "charte graphique"). The slides and the PDF handouts take
their colors, fonts and layouts from it.

| Design | Use |
| --- | --- |
| [`dither/`](dither) | The default design of the course |

## What a design contains

- `README.md`: the rules. Read it before making slides, a handout or an image.
- `base.css`: colors, fonts and components shared by slides and handouts.
- `slides.css` and `handout.css`: the layout of each format.
- `example/`: a presentation and a handout that show every layout.
- `fonts/` and `backgrounds/`: files used by the CSS.

## Add a design

Copy `dither/` under a new name, then change its rules and styles. Keep the file names and the two
`@theme` lines, so that every lesson works with every design. Export with it:

```bash
npm run export -- 01-what-is-an-llm --design my-design
```

`npm run export -- --example --design my-design` shows all its layouts. To make it the default, change `DEFAULT_DESIGN` in `.claude/skills/export-pdf/scripts/design.mjs`.
