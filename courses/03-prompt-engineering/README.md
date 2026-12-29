<h1><img alt="What is prompt engineering?" src="../../docs/images/03-prompt-engineering/header.svg" width="100%"></h1>

**What is prompt engineering, and how do you write a prompt that works?**

The same model can give a useful or a useless answer, depending on the text that we send. This lesson explains how to write this
text, how to add examples and permanent rules, and how to test the result.

## What you will learn

1. Define prompt engineering, and say what a prompt cannot change
2. Write a clear request, with its context, task, constraints and format
3. Use examples and a system prompt
4. Divide a difficult task into several requests
5. Test a prompt on real cases, and improve it

> [!NOTE]
> The images of OpenCode come from real sessions of 29 December 2026. The model is Qwen3.5 2B, a small model that runs on our own computer.

## Before you start

Read these lessons first:

- [What is an LLM?](../01-1-what-is-an-llm/README.md)
- [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is prompt engineering?

Prompt engineering is the work of writing, testing and improving the text that we send to a model. It changes the answer without
changing the model.

### Definition

The text that we send to a model is called a **prompt**. The model reads it, then writes the text that is the most likely to follow.
Each word that we add therefore changes the answer.

**Prompt engineering** is the method to find a prompt that gives good results. It has two parts: we `write` the prompt with a few
principles, then we `test` it and correct it. A survey of these techniques calls it an iterative process, which means that we repeat it
([Schulhoff et al., 2024](https://arxiv.org/pdf/2406.06608v5)).

### From a vague request to a clear one

A team made 6 voice recordings, and wrote a note about the noise in each one. In signal processing, a **noise** is a signal that we do not want. The team wants a
summary of the notes. The table compares two requests for this same work.

<table>
  <tr>
    <th align="left" width="160">Part</th>
    <th align="left" width="280">Vague request</th>
    <th align="left" width="560">Clear request</th>
  </tr>
  <tr>
    <td>Context</td>
    <td>None</td>
    <td>“The team meets tomorrow, to decide which noise to remove first.”</td>
  </tr>
  <tr>
    <td>Task</td>
    <td>“Summarize this file.”</td>
    <td>“Summarize the 6 recordings of the attached file.”</td>
  </tr>
  <tr>
    <td>Constraints</td>
    <td>None</td>
    <td>“Use only the file. If a value is not written, answer <code>unknown</code>.”</td>
  </tr>
  <tr>
    <td>Format</td>
    <td>None</td>
    <td>“A table with 3 columns: number, noise, frequency.”</td>
  </tr>
</table>

With the vague request, the model must choose the length, the audience and the important points. The result can be correct,
but useless for the meeting.

### What a prompt cannot change

A prompt guides the model, but it has three limits:

- **It does not add a capability.** If a model cannot do a task, a better sentence rarely solves the problem. We then need another
  model, or a tool.
- **It does not give missing facts.** The model does not know our files. We must put the information in the prompt.
- **It does not guarantee the answer.** The model can ignore an instruction, and two identical requests can give two different answers.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## How do you write a clear request?

A clear request gives the model what a new colleague would need: the context, the task, the constraints and the expected
format. The model cannot guess what we do not write.

### The four parts of a request

The diagram shows the four parts of a complete request, with the example of the recordings.

<div align="center">

![Four pale blue boxes enter the model. Context: for the recording team. Task: summarize the 6 recordings. Constraints: only facts from the file. Format: a table with 3 columns. The model produces a usable result](../../docs/images/03-prompt-engineering/request-parts.svg#gh-light-mode-only)
![Four pale blue boxes enter the model. Context: for the recording team. Task: summarize the 6 recordings. Constraints: only facts from the file. Format: a table with 3 columns. The model produces a usable result](../../docs/images/03-prompt-engineering/request-parts-dark.svg#gh-dark-mode-only)

</div>

1. **Context**: who will use the result, and why. The model can then choose what is important.
2. **Task**: one precise action, with a verb.
3. **Constraints**: the limits to respect, such as the length, the sources or the points to avoid.
4. **Format**: the form of the result, such as a table, a list or an email.

> [!NOTE]
> A short question does not need the four parts. They become useful when the task is long, or when a mistake has a cost.

### Precise instructions

The guides of the providers give similar advice
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct),
[OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering)). Three habits help the most:

- **Say what to do**, rather than what not to do. "Write in full paragraphs" is clearer than "Do not use lists".
- **Give the reason** behind an instruction. The model can then apply it to a case that we did not write.
- **Allow the answer "unknown"**. An LLM tends to answer even when the information is missing (see
  [How to reduce the risk](../02-characteristics-of-an-llm/README.md#how-to-reduce-the-risk)). This permission reduces the risk, but does
  not remove it.

> For example, "Never use abbreviations" is a rule without a reason. "A machine will read this text aloud, so never use abbreviations" also
> tells the model to avoid symbols.

### Instructions and documents

A prompt often contains our instructions and a document. The model reads everything as one text, so we show `where each part begins
and ends`. We can use titles, or tags such as `<document>` and `</document>`.

```text
<document>
1. Monday, room A. We hear a hum at 50 Hz under the voice. It comes from the power supply.
...
</document>

Make a table of the noises of the document, with their frequency.
```

The order matters too. With long documents, Anthropic recommends placing the documents first and the question at the end. In its tests,
this order improved the answers by up to 30%
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)). Other models may react
differently.

> [!WARNING]
> Tags help the model, but they do not protect us. A document can contain dangerous instructions, and the model can follow them. The lesson
> [Recommendations](../09-recommendations/README.md#prompt-injection) explains this attack.

> [!TIP]
> **Go further**
>
> - [Best practices for prompt engineering, by Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering): examples of requests before and
>   after correction. The first part does not need any code.
> - [Prompt engineering, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering): the same subject for developers who use an API.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## When do you add examples?

We add examples when the format or the style is difficult to describe. The model continues the pattern that it sees.

### A request without an example

The team wants a short label for each note: the type of noise, and its position compared with the voice. The **frequency** is the number of vibrations per
second, in hertz (Hz). The diagram shows where the noises are.

<div align="center">

![The frequencies, from low to high. A rumble at 30 Hz and a hum at 50 Hz are below the voice. The voice goes from 100 Hz to 8 kHz. A hiss at 12 kHz and a whistle at 15 kHz are above it](../../docs/images/03-prompt-engineering/noise-and-voice.svg#gh-light-mode-only)
![The frequencies, from low to high. A rumble at 30 Hz and a hum at 50 Hz are below the voice. The voice goes from 100 Hz to 8 kHz. A hiss at 12 kHz and a whistle at 15 kHz are above it](../../docs/images/03-prompt-engineering/noise-and-voice-dark.svg#gh-dark-mode-only)

</div>

This position is useful, because a simple filter can remove what is below or above the voice. We ask the model to classify one note, without any other
information.

<div align="center">

![A real session of OpenCode. We ask the model to classify a note about a voice recording. It answers with a long text: a category, a subject, a specific issue, an interpretation](../../docs/images/03-prompt-engineering/opencode-no-example.svg#gh-light-mode-only)
![A real session of OpenCode. We ask the model to classify a note about a voice recording. It answers with a long text: a category, a subject, a specific issue, an interpretation](../../docs/images/03-prompt-engineering/opencode-no-example-dark.svg#gh-dark-mode-only)

</div>

The answer is reasonable, but a program cannot use it. The model invented its own categories, and they can change with the next note.

A request without an example is called **zero-shot**.

### The same request with examples

We now show four notes with the expected answer, then the note to classify.

<div align="center">

![The same model receives four notes with their answer, such as hum, low frequency. For the last note, it answers: hiss, high frequency](../../docs/images/03-prompt-engineering/opencode-examples.svg#gh-light-mode-only)
![The same model receives four notes with their answer, such as hum, low frequency. For the last note, it answers: hiss, high frequency](../../docs/images/03-prompt-engineering/opencode-examples-dark.svg#gh-dark-mode-only)

</div>

The model answers `hiss, high frequency`. We never explained the list of categories or the format. The model found them in the examples. A request
with a few examples is called **few-shot**.

> For example, we sent this request 8 times, and the model answered `hiss, high frequency` 8 times. This note looks like the examples. With a note that is
> more different, the same prompt fails more often: the [last part](#testing-on-real-cases) of this lesson shows it.

The parameters of the model do not change. The model uses the examples during this request, and nothing stays for the next one.

### Choosing the examples

The model copies everything in the examples, including what we did not want to show. Good examples have three characteristics:

- **Relevant**: they look like the real cases.
- **Different from each other**: they include the difficult cases, not only the frequent one.
- **Balanced**: if most of the examples have the same answer, the model gives this answer too often.

Anthropic advises 3 to 5 examples
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)).

> [!NOTE]
> Even the order counts. In a 2021 study, researchers changed only the order of four examples. The accuracy of a small version of GPT-3 went from
> 54.3% to 93.4% ([Zhao et al., 2021](https://ar5iv.labs.arxiv.org/html/2102.09690)). This model is old, but the principle remains: we test the
> examples too.

> [!TIP]
> **Go further**
>
> - [Language Models are Few-Shot Learners](https://ar5iv.arxiv.org/html/2005.14165): the 2020 article on GPT-3 that made examples in a prompt popular.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## What is a system prompt?

A system prompt contains the rules that are true for the whole conversation. The developer of an application writes it, and the user usually
does not see it.

### System prompt and user prompt

The model receives two types of instructions, as in the diagram.

<div align="center">

![The system prompt, with rules for every message, and the user prompt, one message, both enter the model. The model reads both, and its answer follows the rules](../../docs/images/03-prompt-engineering/system-prompt.svg#gh-light-mode-only)
![The system prompt, with rules for every message, and the user prompt, one message, both enter the model. The model reads both, and its answer follows the rules](../../docs/images/03-prompt-engineering/system-prompt-dark.svg#gh-dark-mode-only)

</div>

1. **System prompt**: the role, the rules and the format, sent with every request.
2. **User prompt**: the message that the user writes now.
3. **Model**: it reads the two texts together.
4. **Answer**: it answers the user, and respects the rules of the system prompt.

If the two texts are in conflict, providers train their models to give priority to the system prompt
([Wallace et al., 2024](https://arxiv.org/pdf/2404.13208)). OpenAI calls it the "developer message" in its recent documentation
([OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering)).

### An example with an exercise

A student asks: "The highest frequency of my signal is 4 kHz. Which sampling frequency do I need?" The **sampling frequency** is the number of times per second that
we measure the signal. It must be more than two times the highest frequency, so more than 8 kHz here. This rule is the Nyquist-Shannon theorem. We add a system prompt with four instructions:

```text
You help students with signal processing exercises. Write two short sentences.
Give the rule to use. Never give the final value.
```

This is the answer in OpenCode:

<div align="center">

![A real session of OpenCode with the system prompt. The model gives the rule in two sentences, but it also gives the final value, 8 kHz](../../docs/images/03-prompt-engineering/opencode-system-prompt.svg#gh-light-mode-only)
![A real session of OpenCode with the system prompt. The model gives the rule in two sentences, but it also gives the final value, 8 kHz](../../docs/images/03-prompt-engineering/opencode-system-prompt-dark.svg#gh-dark-mode-only)

</div>

The answer has two sentences, and it gives the rule. The model followed these instructions, although the student did not see them.

However, the model also gave the value, `8 kHz`. We wrote "Never give the final value", and it did not respect this instruction. We sent the question 8 times, and the value was in the 8 answers. An instruction
guides the model, but it does not block an answer. If the value must stay hidden, the application must check the answer before the student sees it.

### What to write in it

We put in the system prompt what does not change from one message to the next. The rest stays in the user prompt.

<table>
  <tr>
    <th align="left" width="250">Content</th>
    <th align="left" width="480">Example</th>
    <th align="left" width="270">Where</th>
  </tr>
  <tr>
    <td>Role</td>
    <td>“You help students with signal processing exercises.”</td>
    <td>System prompt</td>
  </tr>
  <tr>
    <td>Permanent rule</td>
    <td>“Give the rule before the calculation.”</td>
    <td>System prompt</td>
  </tr>
  <tr>
    <td>Format of all the answers</td>
    <td>“Write two short sentences.”</td>
    <td>System prompt</td>
  </tr>
  <tr>
    <td>Current question</td>
    <td>“Which sampling frequency do I need?”</td>
    <td>User prompt</td>
  </tr>
  <tr>
    <td>Current document</td>
    <td>The text of this exercise</td>
    <td>User prompt</td>
  </tr>
</table>

### The limits of a role

"You are an expert in physics" is a frequent advice. A role changes the `tone` and the point of view, but it does not add knowledge.

> For example, researchers tested expert roles with six models, on difficult questions with known answers. The roles gave no regular
> improvement of the accuracy ([Basil et al., 2025](https://arxiv.org/abs/2512.05858)).

A precise rule is therefore more useful than a prestigious title.

> [!WARNING]
> A system prompt is not a secret and not a protection. A user can often make the model reveal it, so it must not contain a password
> ([OWASP](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/)). For a rule that must never be broken, we use a control outside the
> model.

> [!TIP]
> **Go further**
>
> - [Playing Pretend: Expert Personas Don't Improve Factual Accuracy](https://arxiv.org/abs/2512.05858): the complete test of the roles, model by model.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How do you divide a difficult task?

When a task has several parts, we can make one request for each part. We can then check each result before the next step.

### One request for each step

Our summary of the recordings contains two different tasks: find the noise of each recording, then write the report. The diagram
separates them.

<div align="center">

![Four boxes in a line. The file with 6 recordings goes to request 1, which finds each noise. A person checks the noises. Request 2 then writes the report. The errors of the first step stop at the check](../../docs/images/03-prompt-engineering/split-task.svg#gh-light-mode-only)
![Four boxes in a line. The file with 6 recordings goes to request 1, which finds each noise. A person checks the noises. Request 2 then writes the report. The errors of the first step stop at the check](../../docs/images/03-prompt-engineering/split-task-dark.svg#gh-dark-mode-only)

</div>

1. **File**: the notes about the 6 recordings.
2. **Request 1**: "For each recording, give its number, its noise and the frequency."
3. **Check**: a person compares the noises with the file, and corrects them.
4. **Request 2**: "Write the report from this list of noises."

This method is called **prompt chaining**. With one large request, an error in a frequency is hidden inside a well-written report. With two requests, we see
it `before` the report exists.

### When one request is enough

Recent models divide many tasks themselves. Anthropic now recommends separate requests mainly in two cases: we want to inspect the
intermediate results, or we must impose the order of the steps
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)).

Each request also takes time and tokens. We therefore start with one request, and we divide it when a part fails.

### Asking the model to reason

Another technique asks the model to write its reasoning before its answer, with words such as "Think step by step". It is called
**chain of thought**. It helped the older models a lot, because the intermediate steps become text that the model can use.

Reasoning models already do this alone. In a 2025 test, this sentence gave them little or no gain, but the answer took 20% to 80% more time
([Meincke et al., 2025](https://gail.wharton.upenn.edu/research-and-insights/tech-report-chain-of-thought/)). With these models, we describe the goal
and the criteria of a good result, and we let the model choose the steps.

> [!TIP]
> **Go further**
>
> - [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents): prompt chaining and four other ways to combine
>   several requests.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## How do you test and improve a prompt?

We try the prompt on several real cases, we change one thing, then we try again. One good answer does not prove that a prompt is good.

### Improving a request step by step

The first result is rarely perfect. We can then improve the request in a precise way:

1. **Name the problem**: "the frequencies are missing" is more useful than "do better".
2. **Correct the request**: add the missing information, constraint or example.
3. **Start a new conversation** when the discussion becomes long or confused. The old mistakes stay in the context, and the
   model continues to read them.
4. **Save what works**: the lesson [What is a skill?](../05-what-is-a-skill/README.md) explains how to keep a method that we use often.

This is enough for a request that we use once. A prompt that runs every day, for example to sort the notes of all the recordings, needs a real test.

### Testing on real cases

The diagram shows the test of a prompt.

<div align="center">

![A loop. Version 1 of the prompt goes to the model with 20 real cases. The 20 answers are compared with the right answers. An arrow goes back to the prompt: change one thing, then test all the cases again](../../docs/images/03-prompt-engineering/test-loop.svg#gh-light-mode-only)
![A loop. Version 1 of the prompt goes to the model with 20 real cases. The 20 answers are compared with the right answers. An arrow goes back to the prompt: change one thing, then test all the cases again](../../docs/images/03-prompt-engineering/test-loop-dark.svg#gh-dark-mode-only)

</div>

1. **Prompt**: we save each version, with its date.
2. **Model**: we send the same 20 real cases, including some difficult ones.
3. **Answers**: we keep all the results.
4. **Compare**: we count the correct answers. The right answers were written by a person, before the test.

We change `one thing at a time`. If we change the examples and the format together, we do not know which change helped. We also test all the cases again,
because a correction for one case can create an error in another one.

> For example, we tested our prompt with the note "We hear only the speaker, without any problem", 8 times. Version 1 gave the right label 6 times, often with
> other words around it. It also invented `loud, high volume` and `voice, normal frequency`. In version 2, we added one line: "If the voice has no problem, answer:
> no noise". The answer was exactly `no noise` 8 times. The change stays, if the other notes still give the right answer.

### A prompt depends on its model

A prompt that works with one model can give a weaker result with another one. Small details can count.

> For example, researchers changed only the format of a prompt, such as the spaces and the separators, on 53 tasks. For one model, Llama 2 13B, the
> accuracy changed by up to 76 points ([Sclar et al., 2024](https://arxiv.org/html/2310.11324v2)).

Recent models can also react too strongly to old prompts. Anthropic advises to replace "CRITICAL: You MUST use this tool" with a normal
sentence, because its newer models follow instructions more closely
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)).

We therefore `run the test again` when the model changes, and we remove the instructions that are no longer useful. This is also why the
"secret" prompts sold on many websites become old quickly.

> [!NOTE]
> At some point, the words are correct, but the model still lacks information, or has too much of it. The problem is then the context, and not the
> sentence. This is the subject of the lesson [What is context engineering?](../06-context-engineering/README.md)

> [!TIP]
> **Go further**
>
> - [Your AI Product Needs Evals, by Hamel Husain](https://hamel.dev/blog/posts/evals/): how to build tests for an application that uses an LLM, with a real
>   example. The article is for developers.
> - [The Prompt Report](https://arxiv.org/pdf/2406.06608v5): a survey of 58 techniques for text, with their names and their limits.

<p>
  <img alt="" src="../../docs/images/sections/section-7.svg" width="100%">
</p>

## Key points

- Prompt engineering is the work of writing, testing and improving the text that we send to a model.
- A clear request gives the context, the task, the constraints and the format.
- Examples show a format that is difficult to describe. A system prompt gives the rules of the whole conversation.
- If a task fails in one request, we divide it, and we check each step.
- We test a prompt on real cases, change one thing at a time, and test again when the model changes.

To practise, do the [lab](lab/README.md): improve a request step by step, to sort the noises of voice recordings.

The next lesson, [What is an agent?](../04-what-is-an-agent/README.md), explains how a model uses tools to reach a goal.

## Sources

All the links were checked on 2026-12-29. The images and the numbers about our sessions come from OpenCode 2.7.0, on the same day.

- [The Prompt Report, by Schulhoff et al.](https://arxiv.org/pdf/2406.06608v5), checked on 2026-12-29
- [Prompting best practices, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct), checked on 2026-12-29
- [Best practices for prompt engineering, by Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering), checked on 2026-12-29
- [Prompt engineering, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering), checked on 2026-12-29
- [Language Models are Few-Shot Learners](https://ar5iv.arxiv.org/html/2005.14165), checked on 2026-12-29
- [Calibrate Before Use, by Zhao et al.](https://ar5iv.labs.arxiv.org/html/2102.09690), checked on 2026-12-29
- [The Instruction Hierarchy, by Wallace et al.](https://arxiv.org/pdf/2404.13208), checked on 2026-12-29
- [Playing Pretend: Expert Personas Don't Improve Factual Accuracy, by Basil et al.](https://arxiv.org/abs/2512.05858), checked on 2026-12-29
- [System prompt leakage, by OWASP](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/), checked on 2026-12-29
- [The decreasing value of chain of thought, by Meincke et al.](https://gail.wharton.upenn.edu/research-and-insights/tech-report-chain-of-thought/), checked on 2026-12-29
- [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents), checked on 2026-12-29
- [Sensitivity of language models to the format of a prompt, by Sclar et al.](https://arxiv.org/html/2310.11324v2), checked on 2026-12-29
- [Your AI Product Needs Evals, by Hamel Husain](https://hamel.dev/blog/posts/evals/), checked on 2026-12-29
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-29
