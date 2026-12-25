---
name: make-slides
description: Use when creating or updating the slides of a course topic, or when a lesson changed and its slides must follow.
---

# Make slides

Slides are written in Markdown for [Marp](https://marp.app/), in `courses/NN-topic/slides/slides.md`.
They support someone who is speaking. The full explanation stays in the lesson.

## Steps

1. Read `design/README.md` for the layouts, limits and diagrams, and `design/dither/README.md` for the
   style.
2. Read the topic's `README.md`. If it still contains `TODO`, write the lesson first with the
   `write-lesson` skill.
3. If `slides.md` is missing, copy `templates/slides.md`.
4. Plan one slide per idea, in the order of the lesson. Aim for 10 to 20 slides. Give each slide the
   layout that fits its content, and follow "Rhythm" in `design/README.md`.
5. Write the slides with the `clear-writing` skill, then put what the speaker says in an HTML comment
   at the end of each slide. Marp treats it as speaker notes.
6. Export with the `export-pdf` skill, and look at every page.

## Format

- The title is a full sentence that gives the message: "A model predicts the next token", not
  "Prediction".
- A slide must be clear without the speaker. Write full sentences, and explain every diagram in a numbered
  list under it. Split a full slide in two, and keep the text size.
- Layouts and notes come from the design. Do not add `<style>` or colors in `slides.md`.
- Put a blank line before each `---`. Without it, Markdown turns the text above into a title and joins
  the two slides.
- Use a diagram for each process, loop or structure that the lesson explains.
- Images come from `docs/images/NN-topic/`. From `slides.md` the path starts with
  `../../../docs/images/`.
- Links are full `https://` addresses, because relative links break in the PDF.
- Facts come from the lesson. Add a missing fact to the lesson first.
