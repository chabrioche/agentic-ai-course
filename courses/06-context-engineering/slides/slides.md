---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is context engineering?
author: Pierre Chabriel
---

<!-- _class: title long -->

# What is context engineering?

How do you choose what an agent reads?

Pierre Chabriel

<!--
An agent answers from its context: the text that the model reads at each step. The session gives a method to choose what enters this text, when it enters, and when it must leave. It uses the context window (lesson 2), prompts (lesson 3), agents (lesson 4) and skills (lesson 5). The images of OpenCode come from real sessions of 29 December 2026, with Qwen3.5 2B on our own computer.
-->

---

<!-- _class: picture side -->

## What you will learn

1. Define context engineering
2. Choose the information that a task needs
3. Load it at the start, or on demand
4. Remove what is no longer useful
5. Find the cause of an error in the context

---

<!-- _class: section -->

# What is context engineering?

Choosing everything that the model reads, at each step.

---

<!-- _class: definition -->

## Definition

**Context engineering** is the method to put in the context the information that the next step needs, and nothing more.

The goal is the smallest set of useful tokens.

<!--
The context is all the text that the model receives for one request. The prompt is only one part of it. Source for the goal: Anthropic, 2025.
-->

---

<!-- _class: diagram-slide -->

## From the prompt to the context

![The context contains six blocks. Two of them are written in advance: the system prompt and our request. Four others arrive from the application: the descriptions of the tools, the documents, the earlier messages and the results of the tools. The model reads all of it](../../../docs/images/06-context-engineering/prompt-and-context.svg)

**Figure.** The prompt is one part of the context. The model reads the whole frame.

<!--
We write it: prompt engineering. It arrives during the work. Everything together: context engineering. The text that arrives during the work quickly takes most of the space. Prompt engineering asks: how do we write the request? Context engineering asks: what must the model know now? A clear request with the wrong document gives a wrong answer.
-->

---

## Why a large window is not enough

- **Quality**: in a long text, the model finds a fact less well.
- **Price and time**: an agent sends its context at each step.

Attention is a **budget**: each new token uses a part of it.

<!--
The main models accept about 1 million tokens, so we could send everything. Lesson 2 gives the studies on long contexts. The comparison with a budget comes from Anthropic.
-->

---

<!-- _class: section -->

# What do you put in the context?

What the next step needs, and what the model cannot guess.

---

<!-- _class: diagram-slide -->

## An example with too much information

![An example of a session in OpenCode. We attach five sheets, then we ask for the sampling frequency of Delta. The model answers 8 kHz, the value of the old sheet.](../../../docs/images/06-context-engineering/opencode-all-files.png "0 812")

**Example of a session.** With five sheets, the model takes the value of the **old sheet**.

<!--
A laboratory has four microphones, and five measurement sheets. Two are for Delta: an old one of 2023, with a sampling frequency of 8 kHz, and the current one of 2026, with 32 kHz. The sampling frequency is the number of times per second that we measure the signal. With the wrong value, all the frequencies that we calculate are false. The documents are fictional.
-->

---

## Selecting the information

| Content | Keep | Leave out |
| :--- | :--- | :--- |
| Instructions | Rules that change the result | What the model does well alone |
| Documents | The current version | Old versions, copies |
| Examples | A few different cases | A long list |
| Tools | Those that the task needs | Two similar tools |

For each document: does the answer change if we remove it?

<!--
For the earlier messages: keep the decisions and the open questions. When two documents contradict each other, choose before you send them. If we need both, we write which one is valid.
-->

---

<!-- _class: section -->

# When do you load information?

At the start for every step, on demand for the rest.

---

<!-- _class: diagram-slide -->

## At the start or on demand

![Two rows. At the start: all the documents enter the model, which answers. On demand: the model receives the names of the files, asks for one file, reads it, then answers](../../../docs/images/06-context-engineering/when-to-load.svg)

**Figure.** Documents loaded at the start, or on demand. In the second case, the model reads a list, then opens one file.

<!--
All the documents, useful or not. Names of the files: a short list. One file: only this text enters. A reference is a short text that tells where the information is: the name of a file, a link, the number of a recording. It costs a few tokens. Skills use the same principle, called progressive disclosure.
-->

---

## How to choose

