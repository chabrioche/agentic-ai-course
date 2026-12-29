---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is a harness?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is a harness?

What is a harness, and why is it important to set one up?

Pierre Chabriel

<!--
The session defines the harness, presents its parts, explains why it is important, then reads the harness of this course. It ends with a small harness that we can set up. Students should know what an agent and a skill are.
-->

---

<!-- _class: picture books -->

## What you will learn

1. Define a harness and name its main parts
2. Distinguish an instruction from a rule that the software applies
3. Explain how a harness changes the result of the same model
4. Read a real harness, then set up a small one

---

<!-- _class: section -->

# What is a harness?

A harness is everything in an agent except the model.

---

## Definition

The **harness** is the software around the model that makes it work as an agent.

```math
\text{agent} = \text{model} + \text{harness}
```

- The model only reads and writes tokens.
- The harness opens the files, writes the letter and saves it.

<!--
For example, Claude Code is a harness, and Claude is the model inside it. Codex is the harness of OpenAI. OpenCode works with the models of many providers. In lesson 1.1, we called "application" everything around the model: a harness is the part that turns the model into an agent. The word is recent, and some authors use it with a slightly different meaning.
-->

---

<!-- _class: diagram-slide -->

## What the harness does for one action

![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../../docs/images/05-what-is-a-harness/one-action.svg)

1. **Context**: all the text to read.
2. **Model**: chooses an action.
3. **Permission**: allowed or not?
4. **Tool**: the harness runs the action.

<!--
The example is an agent that prepares payment reminders, with an action such as "read the list of invoices". The model never touches the files directly. It asks, and the harness acts. This is why the harness can refuse an action. The loop itself is explained in the lesson on agents.
-->

---

<!-- _class: diagram-slide -->

## Two layers of harness

![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../../docs/images/05-what-is-a-harness/layers.svg)

1. **Model**: chooses the actions.
2. **Harness of the product**: Claude Code, Codex.
3. **Our harness**: what we add for our project.

<!--
We rarely write a whole harness. We take an existing one, then we adapt it. In a company, a team can share the outer layer. In the rest of the session, "set up a harness" means to build this outer layer.
-->

---

## Examples of existing harnesses

| Harness | Rules file | Sandbox |
| :--- | :--- | :--- |
| Claude Code (Anthropic) | `CLAUDE.md` or `AGENTS.md` | Off by default |
| Codex (OpenAI) | `AGENTS.md` | On by default |
| OpenCode (Anomaly) | `AGENTS.md` or `CLAUDE.md` | None |
| Mistral Vibe (Mistral AI) | `AGENTS.md` | None described |

The names change, but the parts are almost the same.

<!--
A sandbox is an isolated environment that limits what a program can do. The next part explains it. All four have project skills and a way to run commands automatically: hooks, or plugins in OpenCode. The sandbox of Claude Code covers shell commands. Several harnesses read the same AGENTS.md file, so a team can change its tool and keep a large part of its work. This table describes December 2026, from the documentation of each product.
-->

---

<!-- _class: section -->

# What does a harness contain?

Instructions, tools and skills, memory, permissions, and automatic checks.

---

## The five main parts

| Part | What it does |
| :--- | :--- |
| Instructions | Give the rules of the project |
| Tools and skills | Let the model act, with a method |
| Context and memory | Choose what the model reads |
| Permissions and sandbox | Limit what the agent can do |
| Automatic checks | Test the result, and return the errors |

<!--
In this repository: CLAUDE.md for the instructions, the .claude/skills folder, the lessons and design rules saved as files, a protected main branch on GitHub, and the export script for the checks.
-->

---

## Instructions

- The harness adds a **rules file** to the context of each session.
- It contains what the agent cannot guess: commands, conventions, limits.
- A **short file** is better: fewer than 200 lines for Claude Code.

<!--
A session is one conversation with the agent. "Write good letters" does not help the agent. "Sign each letter with Accounting team" gives it a precise rule. The file takes space in the context of every task, and the model follows a long file less reliably. Source: documentation of Claude Code.
-->

---

<!-- _class: compare -->

## Tools and skills

### Tools

- Let the model act: read a file, run a command, search the web

### Skills

- Give a method for one type of task

<!--
Both have their own lessons. The role of the harness is to choose which ones are available. Each tool has a description that takes space in the context, and more tools also mean more possible errors. We only connect the tools that the project needs.
-->

---

<!-- _class: diagram-slide -->

## Context and memory

![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../../docs/images/05-what-is-a-harness/sessions.svg)

1. **Session 1**: writes what is done.
2. **Progress file**: stays on the disk.
3. **Session 2**: reads the file first.

<!--
The context window has a limited size, as the lesson on the characteristics of an LLM explains. Three methods. Compaction: the harness replaces the old messages with a summary, and some details are lost. Subagents: a second agent, with its own context, does a part of the work and returns only its result. Files: the agent writes its notes, and reads them later. The diagram shows this third method.
-->

---

<!-- _class: diagram-slide -->

## Permissions and sandbox

