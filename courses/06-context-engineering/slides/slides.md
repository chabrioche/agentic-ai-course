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

1. **We write it**: prompt engineering.
2. **It arrives during the work**.
3. **Everything together**: context engineering.

<!--
The text that arrives during the work quickly takes most of the space. Prompt engineering asks: how do we write the request? Context engineering asks: what must the model know now? A clear request with the wrong document gives a wrong answer.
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

<!-- _class: picture down -->

## Where the term comes from

- **June 2025**: Tobi Lütke prefers it to “prompt engineering”.
- Andrej Karpathy agrees: “just the right information for the next step”.

<!--
Tobi Lütke is the head of Shopify, and Andrej Karpathy is a well-known AI researcher. The limit between the two terms is not official: some authors use "prompt engineering" for everything that the model reads. Source: Simon Willison, 2025.
-->

---

<!-- _class: section -->

# What do you put in the context?

What the next step needs, and what the model cannot guess.

---

<!-- _class: diagram-slide -->

## An example with too much information

![A real session of OpenCode. We attach five sheets, then we ask for the sampling frequency of Delta. The model answers 8 kHz, the value of the old sheet. The context has 1.9K tokens](../../../docs/images/06-context-engineering/opencode-all-files.png)

With five sheets, the model takes the value of the **old sheet**.

<!--
A laboratory has four microphones, and five measurement sheets. Two are for Delta: an old one of 2023, with a sampling frequency of 8 kHz, and the current one of 2026, with 32 kHz. The sampling frequency is the number of times per second that we measure the signal. With the wrong value, all the frequencies that we calculate are false. The documents are fictional.
-->

---

<!-- _class: diagram-slide -->

## An example with too much information: one file

![The same question with one sheet attached. The model answers that the sampling frequency is 32 kHz. The context has 536 tokens](../../../docs/images/06-context-engineering/opencode-one-file.png)

Correct answers: **0 out of 8** with five sheets, **8 out of 8** with one.

<!--
The model and the question are the same. The context is more than three times smaller. With the five sheets, the model gave only the old value 6 times. Twice, it gave several values without choosing. Eight sessions with a very small model are not a benchmark, but the same problem comes back with hundreds of pages.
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

## The right level of detail for instructions

| Level | Instruction |
| :--- | :--- |
| Too general | “Manage the sheets well.” |
| Too detailed | “If the microphone is Delta and the year is 2026...” |
| Useful | “Use the most recent sheet. Name the file.” |

<!--
Very detailed rules try to describe each case, and they break with a new case. Very general rules give no useful signal. The complete useful instruction: "Use the most recent sheet of the microphone. Name the file in your answer. If two sheets have the same year, ask."
-->

---

<!-- _class: picture up -->

## The tools also take space

- The model reads the **description** of each tool.
- 58 tools can take about **55,000 tokens**.
- We connect only the tools of the **project**.

<!--
Anthropic measured five services with 58 tools, before the conversation starts. With a search tool that loads only the necessary descriptions, Opus 4.5 went from 79.5% to 88.1% on a test of tools. If a person cannot say which of two tools to use, the model has the same difficulty.
-->

---

<!-- _class: section -->

# When do you load information?

At the start for every step, on demand for the rest.

---

<!-- _class: diagram-slide -->

## At the start or on demand

![Two rows. At the start: all the documents enter the model, which answers. On demand: the model receives the names of the files, asks for one file, reads it, then answers](../../../docs/images/06-context-engineering/when-to-load.svg)

1. **All the documents**, useful or not.
2. **Names of the files**: a short list.
3. **One file**: only this text enters.

<!--
A reference is a short text that tells where the information is: the name of a file, a link, the number of a recording. It costs a few tokens. Skills use the same principle, called progressive disclosure.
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

<!-- _class: picture side -->

## Help the agent to find the right file

- **Clear names**: `delta-2026-current.txt`
- **One place** for the old files: `archive/`
- **A short index**: one line for each document

<!--
We gave our question 8 times to an agent that could list and read the files itself. It gave the current value 5 times, and the old value 3 times. We then renamed the two files of Delta, with "old" and "current" in their names: the agent gave the current value 8 times out of 8. Loading on demand reduces the context, but it does not always choose the right version for us.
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

The agent can open a file again if it needs it.

<!--
On a test of long searches, Anthropic measured a gain of 29%, and 84% fewer tokens in a search of 100 steps. The company tested its own product. An independent study on programming tasks found that the cost was about half, with as many problems solved as with a summary (Lindenbauer et al., 2025).
-->

---

## Writing a good summary

- The **goal** and the rules of the user.
- The **decisions** and the exact **values**.
- What **remains** to do.

“Delta: 32 kHz, from `delta-2026.txt`. Still to do: Nova.”

<!--
A summary must keep what the agent cannot find again. "We talked about the sampling frequencies" is a useless summary. Before a compaction, we can tell the agent what to keep.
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

<!-- _class: compare -->

## Keep the errors that are useful

### Keep

“This command failed.” The model avoids the same action.

### Remove or correct

“The sampling frequency is 8 kHz.” The next steps would use this false fact.

<!--
The developers of the agent Manus keep the failed actions in the context (Ji, 2025).
-->

---

<!-- _class: section -->

# How do you keep information for later?

In a file, which stays when the context is reduced.

---

<!-- _class: diagram-slide -->

## Notes for the next session

![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../../docs/images/06-context-engineering/sessions.svg)

1. **Session 1**: writes what is done.
2. **Progress file**: stays on the disk.
3. **Session 2**: reads the file first.

<!--
A session is one conversation with the agent. A new session starts with an empty context.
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

<!-- _class: picture down -->

## Notes also help during one session

- The goal is **far** from the current step.
- The agent writes its **list of tasks** again.
- The goal is then in the most **recent** text.

<!--
Manus uses this method for tasks of about 50 actions. A note can be false or old, and the agent reads it as a fact in each session. Give the source of each result, read the notes regularly, and delete those that are finished.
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

<!-- _class: picture up -->

## Look at the size

- **Before** the first request.
- **After** the documents.
- **At the end** of the task.

<!--
Most agents show the number of tokens. In OpenCode, it is at the bottom of the screen. If the context is already large before the first request, the instructions and the tools take too much space.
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

## The limits of the method

- It improves the **chances**, without a guarantee.
- The model can ignore a **correct** document.
- We compare the results on **real cases**.

<!--
No simple test says that a context is good. We compare before and after the change, as in the lesson on prompt engineering.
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
