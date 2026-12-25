---
name: clear-writing
description: Use when writing, simplifying or reviewing the text or diagrams of a lesson, slides or a lab, so that students who are not fluent in English understand them.
---

# Write clearly

These rules come from recognised guides, listed in "Sources". They are already selected for this course, so
do not search for writing advice again unless the author asks. `CLAUDE.md` and the author's own edits win over
these rules.

## Order

- List the terms that each section needs. A term is defined before the first section that uses it.
- Avoid sudden jumps: add the missing step, or move the section.
- Start each section with 1 or 2 sentences that answer its title.
- Start each paragraph with its main point, and keep one topic per paragraph.
- Remove what does not help a learning goal. Covering less, but well, is better.

## Sentences

| Rule | Avoid | Write |
|------|-------|-------|
| One idea per sentence, 25 words at most | "The text is cut into tokens, which are then replaced by numbers, because..." | "The text is cut into tokens. Each token is replaced by a number." |
| Active voice, present tense | "The tokens are read by the model" | "The model reads the tokens" |
| Common words | "utilize", "a number of" | "use", "some" |
| Condition first | "Lower the temperature if the answers vary" | "If the answers vary, lower the temperature" |
| Clear pronouns | "The application calls the model, and it adds tools" | "The application calls the model, and the application adds tools" |
| Keep "that" | "the text the model reads" | "the text that the model reads" |
| At most two nouns before a noun | "model context window size limit" | "the size limit of the context window" |

- Use one term for one concept in the whole lesson. Do not change it to avoid repetition.
- Define a technical term or an abbreviation at its first use.
- Do not write "simply", "just", "easy" or "obviously": they discourage a reader who does not understand.
- Avoid idioms, humor, and references to one country or culture.
- Say what to do rather than what not to do, when both are possible.

## Lists and tables

- Use a numbered list when the order matters, and bullets when it does not.
- Introduce each list and each table with a sentence.
- Give all the items of a list the same grammatical form.

## Diagrams

- Use a diagram when it explains something, never as decoration.
- Place it next to its text: a sentence that introduces it, the diagram, then its explanation.
- If the diagram has numbers, explain each number in a list under it. If it is clear alone, do not add a list.
- Use the same words in the diagram and in the text.
- Keep one meaning per color, following `design/README.md`.
- Put every important fact in the text too, and write alt text that gives the message of the diagram.

## Review an existing text

1. Read the whole text once without changing it. Note each term used before its definition.
2. Correct the order of the sections, then the diagrams, then the sentences.
3. Keep the author's style, and every fact, number and source. Tell the author what you moved or removed.
4. Compare the numbers and the links before and after.
5. Search for sentences of more than 25 words, and for two words that name the same thing.
6. Look at the result on a rendered page, in light and dark mode.

## Sources

Checked on 2026-12-25.

- [Write for a global audience, by Google](https://developers.google.com/style/translation): words and sentences.
- [Technical Writing One, by Google](https://developers.google.com/tech-writing/course-summaries/one): paragraphs
  and lists.
- [Combining text and images, by TU Delft](https://tudelft.nl/teaching-support/didactics/develop/multimedia-foundations-combining-text-and-images):
  diagrams, from Mayer's principles of multimedia learning.
- [Explanatory text, by The Carpentries](https://carpentries.github.io/lesson-development-training/explanation.html):
  order, vocabulary and alt text.

The 25-word limit is our own choice. Some of these guides also recommend quizzes or an informal tone. We do not
follow them on these points, because the author wants direct text and diagrams.