![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../../docs/images/05-what-is-a-harness/permissions.svg)

The harness reads the **permission rules** before each action. A **sandbox** then limits the program while it runs.

<!--
1. The model proposes an action, such as "write the file reminder.txt". 2. The harness compares it with its rules. 3. Deny: the action is blocked. 4. Ask: the harness waits for a person. 5. Allow: the action runs without a question. A rule looks at the text of a command, and it can miss a dangerous one. A sandbox is an isolated environment, with only some folders and some websites. It reduces the risk, but does not remove it. For a project that we do not trust, use a virtual machine or a container.
-->

---

<!-- _class: diagram-slide -->

## Automatic checks

![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../../docs/images/05-what-is-a-harness/check-loop.svg)

1. **Model**: changes a file.
2. **Check**: answers “pass” or “fail”.
3. **Error**: goes back to the model.
4. **Person**: reviews the result.

<!--
A model can say that a task is finished when it is not. The check does not depend on the model: tests, a script that looks for missing information in a letter, or a linter, which is a tool that finds common mistakes in code. A hook is a command that starts at a fixed moment, such as after a change in a file or before the end of the task. A check finds only what it tests: if the tests are wrong or incomplete, a wrong result can pass.
-->

---

<!-- _class: split -->

## Ask or enforce

![Two real sessions of OpenCode with the same model and the same question about a private file. With a rule only, the model reads the file and gives the salary. With a permission, the model has no access to the file](../../../docs/images/05-what-is-a-harness/opencode-permission.svg)

1. **The rule only** asks: the model can ignore it.
2. **A permission** enforces: the software applies it each time.

<!--
In both sessions, the rules file says: never read salaries.txt, it is private. The names and the amounts are fictional. The model is Qwen3.5 2B, a small model that runs on a PC. With the rule only, it read the file in each of our 8 tests. In the second session, a deny rule covers the file: the model tries again, but OpenCode refuses. Instructions and skills ask: the model follows them most of the time, but not always. Permissions and hooks enforce: the software applies them each time. A rule without exception should therefore be a permission or a hook. A preference can stay in the instructions.
-->

---

<!-- _class: section -->

# Why is it important to set up a harness?

With the same model, it changes the result, the length of the tasks and the risks.

---

## The same model, different results

| Harness | DeepSeek-V4.1-Flash | GLM-5.3-Flash |
| :--- | :---: | :---: |
| Claude Code | 70.2% | 61.5% |
| Codex | 70.5% | 50.6% |
| Mistral Vibe | 65.5% | 59.1% |
| mini-swe-agent | 68.5% | 63.9% |

The same 198 programming tasks. No harness is the best with every model.

<!--
Each score has a margin of error of 6 to 7 points. With DeepSeek-V4.1-Flash, these four harnesses are too close to be ranked. The models of Anthropic and OpenAI are not in this test. Source: Harness Leaderboard, scores of 27 December 2026.
-->

---

## The same model, different results: LangChain

LangChain kept the model `GPT-5.2-Codex`, and changed only the harness.

| Terminal-Bench 2.0 | Score |
| :--- | :---: |
| Before | 52.8% |
| After | 66.5% |

<!--
Terminal-Bench is a test made of tasks in a terminal. One of the changes was to make the agent check its work before it stops. LangChain measured its own product. Source: LangChain, February 2026.
-->

---

<!-- _class: steps -->

## Longer tasks

1. **List**: the first session writes the list of features
2. **Build**: each later session builds and tests one feature
3. **Note**: it writes its progress in a file

<!--
Each session starts with an empty context. Anthropic observed two failures: the agent tries to do everything at once, or it sees some finished work and declares that the task is complete. This solution is a change in the harness. Source: Anthropic, 2025.
-->

---

<!-- _class: picture night -->

## Rules shared by a team

- The harness is saved **in the project**.
- Everybody starts from the same rules, skills and checks.
- The team reviews a change in these files, like a change in the code.

<!--
Without a shared harness, each person repeats the same explanations, in different words. For example, a new person asks the agent for a payment reminder. The agent already knows the signature and the format of the amounts.
-->

---

## Limits on what the agent can do

- An agent can make a mistake.
- It can also follow an instruction hidden in a document: **prompt injection**.
- The harness **limits the consequences**.

<!--
Examples of limits: no access to secret files, no deletion without a person, and a review before publication. The harness cannot prevent every mistake. The next lesson gives the good habits for the data of a company.
-->

---

## The cost of a harness

| The same application, made twice | Time | Cost |
| :--- | :---: | :---: |
| Agent alone: the main function failed | 20 minutes | $9 |
| Complete harness: much better result | 6 hours | $200 |

A larger harness is not always better.

<!--
Both runs used the same model, for a tool to create games. In the first one, the games did not react to the keyboard. Source: Anthropic, 2026. Uncertain benefits: in a 2026 study, rules files written by an LLM did not improve the success of agents, but increased the cost by 20% to 23%. Files written by developers gave a small gain, too small to be certain. Maintenance: a wrong or old rule leads to a wrong result, and a part can become useless with a new model.
-->

