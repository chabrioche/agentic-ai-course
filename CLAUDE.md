# Agentic AI Course

Learning materials about LLMs and agents, for students and for people who use LLMs at work.
Claude helps the author write lessons, slides, PDF handouts, code examples and labs.

## Structure

- `courses/NN-topic/`: one folder per topic, numbered in the order of the course.
  `01-0-what-is-ai` is lesson 1.0, `01-1-what-is-an-llm` is lesson 1.1, and
  `01-2-run-and-choose-an-llm` is lesson 1.2. `00-preface` contains the author's personal convictions, in the first person,
  and has no slides or lab.
  - `README.md`: the lesson. It is the source of truth for the other materials.
  - `slides/slides.md`: Marp source. `slides/slides.pdf` is generated from it.
  - `handout.pdf`: generated from the lesson's `README.md`.
  - `code/`: runnable examples that the lesson explains, with their own `README.md`.
  - `lab/`: hands-on work, with the instructions in `README.md`, the files to begin with in
    `starter/`, and the answer in `solution/`. Solutions are visible to students. `lab.pdf` is
    generated from the instructions.
- `ai-news/`: short notes about what is new in AI, added from time to time. One note is one file, `YYYY/MM/YYYY-MM-DD-title.md`
  with the date of the news, copied from `templates/news.md`, with its line at the top of the table in `ai-news/README.md`. A note has no slides, lab or
  PDF, and it is not updated later. The author chooses the subjects before a note is written. Its images go in `docs/images/ai-news/`, and `npm run pictures` draws the header of its date there.
- `templates/`: starting points for lessons, slides, labs, code instructions and news.
- `design/`: slide layouts, diagrams and one folder per visual style. `design/poster/` is the default.
- `docs/images/NN-topic/`: images used by a topic's lesson and slides.
- `.claude/skills/`: how to write a lesson, make slides, create a lab, write clearly and export PDFs.

Every topic has a folder. A lesson with an "In preparation" note is only a provisional plan. Add its `slides/`,
`code/` and `lab/` when work on that topic starts.

## Language

Everything in this repository is in English: lessons, slides, code, comments, commits and pull
requests. In conversation, reply in the language the author uses.

## Teaching rules

- Write for master's students. Be direct and precise, and go to the essential. Use short sentences and
  common words, because many readers are not fluent in English.
- Teach with text and diagrams. Do not use quizzes, games or playful comparisons.
- To show how an agent works, use pictures of OpenCode in a macOS terminal, not Python code and not animations. The sessions are
  plausible examples that we write, and the text presents them as examples.
- Open each section with the question it answers, then answer it before giving details.
- Define a technical term the first time it appears, in one sentence.
- Show a concrete example, if possible from work, before the general rule.
- Examples of skills, agents and harnesses are technical, such as signal processing, RTL or embedded software. Do not take them
  from this repository or from office work.
- Introduce one new idea per section and per slide.
- State the limits of an idea next to the idea itself.
- Prefer a precise explanation to an analogy.

## Design

Before making slides, a handout, a diagram or an image, read `design/README.md` for the layouts,
booklets and diagrams, then `design/poster/README.md` for the style. The style follows
the Swiss posters: black, white and one strong color, a bold typeface, a strict grid and very large numbers, without characters, objects, gradients or emoji.
Slides and PDFs are black, white and blue, and each lesson has one full color on GitHub. The logo is a square made of four colored squares: it is the only drawing. Real photos, with a free license and a credit, can
show an example. The style stays neutral: it must not look like the brand of an LLM vendor. Change a style in the design folder, never in one lesson or one deck.

## Accuracy

- LLM tools change quickly. Check prices, model names, limits, laws and product features on the web
  before writing them, and prefer official sources.
- Put the source link in the lesson's "Sources" section, with the date it was checked.
- Separate facts from community opinion. Write "many developers find that..." for an opinion.
- Compare vendors fairly, with the same criteria for each.
- Do not mention or link to the author's other repositories in lessons, slides, code, labs or PDFs.

## This repository will become public

Never commit secrets, private data, student data or internal company documents. Code reads API keys
from environment variables. Use only images that we made or have the right to share.

## Exporting

Run `npm install` once, then `npm run export -- 01-1-what-is-an-llm`. Never edit a PDF by hand: change
its Markdown source and export again.
