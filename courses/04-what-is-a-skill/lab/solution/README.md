# Solution: What is a skill?

[`meeting-minutes/SKILL.md`](meeting-minutes/SKILL.md) is the skill at the end of the lab. To test it, copy it to
`starter/skills/meeting-minutes/`.

## Why it works

- **The description** says what the skill does, then when to use it. It contains the words of a real request: `notes`,
  `minutes`, `summary`, `clean up`.
- **The instructions** are numbered, and each one can be checked: three titles, their order, and one line for each action.
- **The words "to confirm"** tell the model what to write when information is missing. Without this rule, it can invent
  a name or a date.
- **Instruction 2** comes from step 4: our first version did not ask for the day and the people present.

## Other good answers

- Other words in the description, if they say what the skill does and when to use it.
- A short example of the result in the skill, instead of a sentence for each rule.
- Other titles, if the team chooses them and always uses the same ones.

## What the skill does not solve

With this small model, some minutes still contain errors: a date is missing, a date is wrong, or a question is written in
"Actions". Better instructions reduce these errors, without any guarantee. A person must compare the minutes with the notes.
