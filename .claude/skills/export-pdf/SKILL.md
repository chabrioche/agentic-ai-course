---
name: export-pdf
description: Use when generating or refreshing handout.pdf, slides.pdf or lab.pdf for a course topic, or when a PDF export fails.
---

# Export PDFs

Run from the root of the repository:

```bash
npm install                                            # first time only
npm run export -- 01-1-what-is-an-llm                    # lesson, slides and lab
npm run export -- 01-1-what-is-an-llm --only handout     # or: --only slides, --only lab
npm run export -- 01-1-what-is-an-llm --out /tmp/preview # write somewhere else
npm run export -- --example --design pixel             # every layout, in one design
```

The styles are in `design/pixel/`. Another folder of `design/` works with `--design <name>`.

| Source | Result | Style |
| --- | --- | --- |
| `README.md` | `handout.pdf` | `base.css` and `handout.css` |
| `slides/slides.md` | `slides/slides.pdf` | `base.css` and `slides.css` |
| `lab/README.md` | `lab/lab.pdf` | `base.css` and `handout.css` |

The headings of the templates decide the layout of the lesson and the lab: see "Booklets" in
`design/README.md`.

An export into the course folder stops if the source still contains `TODO`. Use `--out` to preview a
draft. A lab that is not written yet is skipped, unless you ask for it with `--only lab`.

## After each export

Turn the pages into images and look at them. Check for text that overflows a slide, missing images,
code cut on the right, and headings alone at the bottom of a page. Fix the Markdown, or the style in
`design/` if every topic has the problem, then export again.

Commit the PDF together with its source.

## Pictures

`npm run pictures` draws every gradient: the backgrounds of the slides, the covers, the strips between sections, the headers
of the lessons and labs, and the pictures of the main README. Run it after a change in `gradients.mjs` or `pictures.mjs`, or
when a lesson is added or renamed. `npm run diagrams` writes the dark version of the diagrams. Run it after a change in a
diagram. The rules are in `design/pixel/README.md`.

## If it fails

- **Chrome is not found**: install Chrome, or set `CHROME_PATH` to a Chrome or Chromium program.
- **Too much content on slide N**: shorten the slide or split it in two.
- **Too much text on the cover**: shorten the title, the introduction or the goals.
- **The slides do not follow the lesson**: the export lists the differences. Correct `slides.md`, because the lesson
  is the reference.
- **An image is missing**: the export names the file. Paths are relative to the Markdown file.