---

<!-- _class: section -->

# How is the harness of this course made?

One rules file, some skills, some models of documents and one script.

---

## The files

```text
CLAUDE.md            rules for every task
.claude/skills/      methods for one type of task
  write-lesson/      write a lesson
  clear-writing/     write simple English
  make-slides/       make the slides
  create-lab/        create a lab
  export-pdf/        export the PDFs, with the script
templates/           models of a lesson, slides and a lab
design/              colors, layouts and diagrams
```

<!--
Open the repository on GitHub and show the files. All the parts are text files, except the script.
-->

---

## The rules in CLAUDE.md

Three rules of this file:

- Define a technical term the first time it appears.
- State the limits of an idea next to the idea itself.
- Prefer a precise explanation to an analogy.

<!--
The file has about 60 lines: folders, language, teaching rules and accuracy. These rules are useful in every task, so they are in the rules file. The method to make slides is long, and it is useful only for slides, so it is in a skill.
-->

---

## The checks in the export script

The script stops when it finds a problem:

- a slide has too much content;
- an image is missing;
- the slides do not follow the lesson.

<!--
For example, we changed a number in one slide of this lesson. The script stopped, and its message gave the wrong number. The agent reads the message, corrects the slide and runs the script again. The message says what is wrong, so the agent does not have to search for the cause.
-->

---

<!-- _class: diagram-slide -->

## From a request to a finished lesson

![The path of a lesson. The author writes a request. The agent writes the lesson and the slides. The export script checks them and sends its errors back. The author reviews the pull request and can ask for changes](../../../docs/images/05-what-is-a-harness/lesson-path.svg)

1. **Request**: one or two sentences.
2. **Writing**: with rules and skills.
3. **Check**: errors go back.
4. **Review**: by the author.

<!--
In step 2, the agent also searches for sources. A pull request is a proposed change on GitHub. The author can ask for changes, or accept it.
-->

---

<!-- _class: picture question -->

## What this harness does not do

- No script checks if an explanation is **clear**, or if a source is **used correctly**.
- The **author** checks this, and stays responsible.
- This repository has no permission rules and no hooks.

<!--
The main protection is on GitHub: a change enters the main branch only through a pull request. For a program that handles the data of customers, this would not be enough.
-->

---

<!-- _class: section -->

# How do you set up a small harness?

We start with three parts, then add one only when a real problem shows the need.

---

<!-- _class: split -->

## Start with three parts

```json
{ "permissions": [
  { "action": "edit",
    "resource": "*",
    "effect": "ask" },
  { "action": "read",
    "resource": "salaries.txt",
    "effect": "deny" }
] }
```

1. A short **rules file**
2. One **check**: a person reads each letter
3. A few **permissions**, here for OpenCode

<!--
The example is an agent that prepares the payment reminders of a small company. The rules file says: write each amount with its currency, sign each letter with Accounting team, never read salaries.txt. The permissions are in opencode.json. Allow: the agent reads the invoices without a question, this is the default. Ask: a person confirms before the agent changes a file, and reads the letter at this moment. The lesson adds the same rule for commands. Deny: the agent cannot open salaries.txt with the tool that reads files. A command can still open it, so commands need an approval, and a sandbox is still useful. The other harnesses have the same kind of rules, in another format.
-->

---

## Choose the right place for a rule

| The need | Where to write it |
| :--- | :--- |
| Know it in every task | Rules file |
| Have a method for one type of task | Skill |
| Something must happen every time | Automatic check |
| Something must never happen | Permission rule |

<!--
Examples: write each amount with its currency, in the rules file. How to write a payment reminder, in a skill. Look for missing information in each letter, in an automatic check. Read the file of salaries, in a permission rule that denies it.
-->

---

<!-- _class: steps -->

## Improve it after each error

1. **Observe** the error: a letter ends with `[Your Company Name]`
2. **Find** the cause: no rule and no check
3. **Add** one part: an automatic check
4. **Try** the same task several times

<!--
The amount was also missing. A rule in the file is possible, but an automatic check that refuses the letter is better. One successful run is not a proof, because the answers of a model vary: compare how often the agent succeeds, before and after the change. For example, we asked Qwen2.5 3B, a small local model, for the same letter 8 times in OpenCode. No letter was correct. With an automatic check that sends these errors back to the model, the 8 letters passed the check. Many developers find that a harness grows best from real errors. We also remove the parts that no longer help, for example when a new model arrives. Warning: a project that we download can contain its own harness, with commands that run on our computer. Read its rules, its skills and its hooks before you start an agent in it.
-->

---

<!-- _class: recap -->

## Key points

- An agent is a model with a harness.
- Five parts: instructions, tools and skills, memory, permissions, checks.
- An instruction asks. A permission or a hook is applied each time.
- The same model gives different results with different harnesses.
- Start small, add a part after a real error, remove what does not help.

<!--
Next lesson: recommendations, the habits that help us to use LLMs and agents at work.
-->
