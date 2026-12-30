# Designs

Each folder is a complete visual style (a "charte graphique"). The slides and the PDF booklets take
their colors, fonts and pictures from it.

<table>
  <tr>
    <th align="left" width="250">Design</th>
    <th align="left" width="750">Style</th>
  </tr>
  <tr>
    <td><a href="pixel"><code>pixel/</code></a></td>
    <td>Pixel gradients that start from blue, thin lines, dark blue and white. The default design</td>
  </tr>
</table>

A design contains:

- `README.md`: the rules for colors, fonts and pictures.
- `base.css`: colors, fonts and components shared by slides and booklets.
- `slides.css`: the look of the slides.
- `handout.css`: the look of the booklets, for lessons and labs.
- `fonts/` and `backgrounds/`: files used by the CSS.
- `example/`: the same presentation, lesson and lab, in this design.

`layouts.css` holds the slide layouts and text sizes. All designs share it, so every presentation works
with every design.

## Pictures

Use only the pictures of the design. They come with the `picture` layout, the openings of parts, the covers and the
strips between the sections of a lesson. They are gradients only: see `pixel/README.md`. Photos are for examples, never for decoration.

## Photos

A photo shows a real example from the text, such as a machine or a robot. It is never decoration, and never generated.

- Use only a photo with a license that allows sharing and changes, such as CC BY, CC BY-SA or the public domain.
- Put it in `docs/images/NN-topic/photos/`, at most 960 wide.
- Write the author and the license, with links, under the photo in the lesson, and in `THIRD-PARTY.md`.
- In slides, put two photos in a table, with a caption in the second row. Set the height of a portrait photo with `![h:400 ...]`.

## Diagrams

Use a diagram to show steps, a loop, an exchange or parts inside other parts. Start from one of these
files, copy it to `docs/images/NN-topic/`, then change it:

- [`token-loop.svg`](example/images/token-loop.svg): steps in a line, with a way back;
- [`agent-loop.svg`](example/images/agent-loop.svg): an exchange between parts;
- [`harness-layers.svg`](example/images/harness-layers.svg): parts inside other parts.

Rules:

- Keep `class="diagram"` on the `<svg>` tag. The diagram then takes the colors and fonts of the design.
  On GitHub, it uses the colors written in the file.
- Keep the `back` rectangle at the top of the file. It gives the diagram its own background, and a thin frame that
  separates it from the text. Slides do not show the frame.
- Write the light version only. `npm run diagrams` makes `name-dark.svg` from it, with the colors of
  `design/pixel/diagrams-dark.css`. Run it after each change in a diagram.
- Draw it like a figure in a scientific article: thin dark lines, white boxes, pale tints and no decoration.
- Use the classes `box`, `line` and `arrow`. Every colored box has a dark outline of 2.5. For the tint, add `box-main` (pale blue) for the model
  or the main part, `box-you` (white) for people and inputs, and `box-tool` (pale gray) for tools and results.
  In a process, keep these meanings in every diagram: white enters the model, pale blue is the model, and pale gray is
  what the model or the application produces.
- A line is 2.5 thick, or 1.5 for a guide line. An arrowhead is the small pointed shape of the example files.
- For numbers, draw a real chart: an axis with ticks and values, the unit on the axis, and light gray grid lines. Name several
  charts (a), (b), (c). Write a quantity in italic serif, such as *T* or *f*, only if the lesson defines it.
- Draw it 1136 wide and at most 470 high, plus a margin of 48 on each side, inside the frame. The key adds about 70 to the height. Text is at least 28, and
  names of boxes are 36. Then set the `width` of the file to 720 and its `height` to match, so that it
  is easy to read on GitHub. All the diagrams have this width. A timeline needs more room: draw it 1480 wide, with text of
  34 ([example](../docs/images/01-1-what-is-an-llm/history.svg)).
- In a lesson or a lab, center it on GitHub. Keep the empty lines around the image:

  ```html
  <div align="center">

  ![Description of the diagram](../../docs/images/NN-topic/name.svg#gh-light-mode-only)
  ![Description of the diagram](../../docs/images/NN-topic/name-dark.svg#gh-dark-mode-only)

  **Figure 1.** What the diagram shows. How to read it.

  </div>
  ```

