---
name: export-pdf
description: Use when generating or refreshing handout.pdf or slides.pdf for a course topic, or when a PDF export fails.
---

# Export PDFs

Run from the root of the repository:

```bash
npm install                                            # first time only
npm run export -- 01-what-is-an-llm                    # handout and slides
npm run export -- 01-what-is-an-llm --only handout     # or: --only slides
npm run export -- 01-what-is-an-llm --out /tmp/preview # write somewhere else
npm run export -- --example --design dither            # every layout, in one design
```

The styles are in `design/dither/`. Another folder of `design/` works with `--design <name>`.

| Source | Result | Style |
| --- | --- | --- |
| `README.md` | `handout.pdf` | `base.css` and `handout.css` |
| `slides/slides.md` | `slides/slides.pdf` | `base.css` and `slides.css` |

An export into the course folder stops if the source still contains `TODO`. Use `--out` to preview a
draft.

## After each export

Turn the pages into images and look at them. Check for text that overflows a slide, missing images,
code cut on the right, and headings alone at the bottom of a page. Fix the Markdown, or the style in
`design/` if every topic has the problem, then export again.

Commit the PDF together with its source.

## Dithered images

`npm run dither -- <image> <output.png>` gives an image the style of the course. The options and the
rules for choosing an image are in `design/dither/README.md`.

## If it fails

- **Chrome is not found**: install Chrome, or set `CHROME_PATH` to a Chrome or Chromium program.
- **Too much content on slide N**: shorten the slide or split it in two.
- **An image is missing**: the export names the file. Paths are relative to the Markdown file.
