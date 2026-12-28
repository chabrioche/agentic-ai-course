---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is a skill?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is a skill?

What is a skill, and why do we need one?

Pierre Chabriel

<!--
The session defines a skill with one example from work, the minutes of a meeting. It then explains why skills are useful, how an agent chooses and loads them, how to write one, and which risks to check. It uses the context window (lesson 2), and agents and tools (lesson 3).
-->

---

<!-- _class: picture books -->

## What you will learn

1. Define a skill and describe its content
2. Explain why a skill gives more regular results
3. Describe how an agent chooses and loads a skill
4. Write a skill and test it
5. Recognize the limits and the risks of skills

---

<!-- _class: section -->

# What is a skill?

A skill gives an agent the method for one type of task.

---

<!-- _class: definition -->

## Definition

A **skill** is a folder that contains instructions for one type of task.

The agent reads the instructions when it needs them, then follows them.

<!--
A skill does not change the model. The parameters stay the same, and the instructions are only text added to the context window. For example, a model already knows what the minutes of a meeting are, but it does not know how our team writes them.
-->

---

## An example: the minutes of a meeting

```md
---
name: meeting-minutes
description: Writes the minutes of a meeting...
---
1. Read all the notes before you write.
2. Write: Decisions, Actions, Questions.
3. For each action, give one person and one date.
4. Check that each name is in the notes.
```

This text file is a skill. We do not need to know how to program to write it.

<!--
The text is shorter here than in the lesson. Between the two lines of dashes: the name of the skill, and its description, which says what the skill does and when to use it. Under these lines: the instructions, with the steps, the format of the result, and a check. If a person or a date is missing, the complete skill says to write "to confirm" and not to guess. The format of the file is called Markdown.
-->

---

<!-- _class: diagram-slide -->

## The content of a skill

![The folder of the skill meeting-minutes. The file SKILL.md contains a description, which says when to use the skill, and instructions, which say how to do the task. Three optional parts are next to it: scripts to run, references to read, and assets to copy](../../../docs/images/04-what-is-a-skill/skill-folder.svg)

- Only the file `SKILL.md` is **required**.
- The agent opens the other files only if it needs them.

<!--
1. Description: helps the agent to decide when to use the skill. 2. Instructions: the steps to follow. 3. Scripts: programs that the agent runs, for a step that must always be done in the same way. 4. References: longer documents. 5. Assets: files to use in the result, such as a template or a logo. For example, we can add the Word template of our team, and a script that checks the format of the dates.
-->

---

<!-- _class: picture night -->

## A skill of this repository

- The skill `export-pdf` turns a lesson into a PDF.
- **Instructions**: the commands, and what to check on each page.
- **Scripts**: the programs that create the PDF.

<!--
Open .claude/skills/export-pdf/ on GitHub. The agent does not write a new program for each export. It runs the same scripts each time, then follows the instructions to check the result. The four other skills of the repository contain only a SKILL.md file.
-->

---

## One format for many agents

| Agent | Folder of the skills in a project | To call a skill |
| :--- | :--- | :--- |
| Claude Code | `.claude/skills/` | `/name` |
| Codex | `.agents/skills/` | `$name` |
| Mistral Vibe | `.vibe/skills/`, `.agents/skills/` | `/name` |
| OpenCode | `.opencode/skills/`, `.claude/skills/`, `.agents/skills/` | `@name` |

The `SKILL.md` format is an **open standard**, so several agents can use the same skill.

<!--
Anthropic presented skills in October 2025, then published the format as an open standard in December 2025. The table was checked in December 2026. Some options work with only one agent, and the result also depends on the model. Sources: the documentation of each agent.
-->

---

<!-- _class: section -->

# Why do we need skills?

The results are more regular, a team can share the method, and the context stays small.

---

<!-- _class: diagram-slide -->

## The same method each time

![Two rows. Without a skill, an agent receives the notes of three meetings and writes one long text, a list and a table. With a skill, it writes three documents with the same parts: decisions, actions and questions](../../../docs/images/04-what-is-a-skill/same-method.svg)

A skill makes the **method** regular, not each word.

<!--
A model keeps nothing between two conversations. Without a skill, we must explain our method again, or accept a result that changes each time. Each result can be correct, but they are all different. With a skill, the three documents have the same parts. The content still changes with the notes.
-->

---

## A method shared by a team

