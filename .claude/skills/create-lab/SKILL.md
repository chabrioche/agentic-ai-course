---
name: create-lab
description: Use when creating or updating a lab, a hands-on exercise or practical work (travaux pratiques, TP) for a course topic.
---

# Create a lab

In a lab, students practise the lesson by doing. It lives in `courses/NN-topic/lab/`:

- `README.md`: the instructions.
- `lab.pdf`: the same instructions to print, made with the `export-pdf` skill.
- `starter/`: the files students begin with.
- `solution/`: a complete, commented solution. Students can see it.

`courses/NN-topic/code/` is different: it holds finished examples that the lesson explains.

## Steps

1. Read the topic's lesson. If it still contains `TODO`, write it first with the `write-lesson` skill.
2. Choose the learning goals that students practise. Propose the scenario and the steps to the author.
   Continue once they agree.
3. If the instructions are missing, copy `templates/lab.md` to `lab/README.md`.
4. Write and run `solution/` first.
5. Make `starter/` from the solution: remove the parts students must write, and mark each one with
   `# YOUR TURN (step N): what to do`. The starter runs, or stops with a message that names the step.
6. Write the instructions with the `clear-writing` skill, with one check per step. Remove the "In preparation" note.
7. Follow the instructions from a fresh copy of `starter/`, exactly as a student would. Correct every
   place where something was missing.
8. Export `lab.pdf` with the `export-pdf` skill.

## Format

- A lab takes 30 to 60 minutes, with 3 to 6 steps.
- Every step ends with a "Check" that students can do alone.
- A model's answer changes between runs, so a check describes what to look for, not the exact text.
- If a lab needs a paid API, give the expected cost and a free or local way to do it.
- API keys come from environment variables. `.env.example` lists their names without values.
- `solution/README.md` explains why the solution works, and mentions other good answers.

## Check before finishing

- The solution runs from a clean folder with only the documented commands.
- Every `YOUR TURN` mark has a step in the instructions, and a completed part in `solution/`.
- `grep -rn "TODO" courses/NN-topic/lab` prints nothing.
