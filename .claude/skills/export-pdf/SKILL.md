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
```

| Source | Result | Style |
| --- | --- | --- |
| `README.md` | `handout.pdf` | `templates/handout.css` |
| `slides/slides.md` | `slides/slides.pdf` | `templates/slides-theme.css` |

An export into the course folder stops if the source still contains `TODO`. Use `--out` to preview a
draft.

## After each export

Turn the pages into images and look at them. Check for text that overflows a slide, missing images,
code cut on the right, and headings alone at the bottom of a page. Fix the Markdown, or the style in
`templates/` if every topic has the problem, then export again.

Commit the PDF together with its source.

## If it fails

- **Chrome is not found**: install Chrome, or set `CHROME_PATH` to a Chrome or Chromium program.
- **An image is missing**: the export names the file. Paths are relative to the Markdown file.
