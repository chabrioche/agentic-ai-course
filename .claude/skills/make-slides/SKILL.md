---
name: make-slides
description: Use when creating or updating the slides of a course topic, or when a lesson changed and its slides must follow.
---

# Make slides

Slides are written in Markdown for [Marp](https://marp.app/), in `courses/NN-topic/slides/slides.md`.
They support someone who is speaking. The full explanation stays in the lesson.

## Steps

1. Read `design/README.md` for the layouts, limits and diagrams, and `design/poster/README.md` for the
   style.
2. Read the topic's `README.md`. If it still contains `TODO`, write the lesson first with the
   `write-lesson` skill.
3. If `slides.md` is missing, copy `templates/slides.md`.
4. Make one `section` slide for each `##` part of the lesson, and at least one slide for each `###` part, in the
   same order. Give each slide the layout that fits its content, and follow "Rhythm" in `design/README.md`.
5. Write the slides with the `clear-writing` skill, then put what the speaker says in an HTML comment
   at the end of each slide. Marp treats it as speaker notes.
6. Export with the `export-pdf` skill, and look at every page.

## Format

- The title of a slide is the title of the same part in the lesson, so that readers can go from one to the other.
  For a second slide about the same part, add a detail: "Closed- and open-weight models: examples of providers".
- Use the words, the diagrams and the numbers of the lesson. The export compares the titles, the diagrams and
  the numbers, and stops if they are different. Compare the sentences yourself.
- A slide shows only the main idea: 3 short bullets, or a diagram with a few words for each number. Too much text is
  heavy to look at. Move the examples, the details and the sources to the speaker notes. The PDF has the full text.
- Layouts and notes come from the design. Do not add `<style>` or colors in `slides.md`.
- Put a blank line before each `---`. Without it, Markdown turns the text above into a title and joins
  the two slides.
- Use a diagram for each process, loop or structure that the lesson explains.
- Images come from `docs/images/NN-topic/`. From `slides.md` the path starts with
  `../../../docs/images/`.
- Links are full `https://` addresses, because relative links break in the PDF.
- Facts come from the lesson. Add a missing fact to the lesson first.