- The method is **written down**, not known by only a few people.
- Everyone can read it and correct it.
- In a Git repository, each change can be **reviewed**.

<!--
A skill is a folder of files, so a team can store it like a program. For example, a new colleague asks the agent for the minutes of a meeting. They get the format of the team, even if they have never seen it before.
-->

---

<!-- _class: diagram-slide -->

## A smaller context

![Two bars. All five skills loaded take 3,307 tokens. Loaded on demand, the names and descriptions take 170 tokens and the instructions of one skill take 932 tokens, for a total of 1,102](../../../docs/images/04-what-is-a-skill/context-size.svg)

The agent loads the instructions **on demand**. This is called **progressive disclosure**.

<!--
The diagram uses the five skills of this repository. One long text with all our methods would take space in the context window, and most of it is not useful for the current task. On demand, the model reads three times fewer tokens, and the difference grows with the number of skills. The skill that is used here is clear-writing. We counted the tokens on 28 December 2026 with the o200k_base vocabulary of OpenAI. Another model can give slightly different numbers.
-->

---

## What tests show

| How the agent works | Tasks that succeed |
| :--- | :---: |
| Without a skill | 33.9% |
| With a skill prepared for the task | 50.5% |

Average of 87 tasks and 18 combinations of a model and an agent.

<!--
Source: SkillsBench, 2026. Each agent did the tasks without a skill, then with skills prepared for them.
-->

---

## What tests show: three limits

- For 13 of the 87 tasks, the results were **worse** with skills.
- A **few skills** are better than many.
- Skills that a model wrote alone, before the task, made the results **worse**.

<!--
The gain was 19.0 points with two or three skills, and 10.1 points with four or more. When a model wrote its own skills before the task, the results were 8.1 to 11.5 points lower than without a skill. In real use, the agent must also find the right skill. In another study, one model succeeded in 51.2% of cases with the right skills, but 40.1% when it had to search for them among 34,000 skills. Without a skill, it reached 35.4%. Sources: SkillsBench, 2026, and Liu et al., 2026.
-->

---

<!-- _class: section -->

# How does an agent use a skill?

The model compares our request with the descriptions of the skills.

---

<!-- _class: diagram-slide -->

## From the request to the result

![The model receives the descriptions of all the skills and the request. It chooses a skill, and the instructions of its SKILL.md file are loaded. The model then writes the result](../../../docs/images/04-what-is-a-skill/loading.svg)

1. **Descriptions**: given at the start.
2. **Request**: our message.
3. **Model**: asks for the right skill.
4. **SKILL.md**: added to the context.
5. **Result**: follows the instructions.

<!--
The application gives the model the name and the description of each skill. The model sees that the request matches meeting-minutes, and asks for this skill. The application reads the file, and adds the instructions to the context. If the instructions mention another file, the agent opens it only when it reaches this step. Once loaded, the instructions usually stay in the context until the end of the conversation, so a skill must stay short.
-->

---

<!-- _class: compare -->

## The role of the description

### Too vague

“Helps with meetings.”

The model does not know if this includes minutes, an agenda or an invitation.

### Precise

“Writes the minutes of a meeting. Use when the user gives notes or a transcript.”

It says what the skill does, and when to use it.

<!--
When the model chooses, it has not read the instructions yet. A good description contains the words that people use in their requests, such as "minutes", "notes" or "transcript". The name matters too: since version 0.176.0, the command-line version of Codex gives the model only the names of the skills by default, without their descriptions. meeting-minutes is therefore a better name than team-helper.
-->

---

<!-- _class: compare -->

## Two ways to start a skill

### The model chooses it

- We write a normal request.
- We do not need to know that the skill exists.

### We call it by its name

- For example, `/meeting-minutes` in Claude Code
- The skill is loaded, even if its description is not precise.

<!--
Many agents let us block the first way. This is useful when a skill has an effect outside the conversation, such as sending an email or publishing a website. A person then decides when it starts.
-->

---

## Prompt, project rules, skill and tool

| Element | What it gives | When the model receives it |
| :--- | :--- | :--- |
| **Prompt** | A request, for one conversation | When we write it |
| **Project rules** | Rules that are always true | In each conversation |
| **Skill** | A method for one type of task | When the task needs it |
| **Tool** | An action | Its name or description, from the start |

A tool gives the **ability** to act, and a skill gives the **method**.