- Show both versions, as above. The end of each address tells GitHub which one to show in its light or dark
  mode. Do not use `prefers-color-scheme` or `<picture>`: they can follow the computer instead of the theme
  chosen on GitHub ([discussion](https://github.com/orgs/community/discussions/210983)).
- In slides, use only the light version, without the `#` part.
- Draw boxes with square corners. A plain `box` is white with a gray border of 2: use it for a group or a note.
- Use at most 5 boxes, and 1 to 6 words in each. Label an arrow when its meaning is not obvious.
- To show OpenCode, use a picture of its interface: see "Pictures of OpenCode". Do not draw the interface as a diagram.
- Do not use an `id`, because two diagrams on the same page would share it.
- Number the parts with small circles, and explain each number in a list under the diagram. A reader must
  understand the diagram without the speaker.
- Add a key at the bottom of the diagram, under a thin line, when a color, a line style or a symbol has a meaning. For each one, draw a small
  sample and write 1 to 4 words, such as "model" or "a result". The key is inside the file, so the slides show it too. Examples:
  [colors](../docs/images/04-what-is-an-agent/agent-loop.svg), [arrows](../docs/images/04-what-is-an-agent/several-agents.svg) and
  [lines](../docs/images/01-1-what-is-an-llm/neural-network.svg).
- A diagram needs no key when labels next to the shapes already say everything. If a color has no meaning, do not use it: draw all the boxes in one color.
- Use one arrow for one meaning. For an exchange, draw two arrows, one in each direction.
- Give a title to each axis, and to each column if the boxes do not explain themselves.
- Center the titles and the content of a diagram inside their frame.
- Describe the diagram in the alt text.
- In a lesson or a lab, write a caption under the two images, inside the `<div>`: `**Figure 3.** The loop of an agent. Steps 2, 3 and 4 repeat until the goal is
  reached.` Number the figures in their order in the file. The first sentence says what the figure shows, and one or two short sentences say how to read it or
  what to see. Do not repeat the key. Slides have no caption: the title of the slide names the figure.
- Diagrams do not move, because moving pictures next to a text are hard to follow.

## Pictures of OpenCode

A picture of OpenCode shows an example of a session, in a terminal window on macOS. Use one when the reader must see what the application
shows: an answer, a tool that runs, a question of permission, a check that fails. For a structure or a comparison, a diagram is better.

- The session is an example that we write. The interface is the one of OpenCode: [`opencode/`](opencode) draws it with the same
  terminal, font, colors and layout as the application. Do not use an animation, and do not take a screenshot by hand.
- Write a plausible example, adapted to the lesson: a short request, a short answer, and the numbers that the text gives.
  A small local model makes mistakes: an example can show one, when it is the subject.
- Never present an example as a real session. Write "an example of a session" in the text and in the alt text. In a lab, say
  that the answer of the student will be different. A number that comes from our own tests stays in the text, with the words "in our tests".
- Each picture is a file `docs/images/NN-topic/opencode-name.png` for a lesson, and `lab-opencode-name.png` for a lab. It has a
  transparent background, so one file is enough for the light and the dark modes of GitHub:

  ```html
  <div align="center">

  <img alt="An example of a session in OpenCode. What we ask, what OpenCode does, and the result" src="../../docs/images/NN-topic/opencode-name.png" width="720">

  </div>
  ```

- In slides, use the `diagram-slide` layout, with one sentence. The text is easy to read from far away when the visible part is at least
  2 times wider than high, so about 15 lines. To show only a part of a higher picture, write the top and the bottom of this part as its title, in pixels:
  `![...](opencode-run.png "628 1400")`. Cut under the answer, or show only the block that matters. For a long session, make two slides. Do not use `split`: the text becomes too small.
- A window is smaller than a diagram on GitHub: write `width="720"`. The booklets and the slides keep their own size.
- The window has the height of its content: an empty area would send the picture to the next page of a booklet.
- One idea per picture. Never put two pictures side by side.
- The text must be enough without the picture. Write in the lesson what the session shows, with the exact words and numbers of the
  picture.

## Tables in a lesson or a lab

On GitHub, a small Markdown table does not fill the page. In a lesson or a lab, write it in HTML, with a `width` on each
`<th>` and a total of 1000. Use `align="left"` for text and `align="center"` for numbers, on each `<th>`, and on each `<td>` that
is centered. Inside a cell, write `<code>` and `<a>`, because Markdown does not work there. Slides keep Markdown tables.
Example: [lesson 1](../courses/01-1-what-is-an-llm/README.md).

## Formulas

Write a formula in LaTeX, in a `math` block. It is drawn on GitHub, in the booklets and in the slides:

````md
```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```
````

Put words in `\text{...}`, and explain each symbol in a sentence next to the formula. The export stops
when the LaTeX has a mistake.

## Booklets

A lesson becomes `handout.pdf` and a lab becomes `lab/lab.pdf`. Both are A4 booklets: a full cover, then
one column of text. A lesson also has a contents page after the cover, and the name of the current part at the top of each
page. Both covers are dark blue, with a gradient at the bottom.

The export builds the booklet from the headings of [`templates/lesson.md`](../templates/lesson.md) and
[`templates/lab.md`](../templates/lab.md), so keep their exact words:

| Markdown | In the booklet |
| --- | --- |
| `#` title, the bold question and the introduction | The cover |
| `author` in `package.json` | The name on the cover and at the bottom of each page |
| `## What you will learn` | The goals, on the cover |
| Your own `##` questions in a lesson | Numbered sections: 1, 2, 3. Each one starts on a new page |
| An alert before the first part | A note under the contents |
| A key word in `` `code` `` | A word in medium weight. Real code, with a sign such as `_` or `.`, keeps its font |
| A `[!TIP]` alert that starts with a title in bold | A block with this title |
| `## Key points` | A pale blue block, never cut between two pages. The sources come on a new page |
| `<!-- page break -->` on its own line, with an empty line before and after | A new page. GitHub does not show it |
| `## Step 1: ...` in a lab | "Step 1" in blue, then the name of the step |
| `**Check:**` at the start of a paragraph in a lab | A box that students can tick |
| An empty cell in a table | Room to write by hand |
| `<details>` | Open, because a PDF cannot unfold it |

When a part ends with a few lines alone on a page, the export makes its spaces a little smaller, if this saves the page.

Inside a section, let the text fill the pages. The export never cuts a list or an example between two pages, and it keeps a title with its text, and a diagram with the sentence
that introduces it and the list that explains it. Add a page break only to correct a real problem, such as a diagram far from its explanation.

Do not write the numbers of the sections yourself. On the cover, stay within a title of 2 lines, an
introduction of 3 sentences and 5 goals. The export stops when a cover is too full.

[`example/README.md`](example/README.md) and [`example/lab/README.md`](example/lab/README.md) show every
element. The results are in the `example/` folder of each design.

## Slide layouts

[`example/slides/slides.md`](example/slides/slides.md) shows every layout. Copy a slide from it, then
change the words. The result is in the `example/slides.pdf` file of each design.

| Layout | Use it to | Content |
| --- | --- | --- |
| `title` | Open the presentation | `#` topic, then its question. 3 short lines at most. For a topic of 21 to 32 characters, write `title long` |
| `section` | Open a part | `#` title, on 2 lines at most, then 1 or 2 sentences that answer it |
| `statement` | Say the one sentence to remember | `#` sentence, then a short line |
| `definition` | Introduce a new term | `##` term, its meaning, then an optional detail |
| No class | Explain one idea | `##` title, then bullets, a table, an image or code |
| `compare` | Put two things side by side | `##` title, then twice: `###` name and one list or paragraph |
| `steps` | Show a process | `##` title, then a numbered list of 3 or 4 steps |
| `split` | Comment on code or a diagram | `##` title, then exactly two blocks |
| `picture up`, `picture down` or `picture side` | Add a picture to a text or a table | `##` title, then up to 5 bullets or a small table |
| `diagram-slide` | Show how parts work together | `##` title, one diagram, then a list that explains each part, in 2 columns |
| `number` | Make a number memorable | `#` number of 1 to 4 characters, then its meaning |
| `quiz` | Ask the room | `##` question, then a numbered list of 2 to 4 answers |
| `terminal` | Show a demo or a conversation | `##` title, then a `text` or code block |
| `activity` | Make students work | `##` "Your turn", `###` time, then a numbered list |
| `recap` | Close the presentation | `##` title, then 3 points |

Write the layout before the content of the slide: `<!-- _class: quiz -->`. A quiz takes two slides: the
question, then the same list with the right answer in `**bold**`.

### Rhythm

- Do not use the same layout more than 3 times in a row.
- Alternate text and diagrams. Use `quiz` and `activity` only when the author asks for them.
- Use `statement` once or twice in a presentation. More often, it loses its effect.
- Choose the layout for the content. Do not add a slide only for variety.

### Openings of parts

Each part opens on a different gradient. The export chooses them in order and starts again after the
fourth. To choose one, write `<!-- _class: section scene-3 -->`.

### Position in the presentation

The export numbers the parts, and writes the name of the current part at the bottom of each slide. Do not write them yourself. A
diagram fills the room that the text leaves, so a short text gives a larger diagram.

### Limits

On a slide, stay within these limits. The export stops when a slide is too full.

- a title of 50 characters, to stay on one line;
- 3 bullets of 1 line, or 2 lines at most. Only the goals and the key points can have 5;
- one sentence with a table;
- 4 or 5 items of a few words under a diagram, or one sentence;
- 10 lines of code, with 36 characters a line in a `split` slide and 60 in a normal one.

A slide shows only the main idea. Put the examples, the details and the sources in the speaker notes: students find the full text in
the PDF of the lesson. If the content does not fit, shorten it, then make two slides. Never make the text smaller.

## Add a design

Copy a folder under a new name, then change its rules, styles and pictures. Keep the names of the files,
the CSS variables and the `@theme` lines. Then export with it:

```bash
npm run export -- --example --design my-design
npm run export -- 01-1-what-is-an-llm --design my-design
```

To make it the default, change `DEFAULT_DESIGN` in `.claude/skills/export-pdf/scripts/design.mjs`.
