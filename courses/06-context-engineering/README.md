<h1><img alt="What is context engineering?" src="../../docs/images/06-context-engineering/header.svg" width="100%"></h1>

**What is context engineering, and how do you choose what an agent reads?**

An agent answers from its context: the text that the model reads at each step. This lesson gives a method to choose what enters this
text, when it enters, and when it must leave.

## What you will learn

1. Define context engineering, and distinguish it from prompt engineering
2. Choose the information that a task needs
3. Decide what to load at the start, and what to load on demand
4. Remove what is no longer useful, without losing an important fact
5. Find the cause of an error in the context

## Before you start

This lesson also uses the [context window](../02-characteristics-of-an-llm/README.md). Read these lessons first:

- [What is prompt engineering?](../03-prompt-engineering/README.md)
- [What is an agent?](../04-what-is-an-agent/README.md)
- [What is a skill?](../05-what-is-a-skill/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is context engineering?

Context engineering is the work of choosing everything that the model reads, at each step of a task. The prompt is only one part of it.

### Definition

The **context** is all the text that the model receives for one request. **Context engineering** is the method to put in it the
information that the next step needs, and nothing more.

Anthropic describes the goal as the `smallest set of useful tokens` that makes the expected result likely
([Anthropic, 2025](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents)).

### From the prompt to the context

The diagram shows what the model reads when an agent works.

<div align="center">

![The context contains six blocks. Two of them are written in advance: the system prompt and our request. Four others arrive from the application: the descriptions of the tools, the documents, the earlier messages and the results of the tools. The model reads all of it](../../docs/images/06-context-engineering/prompt-and-context.svg#gh-light-mode-only)
![The context contains six blocks. Two of them are written in advance: the system prompt and our request. Four others arrive from the application: the descriptions of the tools, the documents, the earlier messages and the results of the tools. The model reads all of it](../../docs/images/06-context-engineering/prompt-and-context-dark.svg#gh-dark-mode-only)

</div>

1. **The text that we write**: the system prompt and our request. This is the subject of prompt engineering.
2. **The text that arrives during the work**: the application adds it, and it quickly takes most of the space.
3. **The context**: context engineering looks at the two groups together.

The table compares the two methods.

<table>
  <tr>
    <th align="left" width="200"></th>
    <th align="left" width="400">Prompt engineering</th>
    <th align="left" width="400">Context engineering</th>
  </tr>
  <tr>
    <td>Question</td>
    <td>How do we write the request?</td>
    <td>What must the model know now?</td>
  </tr>
  <tr>
    <td>Object</td>
    <td>The words of one text</td>
    <td>All the text that the model reads</td>
  </tr>
  <tr>
    <td>Moment</td>
    <td>Before we send the request</td>
    <td>At each step of the agent</td>
  </tr>
  <tr>
    <td>Example</td>
    <td>“Answer in one short sentence.”</td>
    <td>Give the measurement sheet of 2026, and not the one of 2023</td>
  </tr>
</table>

The two methods complete each other. A clear request with the wrong document gives a wrong answer.

### Why a large window is not enough

The main models accept about 1 million tokens, so we could send everything. However, a long context has two costs:

- **Quality**: the model finds the important information less well. Lesson 2 gives the [studies on long
  contexts](../02-characteristics-of-an-llm/README.md#long-contexts).
- **Price and time**: an agent sends its context again [at each step](../04-what-is-an-agent/README.md#the-context-grows-at-each-step).

Anthropic compares the attention of a model to a `budget`: each new token uses a part of it.

### Where the term comes from

In June 2025, Tobi Lütke, the head of Shopify, wrote that he preferred this term to "prompt engineering". Andrej Karpathy, a well-known AI researcher,
agreed. He described it as filling the context window "with just the right information for the next step"
([Willison, 2025](https://simonwillison.net/2025/Jun/27/context-engineering/)).

> [!NOTE]
> The limit between the two terms is not official. Some authors use "prompt engineering" for everything that the model reads.

> [!TIP]
> **Go further**
>
> - [Effective context engineering for AI agents, by Anthropic](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents): how developers
>   choose what enters the context of an agent.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## What do you put in the context?

We put what the next step needs, and what the model cannot guess. For each document, we ask one question: does the answer change if we remove it?

### An example with too much information

A laboratory has four microphones, and five measurement sheets. The microphone Delta has two of them: an old sheet of 2023, and the current one of 2026. The
documents are fictional.

We look for the **sampling frequency** of Delta: the number of times per second that we measure the signal. It went from 8 to 32 kHz, so from 8,000 to
32,000 measurements per second. With the wrong value, all the frequencies that we calculate are false.

We attach the five files in OpenCode, and we ask for this value. The model is Qwen3.5 2B, a small model on our own computer:

<div align="center">

![A real session of OpenCode with five sheets attached. The question is about Delta. The model answers 8 kHz, the value of the old sheet. The context has 1.9K tokens](../../docs/images/06-context-engineering/opencode-all-files.svg#gh-light-mode-only)
![A real session of OpenCode with five sheets attached. The question is about Delta. The model answers 8 kHz, the value of the old sheet. The context has 1.9K tokens](../../docs/images/06-context-engineering/opencode-all-files-dark.svg#gh-dark-mode-only)

</div>

The answer is false: the model took the value of the old sheet. We then attach only the current sheet:

<div align="center">

![The same question with one sheet attached. The model answers that the sampling frequency is 32 kHz. The context has about 540 tokens](../../docs/images/06-context-engineering/opencode-one-file.svg#gh-light-mode-only)
![The same question with one sheet attached. The model answers that the sampling frequency is 32 kHz. The context has about 540 tokens](../../docs/images/06-context-engineering/opencode-one-file-dark.svg#gh-dark-mode-only)

</div>

The answer is correct, and the context is more than three times smaller. The model and the question are the same.

<table>
  <tr>
    <th align="left" width="460">Context</th>
    <th align="center" width="270">Correct answers</th>
    <th align="center" width="270">Tokens</th>
  </tr>
  <tr>
    <td>The five sheets</td>
    <td align="center">0 out of 8</td>
    <td align="center">about 2,000</td>
  </tr>
  <tr>
    <td>The sheet of 2026</td>
    <td align="center">8 out of 8</td>
    <td align="center">about 540</td>
  </tr>
</table>

With the five sheets, the model gave only the old value 6 times. Twice, it gave several values without choosing. Nothing in our question said that the sheet of 2023 was no longer valid.

> [!NOTE]
> Eight sessions with a very small model are not a benchmark. A larger model makes fewer errors with five short files. The same problem
> comes back with hundreds of pages.

### Selecting the information

The table gives a rule for each type of content.

<table>
  <tr>
    <th align="left" width="230">Content</th>
    <th align="left" width="385">Keep</th>
    <th align="left" width="385">Leave out</th>
  </tr>
  <tr>
    <td>Instructions</td>
    <td>The rules that change the result</td>
    <td>What the model already does well alone</td>
  </tr>
  <tr>
    <td>Documents</td>
    <td>The current version, and the useful pages</td>
    <td>Old versions, copies, and “just in case” files</td>
  </tr>
  <tr>
    <td>Examples</td>
    <td>A few different cases</td>
    <td>A long list of special cases</td>
  </tr>
  <tr>
    <td>Tools</td>
    <td>The tools that the task needs</td>
    <td>Two tools that do almost the same thing</td>
  </tr>
  <tr>
    <td>Earlier messages</td>
    <td>The decisions and the open questions</td>
    <td>The attempts that failed for a known reason</td>
  </tr>
</table>

When two documents contradict each other, we choose `before` we send them. If we need both, we write which one is valid.

### The right level of detail for instructions

The instructions can fail in two opposite ways. Very detailed rules try to describe each case, and they break with a new case. Very general rules give
no useful signal. The table shows a level between the two.

<table>
  <tr>
    <th align="left" width="200">Level</th>
    <th align="left" width="800">Instruction for the agent of the laboratory</th>
  </tr>
  <tr>
    <td>Too general</td>
    <td>“Manage the sheets well.”</td>
  </tr>
  <tr>
    <td>Too detailed</td>
    <td>“If the microphone is Delta and the year is 2026, answer 32. If the microphone is Nova...”</td>
  </tr>
  <tr>
    <td>Useful</td>
    <td>“Use the most recent sheet of the microphone. Name the file in your answer. If two sheets have the same year, ask.”</td>
  </tr>
</table>

### The tools also take space

Each tool has a description, and the model reads it even when it does not use the tool. With many tools, the descriptions take a large part of the window.

> For example, Anthropic measured five services with 58 tools: their descriptions take about 55,000 tokens before the conversation starts. With a search
> tool that loads only the necessary descriptions, the model Opus 4.5 went from 79.5% to 88.1% on a test of tools
> ([Anthropic, 2025](https://anthropic.com/engineering/advanced-tool-use)).

We therefore connect only the tools of the current project. If a person cannot say which of two tools to use, the model has the same difficulty.

> [!TIP]
> **Go further**
>
> - [Context engineering for coding agents, by Birgitta Böckeler](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html): what
>   a coding agent can load, and who decides to load it.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## When do you load information?

We load at the start what every step needs. The rest stays outside, and the agent reads it when a step needs it.

### At the start or on demand

The diagram compares the two solutions.

<div align="center">

![Two rows. At the start: all the documents enter the model, which answers. On demand: the model receives the names of the files, asks for one file, reads it, then answers](../../docs/images/06-context-engineering/when-to-load.svg#gh-light-mode-only)
![Two rows. At the start: all the documents enter the model, which answers. On demand: the model receives the names of the files, asks for one file, reads it, then answers](../../docs/images/06-context-engineering/when-to-load-dark.svg#gh-dark-mode-only)

</div>

1. **All the documents**: they enter the context before the first step, useful or not.
2. **Names of the files**: the model receives a short list, and chooses.
3. **One file**: a tool reads it, and only this text enters the context.

A `reference` is a short text that tells where the information is: the name of a file, a link or the number of a recording. It costs a few tokens, and the agent can
open it at any moment. The lesson on skills shows the same principle, called
[progressive disclosure](../05-what-is-a-skill/README.md#a-smaller-context).

### How to choose

Each solution has a weakness. The table helps to choose.

<table>
  <tr>
    <th align="left" width="200"></th>
    <th align="left" width="400">At the start</th>
    <th align="left" width="400">On demand</th>
  </tr>
  <tr>
    <td>Good for</td>
    <td>Short rules, useful in every task</td>
    <td>Many documents, or data that changes</td>
  </tr>
  <tr>
    <td>Advantage</td>
    <td>Fast, and never forgotten</td>
    <td>A small context, and recent data</td>
  </tr>
  <tr>
    <td>Risk</td>
    <td>The context is full before the work</td>
    <td>The agent does not search, or opens the wrong file</td>
  </tr>
  <tr>
    <td>Example</td>
    <td>“Write each value with its unit.”</td>
    <td>The sheets, the recordings, the reports</td>
  </tr>
</table>

Most agents combine the two. For example, Claude Code reads the rules file of the project at the start, then it searches the other files itself
([Anthropic, 2025](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents)).

### Help the agent to find the right file

On demand, the agent chooses from the names that it sees. We gave our question 8 times to an agent that could list and read the files itself. It gave the current value 5 times, and the
old value of `delta-2023.txt` 3 times. The context has about 1,400 tokens instead of 2,000. Loading on demand reduces the context, but it `does not always choose the
right version` for us.

We then renamed the two files of Delta, `delta-2023-old.txt` and `delta-2026-current.txt`. The agent gave the current value 8 times out of 8.

Three habits help:

- **Clear names**: `delta-2026-current.txt` says more than `sheet-final-v2.txt`.
- **One place for old files**: a folder `archive/`, with a rule that forbids its use.
- **A short index**: one file that lists the documents, with one line for each.

> [!NOTE]
> Another method searches a large collection of documents for the passages that are close to the question, then adds them to the prompt. It is called
> RAG, for retrieval-augmented generation. It is outside this lesson.

> [!TIP]
> **Go further**
>
> - [Advanced tool use, by Anthropic](https://anthropic.com/engineering/advanced-tool-use): how an agent finds a tool among hundreds, without reading all the
>   descriptions.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## What do you remove, and when?

We remove what the next steps no longer need: first the old results of the tools, then the old messages. We do it before the window is full.

### Four actions

The table gives four actions, from the lightest to the strongest.

<table>
  <tr>
    <th align="left" width="230">Action</th>
    <th align="left" width="385">When</th>
    <th align="left" width="385">What we lose</th>
  </tr>
  <tr>
    <td>Clear the old results</td>
    <td>The agent read long files, and it already used them</td>
    <td>The text of these results. The agent can read them again</td>
  </tr>
  <tr>
    <td>Summarize</td>
    <td>The task continues, but the window is almost full</td>
    <td>Details, and sometimes an important value</td>
  </tr>
  <tr>
    <td>Give a part to a subagent</td>
    <td>A step needs a lot of reading for a short answer</td>
    <td>The steps of this reading</td>
  </tr>
  <tr>
    <td>Start again</td>
    <td>The task changes, or the conversation is confused</td>
    <td>Everything that is not saved in a file</td>
  </tr>
</table>

Lesson 2 explains the summary, called [compaction](../02-characteristics-of-an-llm/README.md#when-the-context-window-is-full). A
[subagent](../04-what-is-an-agent/README.md#several-agents) is a second agent with its own context.

### Clearing the old results

An agent reads many files, and it needs each one only for a few steps. The application can replace an old result with a short note, such as "sheet read, sampling
frequency: 32 kHz".

<div align="center">

![Before: the window contains the instructions, two old results and the latest result. After: each old result is replaced by a short note, the latest result stays, and there is free space](../../docs/images/06-context-engineering/clear-results.svg#gh-light-mode-only)
![Before: the window contains the instructions, two old results and the latest result. After: each old result is replaced by a short note, the latest result stays, and there is free space](../../docs/images/06-context-engineering/clear-results-dark.svg#gh-dark-mode-only)

</div>

1. **Before**: the old results take most of the window.
2. **After**: the instructions, the decisions and the latest result stay. The agent can open a file again if it needs it.

> For example, on a test of long searches, Anthropic measured a gain of 29% when the old results are cleared. In a search of 100 steps, the agent used 84%
> fewer tokens ([Anthropic, 2025](https://claude.com/blog/context-management)). The company tested its own product.

An independent study found a similar effect on programming tasks. Hiding the old results cost about half as much as keeping everything, and the agent solved as
many problems as with a summary ([Lindenbauer et al., 2025](https://arxiv.org/abs/2508.21433)).

### Writing a good summary

A summary must keep what the agent cannot find again. Before a compaction, we can tell the agent what to keep:

- the goal and the rules that the user gave during the conversation;
- the decisions, with their reason;
- the exact values, such as a frequency, a date or the name of a file;
- what remains to do.

> For example, "We talked about the sampling frequencies" is a useless summary. "Delta: 32 kHz, from `delta-2026.txt`. Still to do: Nova" lets the work continue.

### Using a subagent

A subagent does one part of the task in its own context, and returns only its result.

> For example, one agent must compare the sampling frequencies of 40 microphones. A subagent reads the sheets, and returns a table of 40 lines. The main agent
> never sees the text of the sheets.

According to Anthropic, a subagent can use tens of thousands of tokens, and often returns a summary of 1,000 to 2,000
([Anthropic, 2025](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents)). The main context stays small, but the `total cost` does not
become smaller. The main agent also cannot see an error in the reading.

### Keep the errors that are useful

We should not remove everything that failed. The developers of the agent Manus keep the failed actions in the context, because the model then
avoids the same action ([Ji, 2025](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)).

However, a false fact is dangerous, because the next steps use it. We therefore keep "this command failed", and we remove or correct "the sampling frequency is 8 kHz".

> [!TIP]
> **Go further**
>
> - [Managing context, by Anthropic](https://claude.com/blog/context-management): how the old results are cleared, and the results of the tests.
> - [The Complexity Trap](https://arxiv.org/abs/2508.21433): the study that compares a summary with the simple removal of old results.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How do you keep information for later?

We write it in a file. The file stays when the context is reduced, or when a new session starts.

### Notes for the next session

A **session** is one conversation with the agent. A new session starts with an empty context. The diagram shows how a file links two sessions.

<div align="center">

![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../docs/images/06-context-engineering/sessions.svg#gh-light-mode-only)
![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../docs/images/06-context-engineering/sessions-dark.svg#gh-dark-mode-only)

</div>

1. **Session 1**: the agent finishes a part of the task, then writes what is done and what remains.
2. **Progress file**: the file stays on the disk when the session ends.
3. **Session 2**: the new session reads the file first, and continues the work.

### What a good note contains

A note must be clear for a reader who saw nothing of the conversation. Here is the progress file of an agent that reads our measurement sheets:

```markdown
# Review of the sampling frequencies

Rule: use only the most recent sheet of each microphone.

Done
- Delta: 32 kHz (delta-2026.txt)
- Atlas: 16 kHz (atlas-2026.txt)

To do
- Nova, Orion
```

It gives the rule, the results with their `source`, and the next action. It does not tell the story of the conversation.

> [!WARNING]
> A note can be false or old, and the agent reads it as a fact in each session. We give the source of each result, we read the notes regularly, and we delete
> those that are finished.

### Notes also help during one session

On a long task, the goal is at the beginning of the context, far from the current step. An agent can write its list of tasks again after each step. The goal and the
next action are then at the end of the context, among the most recent text. Manus uses this method for tasks of about 50 actions
([Ji, 2025](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)).

> [!TIP]
> **Go further**
>
> - [Effective harnesses for long-running agents, by Anthropic](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents): how a
>   progress file helps an agent to work during many sessions.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## How do you correct a bad context?

When an answer is wrong, we look at what the model read before we change our request. We then correct one part, and we try again.

### Find the cause

The first question is: could a person give the right answer with this text only? If not, the problem is the context. Lesson 2 presents the
[four frequent problems](../02-characteristics-of-an-llm/README.md#what-can-go-wrong-in-the-context). The table gives an action for each one, and for a context that is
too long.

<table>
  <tr>
    <th align="left" width="340">What we see</th>
    <th align="left" width="260">Probable cause</th>
    <th align="left" width="400">What to do</th>
  </tr>
  <tr>
    <td>The model invents a value</td>
    <td>Missing information</td>
    <td>Add the document, or allow the answer “unknown”</td>
  </tr>
  <tr>
    <td>It uses a value from last year</td>
    <td>Old information</td>
    <td>Remove the old version, and read the file again</td>
  </tr>
  <tr>
    <td>The answer changes each time</td>
    <td>Two contradictory texts</td>
    <td>Keep one, or write which one is valid</td>
  </tr>
  <tr>
    <td>It repeats an early error</td>
    <td>False information</td>
    <td>Start a new session with the correct fact</td>
  </tr>
  <tr>
    <td>It forgets a rule</td>
    <td>Context too long</td>
    <td>Clear the old results, and write the rule in the rules file</td>
  </tr>
</table>

### Look at the size

Most agents show the number of tokens in the context. We look at three moments: before the first request, after the documents, and at the end of the
task. In OpenCode, the number is at the bottom of the screen, as in the images of this lesson.

If the context is already large `before the first request`, the instructions and the tools take too much space.

### Keep the beginning stable

Providers charge less for a text that they have already read, if the beginning of the request is identical. The lesson
[Recommendations](../09-recommendations/README.md#how-to-reduce-the-cost) explains this cache. The order of the context therefore matters:

1. The stable part first: instructions and tools.
2. Then the documents of the task.
3. The new messages and results at the end.

Each removal changes the text, and the provider must read again what follows it. It is better to clear many old results `at once` than a few at each step.

### The limits of the method

Context engineering improves the chances of a good answer, but it does not guarantee it. The model still interprets the text, and it can ignore a correct
document. No simple test says that a context is good, so we compare the results on [real
cases](../03-prompt-engineering/README.md#testing-on-real-cases), before and after the change.

> [!TIP]
> **Go further**
>
> - [Context engineering lessons from Manus, by Yichao Ji](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus): the
>   choices of a team that built its agent four times, with the role of the cache.

<p>
  <img alt="" src="../../docs/images/sections/section-7.svg" width="100%">
</p>

## Key points

- Context engineering is the work of choosing everything that the model reads, at each step.
- We put what the next step needs. Old, useless or contradictory documents can make the answer wrong.
- Short and permanent rules are loaded at the start. The rest is loaded on demand, from clear names.
- We clear old results, summarize, use a subagent or start again, before the window is full.
- Important facts go in a file, with their source. When an answer is wrong, we first look at what the model read.

To practise, do the [lab](lab/README.md): ask the same question with different files, and compare the answers.

The next lesson, [What is a harness?](../07-what-is-a-harness/README.md), presents the software that does a large part of this work for us.

## Sources

All the links were checked on 2026-12-29. The images and the numbers about our sessions come from OpenCode 2.7.0, on the same day.

- [Effective context engineering for AI agents, by Anthropic](https://anthropic.com/engineering/effective-context-engineering-for-ai-agents), checked on 2026-12-29
- [Context engineering, by Simon Willison](https://simonwillison.net/2025/Jun/27/context-engineering/), checked on 2026-12-29
- [Context engineering for coding agents, by Birgitta Böckeler](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html), checked on 2026-12-29
- [Advanced tool use, by Anthropic](https://anthropic.com/engineering/advanced-tool-use), checked on 2026-12-29
- [Managing context, by Anthropic](https://claude.com/blog/context-management), checked on 2026-12-29
- [The Complexity Trap, by Lindenbauer et al.](https://arxiv.org/abs/2508.21433), checked on 2026-12-29
- [Context engineering lessons from Manus, by Yichao Ji](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus), checked on 2026-12-29
- [Effective harnesses for long-running agents, by Anthropic](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents), checked on 2026-12-29
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-29
