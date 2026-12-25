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
6. Write the lesson. Replace each `<!-- TODO: ... -->` in the template, and delete the comment.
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
- Notes use GitHub alerts, such as `> [!NOTE]`. They render on GitHub and in the PDF.
- No quiz, game or exercise in the lesson. Practice goes in the lab.

## Writing rules

They come from [Google's style guide](https://developers.google.com/style/translation) and
[technical writing course](https://developers.google.com/tech-writing/course-summaries/one),
[TU Delft](https://tudelft.nl/teaching-support/didactics/develop/multimedia-foundations-combining-text-and-images)
and [The Carpentries](https://carpentries.github.io/lesson-development-training/explanation.html).

- Order the sections so that each idea uses only terms that are already defined.
- Give the answer of a section in the 1 or 2 sentences under its title.
- Put one idea in each sentence, with at most 25 words. Prefer the active voice and the present tense.
- Use the same word for the same thing in the whole lesson. Avoid idioms, and pronouns that are not clear.
- Use a numbered list when the order matters, and bullets when it does not.
- Put a diagram next to its text: one sentence that introduces it, the diagram, then its explanation. If the
  diagram has numbers, the list below explains each of them.
- Use the same example in several sections when it is possible.
- Remove what does not help the learning goals.
- Put examples in a quote that starts with "For example", and limits or practical remarks in a note.

## Check before finishing

- Every learning goal is covered by a section.
- Every changing fact has a source and a check date.
- `grep -n "TODO" courses/NN-topic/README.md` prints nothing.