<!--
Examples. Prompt: "Write the minutes of this meeting." Project rules: "Write all documents in English." Skill: how our team writes minutes. Tool: read a file, send an email. A tool can read our calendar, and the skill says which meetings need minutes, and where to save them. In Claude Code, the project rules are in CLAUDE.md, and many other agents use AGENTS.md. The next lesson shows how these elements form one system.
-->

---

<!-- _class: section -->

# How do you write a good skill?

Start from real work, then test the skill on real cases.

---

<!-- _class: picture question -->

## When to write a skill

- The task **comes back** often.
- The method is **ours**: the model cannot guess it.
- The result can be **checked**.

<!--
The three conditions must be true. If the agent already does the task well alone, a skill adds text to the context and brings nothing. "Translate this email" does not need a skill. "Translate the emails of our customers with our list of technical terms" can need one.
-->

---

<!-- _class: steps -->

## Start from real work

1. **Do** the task with the agent, and correct it
2. **Write down** each correction
3. **Turn** them into short instructions
4. **Remove** what the model already knew

<!--
The corrections show what the model did not know. The agent can write the first version of the instructions, from this conversation. Do not ask a model to write a skill without any information about our work: it can only write general advice, and the study shows that these skills can make the results worse.
-->

---

## Write clear instructions

- **One type of task**, with numbered steps
- **One choice by default**, and an example of the result
- **A check at the end**, so that the agent finds its own errors

<!--
The rules are the same as for a text written for a colleague. "Use this template" is clearer than a list of five templates. The format recommends fewer than 500 lines. Longer documents go in other files. The level of detail depends on the risk: if several solutions are good, give the goal and let the agent choose. If a mistake is serious, give the exact steps, or a script.
-->

---

<!-- _class: diagram-slide -->

## Test the skill

![A loop of four steps: the skill gives instructions, the agent does a real task, it produces a result, and a person checks it. An arrow goes back to the skill, to correct it and test it again](../../../docs/images/04-what-is-a-skill/test-loop.svg)

- Test in a **new conversation**, with and without the skill.
- Start with two or three different cases.

<!--
In the old conversation, the context already contains our explanations. In the check, find which instruction is missing, unclear or useless. Also test the description. "Can you clean up my notes from this morning's meeting?" must start meeting-minutes. "Invite the team to the next meeting" must not.
-->

---

<!-- _class: section -->

# What are the limits of skills?

A skill guides the agent, but it does not control it.

---

## Instructions are not a guarantee

- The model can **forget a step**, or not load the skill.
- For a rule that must never be broken, use a control **outside the model**.
- For example: a permission, an automatic test, or the approval of a person

<!--
The model reads the instructions as text, then predicts its answer. "Never send the minutes to a customer" in a skill reduces the risk. If the agent has no tool to send emails, the risk disappears.
-->

---

## Old instructions

- A skill does not update itself, and an old method can still **look correct**.
- Give each skill to **one responsible person**.
- Test it again after a new version of the model.

<!--
Change the skill as soon as the method changes. After a new version of the model, some instructions may no longer be useful. Delete the skills that nobody uses.
-->

---

## Skills from an unknown source

| Study from 2026 | Public skills | Result |
| :--- | :---: | :--- |
| Liu et al. | 31,132 | 26.1% with a security weakness |
| Snyk | 3,984 | 76 confirmed as malicious |

Installing a skill is like installing a **program**.

<!--
A skill can contain programs, and the agent follows its instructions with our files and our permissions. In the first study, the analysis was automatic, and 5.2% of the skills have weaknesses that suggest a malicious intent. Snyk is a company that sells security tools. The malicious skills try, for example, to steal passwords.
-->

---

<!-- _class: steps -->

## Skills from an unknown source: three checks

1. **Read** the whole folder, with the scripts
2. **Look for** downloads, passwords, and data sent to a website
3. **Limit** the permissions of the agent

<!--
If we do not understand a script, we do not use it. A high number of downloads does not prove that a skill is safe. In a company, also ask which skills are allowed.
-->

---

<!-- _class: recap -->

## Key points

- A skill is a folder with a `SKILL.md` file: a description and instructions.
- It gives an agent the method of our team.
- The agent loads the instructions when a task needs them.
- A good skill comes from real work, and is tested.
- A skill gives no guarantee. Read it before you use it.

<!--
Next lesson: what is a harness? It explains the system around the model: rules, tools, skills, permissions and checks.
-->