| | At the start | On demand |
| :--- | :--- | :--- |
| Good for | Short rules, always useful | Many documents |
| Advantage | Fast, never forgotten | A small context |
| Risk | Full before the work | The wrong file, or no search |

Most agents **combine** the two.

<!--
Example at the start: "Write each value with its unit". On demand: the sheets, the recordings, the reports. Claude Code reads the rules file at the start, then searches the other files itself.
-->

---

<!-- _class: section -->

# What do you remove, and when?

First the old results, then the old messages, before the window is full.

---

## Four actions

| Action | When |
| :--- | :--- |
| Clear the old results | The agent already used them |
| Summarize | The window is almost full |
| Use a subagent | A lot of reading for a short answer |
| Start again | The task changes, or it is confused |

From the **lightest** to the **strongest**.

<!--
What we lose. Clear: the text of the results, which the agent can read again. Summarize: details, and sometimes an important value. Subagent: the steps of the reading. Start again: everything that is not saved in a file. Lesson 2 explains the summary, called compaction.
-->

---

<!-- _class: diagram-slide -->

## Clearing the old results

![Before: the window contains the instructions, two old results and the latest result. After: each old result is replaced by a short note, the latest result stays, and there is free space](../../../docs/images/06-context-engineering/clear-results.svg)

**Figure.** The context window before and after cleaning. Short notes take the place of the old results.

<!--
The agent can open a file again if it needs it. On a test of long searches, Anthropic measured a gain of 29%, and 84% fewer tokens in a search of 100 steps. The company tested its own product. An independent study on programming tasks found that the cost was about half, with as many problems solved as with a summary (Lindenbauer et al., 2025).
-->

---

<!-- _class: definition -->

## Using a subagent

A **subagent** does one part of the task in its own context, and returns only its result.

The main context stays small, but the total cost does not.

<!--
Example: compare the sampling frequencies of 40 microphones. The subagent reads the sheets and returns a table of 40 lines. According to Anthropic, a subagent can use tens of thousands of tokens, and often returns 1,000 to 2,000. The main agent cannot see an error in the reading.
-->

---

<!-- _class: section -->

# How do you keep information for later?

In a file, which stays when the context is reduced.

---

<!-- _class: diagram-slide -->

## Notes for the next session

![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../../docs/images/06-context-engineering/sessions.svg)

**Figure.** A progress file links two sessions. The second session knows only what is written in the file.

<!--
Session 1: writes what is done. Progress file: stays on the disk. Session 2: reads the file first. A session is one conversation with the agent. A new session starts with an empty context.
-->

---

## What a good note contains

```markdown
# Review of the sampling frequencies

Rule: use only the most recent sheet.

Done
- Delta: 32 kHz (delta-2026.txt)

To do
- Nova, Orion
```

The rule, the results with their **source**, the next action.

<!--
A note must be clear for a reader who saw nothing of the conversation. It does not tell the story of the conversation.
-->

---

<!-- _class: section -->

# How do you correct a bad context?

Look at what the model read, before you change the request.

---

## Find the cause

| What we see | What to do |
| :--- | :--- |
| It invents a value | Add the document, or allow “unknown” |
| It uses an old value | Remove the old version |
| The answer changes each time | Keep one of two contradictory texts |
| It repeats an early error | Start a new session |
| It forgets a rule | Clear old results, use the rules file |

<!--
First question: could a person give the right answer with this text only? If not, the problem is the context. Causes, in order: missing, old, contradictory, false, too long. Lesson 2 presents the first four.
-->

---

<!-- _class: steps -->

## Keep the beginning stable

1. **Stable part**: instructions and tools
2. **Documents** of the task
3. **New** messages and results

<!--
Providers charge less for a text that they have already read, if the beginning of the request is identical. The lesson on recommendations explains this cache. Each removal changes the text, so it is better to clear many old results at once than a few at each step.
-->

---

<!-- _class: recap -->

## Key points

- We choose everything that the model reads, at each step.
- Old or useless documents can make the answer wrong.
- Short rules at the start, the rest on demand.
- We clear, summarize or start again before the window is full.
- Important facts go in a file, with their source.

<!--
When an answer is wrong, we first look at what the model read. Next lesson: what is a harness? It presents the software that does a large part of this work for us.
-->
