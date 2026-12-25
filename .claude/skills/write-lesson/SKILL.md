---
name: write-lesson
description: Use when writing, extending or updating a lesson in courses/, or when starting the folder of a new course topic.
---

# Write a lesson

The lesson is `courses/NN-topic/README.md`. Slides and handout are made from it, so finish it first.

## Steps

1. Find the topic, its number and its question in the "Topics" list of the root `README.md`.
2. If the folder is missing, create `courses/NN-topic/`, and copy `templates/lesson.md` to its
   `README.md`.
3. Read the lessons that come before it. Reuse their vocabulary, and link to them instead of
   explaining the same idea again.
4. Propose the learning goals and the section titles to the author. Write the full text once they agree.
5. Research every fact that can change, following "Accuracy" in `CLAUDE.md`.
6. Write the lesson with the `clear-writing` skill. Replace each `<!-- TODO: ... -->` in the template,
   and delete the comment.
7. If the topic needs code, copy `templates/code-readme.md` to `code/README.md`, add the example, and
   run it. Paste its real output in the lesson.
8. Practice goes in `lab/`: use the `create-lab` skill once the lesson is written.
9. When the lesson is complete, remove its "In preparation" note and link it from the "Topics" list.

## Format

- Length: 10 to 20 minutes of reading, with 3 to 7 main sections.
- Keep paragraphs to 1 to 3 sentences, and break the lines of the Markdown file at about 120
  characters. The author reads and edits this file directly.
- Images and diagrams follow `design/README.md`, which gives diagrams to start from.
- Diagrams are SVG or PNG files in `docs/images/NN-topic/`, with alt text. Mermaid blocks do not
  render in the PDF.
- Put a banner above each numbered section and above "Key points", as in `templates/lesson.md`. Number the
  banners in order again after you add, move or remove a section. The title stays a Markdown title.
- Center each table with `<div align="center">`, as for the diagrams. Set the alignment of each column: `:---` for
  text, `:---:` for numbers.
- Notes use GitHub alerts, such as `> [!NOTE]`. They render on GitHub and in the PDF.
- Put examples in a quote that starts with "For example", and limits or practical remarks in a note.
- No quiz, game or exercise in the lesson. Practice goes in the lab.

## Check before finishing

- Every learning goal is covered by a section.
- Every changing fact has a source and a check date.
- `grep -n "TODO" courses/NN-topic/README.md` prints nothing.
