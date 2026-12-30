---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is prompt engineering?
author: Pierre Chabriel
---

<!-- _class: title long -->

# What is prompt engineering?

What is it, and how do you write a prompt that works?

Pierre Chabriel

<!--
The same model can give a useful or a useless answer, depending on the text that we send. The session explains how to write this text, how to add examples and permanent rules, and how to test the result. The images of OpenCode come from real sessions of 29 December 2026, with Qwen3.5 2B on our own computer.
-->

---

<!-- _class: picture up -->

## What you will learn

1. Define prompt engineering, and its limits
2. Write a clear request
3. Use examples and a system prompt
4. Divide a difficult task
5. Test a prompt, and improve it

---

<!-- _class: section -->

# What is prompt engineering?

Writing, testing and improving the text that we send to a model.

---

<!-- _class: definition -->

## Definition

A **prompt** is the text that we send to a model. **Prompt engineering** is the method to find a prompt that gives good results.

We write the prompt, then we test it and correct it.

<!--
The model reads the prompt, then writes the text that is the most likely to follow. Each word that we add therefore changes the answer. The model itself does not change. Source: The Prompt Report, Schulhoff et al., 2024.
-->

---

## From a vague request to a clear one

| Part | Vague | Clear |
| :--- | :--- | :--- |
| Context | None | “The team meets tomorrow.” |
| Task | “Summarize this file.” | “Summarize the 6 recordings.” |
| Constraints | None | “If a value is not written, answer unknown.” |
| Format | None | “A table with 3 columns.” |

With the vague request, the model must choose everything alone.

<!--
A team made 6 voice recordings, and wrote a note about the noise in each one. A noise is a signal that we do not want. The team must decide which noise to remove first. The columns: number, noise, frequency. With the vague request, the model chooses the length, the audience and the important points. The result can be correct, but useless for the meeting.
-->

---

## What a prompt cannot change

- It does not add a **capability** to the model.
- It does not give **missing facts**: we must provide them.
- It does not **guarantee** the answer.

<!--
If a model cannot do a task, we need another model or a tool. The model does not know our files. It can ignore an instruction, and two identical requests can give two different answers. Many websites sell "secret" prompts: these recipes become old quickly, because the models change.
-->

---

<!-- _class: section -->

# How do you write a clear request?

Give the model what a new colleague would need.

---

<!-- _class: diagram-slide -->

## The four parts of a request

![Four pale blue boxes enter the model. Context: for the recording team. Task: summarize the 6 recordings. Constraints: only facts from the file. Format: a table with 3 columns. The model produces a usable result](../../../docs/images/03-prompt-engineering/request-parts.svg)

1. **Context**: for whom, and why.
2. **Task**: one precise action.
3. **Constraints**: the limits to respect.
4. **Format**: the form of the result.

<!--
The model cannot guess what we do not write. A short question does not need the four parts. They become useful when the task is long, or when a mistake has a cost.
-->

---

<!-- _class: picture down -->

## Precise instructions

- **Say what to do**, rather than what not to do.
- **Give the reason** behind an instruction.
- **Allow** the answer “unknown”.

<!--
"Write in full paragraphs" is clearer than "Do not use lists". "A machine will read this text aloud, so never use abbreviations" also tells the model to avoid symbols. An LLM tends to answer even when the information is missing: lesson 2 explains why. The permission reduces the risk, but does not remove it. Sources: guides of Anthropic and OpenAI.
-->

---

## Instructions and documents

Show where each part begins and ends, with titles or tags.

```text
<document>
1. Monday, room A. We hear a hum at 50 Hz under the voice.
...
</document>

Make a table of the noises of the document.
```

With a long document, put the **question at the end**.

<!--
The model reads everything as one text. In the tests of Anthropic, the order document then question improved the answers by up to 30%. Other models may react differently. Tags do not protect us: a document can contain dangerous instructions. The lesson on recommendations explains this attack.
-->

---

<!-- _class: section -->

# When do you add examples?

When the format or the style is difficult to describe.

---

<!-- _class: diagram-slide -->

## A request without an example: the notes to classify

![The frequencies, from low to high. A rumble at 30 Hz and a hum at 50 Hz are below the voice. The voice goes from 100 Hz to 8 kHz. A hiss at 12 kHz and a whistle at 15 kHz are above it](../../../docs/images/03-prompt-engineering/noise-and-voice.svg)

The team wants a label for each noise: its **type**, and its position compared with the **voice**.

<!--
The frequency is the number of vibrations per second, in hertz (Hz). This position is useful, because a simple filter can remove what is below or above the voice.
-->

---

<!-- _class: split -->

## A request without an example

![A real session of OpenCode. We ask the model to classify a note about a voice recording. It writes a long text: a classification, noise floor or interference, then its reasoning and some advice](../../../docs/images/03-prompt-engineering/opencode-no-example.png)

- This is **zero-shot**: the request has no example.
- The model invents its own categories.
- The answer is long, and a program cannot use it.

<!--
The note to classify: "A hiss at 12 kHz covers the voice." The answer is reasonable, but a program cannot use it. The categories can change with the next note.
-->

---

<!-- _class: diagram-slide -->

## The same request with examples

![The same model receives four notes with their answer, such as hum, low frequency. For the last note, it answers: hiss, high frequency](../../../docs/images/03-prompt-engineering/opencode-examples.png)

This is **few-shot**: the model continues the pattern of the examples.

<!--
We never explained the list of categories or the format. We sent this request 8 times, and the model gave the same right answer 8 times. This note looks like the examples. With a note that is more different, the same prompt fails more often: we see it in the last part.
-->

---

<!-- _class: picture side -->

## Choosing the examples

- **Relevant**: they look like the real cases.
- **Different** from each other, with difficult cases.
- **Balanced**: not always the same answer.

<!--
The model copies everything in the examples, including what we did not want to show. Anthropic advises 3 to 5 examples. Even the order counts: in 2021, researchers changed only the order of four examples, and the accuracy of a small GPT-3 went from 54.3% to 93.4% (Zhao et al.). This model is old, but we still test the examples.
-->

---

<!-- _class: section -->

# What is a system prompt?

The rules that are true for the whole conversation.

---

<!-- _class: diagram-slide -->

## System prompt and user prompt

![The system prompt, with rules for every message, and the user prompt, one message, both enter the model. The model reads both, and its answer follows the rules](../../../docs/images/03-prompt-engineering/system-prompt.svg)

1. **System prompt**: written by the developer.
2. **User prompt**: the current message.
3. **Model**: reads the two together.
4. **Answer**: respects the rules.

<!--
The user usually does not see the system prompt. If the two texts are in conflict, providers train their models to give priority to the system prompt (Wallace et al., 2024). OpenAI calls it the developer message in its recent documentation.
-->

---

<!-- _class: diagram-slide -->

## An example with an exercise

![A real session of OpenCode with the system prompt. The model gives the rule in two sentences, but it also gives the final value, 8 kHz](../../../docs/images/03-prompt-engineering/opencode-system-prompt.png)

The system prompt says “Never give the final value”. The model gives the rule, but **also the value**.

<!--
The student asks: "The highest frequency of my signal is 4 kHz. Which sampling frequency do I need?" The sampling frequency is the number of times per second that we measure the signal. It must be more than two times the highest frequency. The system prompt: "You help students with signal processing exercises. Write two short sentences. Give the rule to use. Never give the final value." We sent the question 8 times, and the value was in the 8 answers. An instruction guides the model, but it does not block an answer. If the value must stay hidden, the application must check the answer.
-->

---

## What to write in it

| Content | Where |
| :--- | :--- |
| Role | System prompt |
| Permanent rule | System prompt |
| Format of all the answers | System prompt |
| Current question | User prompt |
| Current document | User prompt |

<!--
We put in the system prompt what does not change from one message to the next. Examples: "You help students with signal processing exercises", "Give the rule before the calculation", "Write two short sentences". In the user prompt: "Which sampling frequency do I need?", and the text of this exercise.
-->

---

## The limits of a role

- “You are an expert” changes the **tone**, not the knowledge.
- A precise **rule** is more useful than a title.
- A system prompt is not a **secret** and not a protection.

<!--
Researchers tested expert roles with six models, on difficult questions with known answers. They found no regular improvement of the accuracy (Basil et al., 2025). A user can often make the model reveal its system prompt, so it must not contain a password (OWASP). For a rule that must never be broken, use a control outside the model.
-->

---

<!-- _class: section -->

# How do you divide a difficult task?

One request for each part, and a check between the two.

---

<!-- _class: diagram-slide -->

## One request for each step

![Four boxes in a line. The file with 6 recordings goes to request 1, which finds each noise. A person checks the noises. Request 2 then writes the report. The errors of the first step stop at the check](../../../docs/images/03-prompt-engineering/split-task.svg)

This is **prompt chaining**. We see an error before the report exists.

<!--
1. The notes about the 6 recordings. 2. "For each recording, give its number, its noise and the frequency." 3. A person compares the noises with the file. 4. "Write the report from this list of noises." With one large request, an error in a frequency is hidden inside a well-written report.
-->

---

## When one request is enough

- Recent models divide many tasks **themselves**.
- We separate to **inspect** a result, or to **impose** an order.
- Start with one request. Divide it when a part **fails**.

<!--
This is the advice of Anthropic in December 2026. Each request also takes time and tokens.
-->

---

<!-- _class: definition -->

## Asking the model to reason

**Chain of thought**: the model writes its reasoning before its answer, for example after “Think step by step”.

Reasoning models already do this alone.

<!--
It helped the older models a lot, because the intermediate steps become text that the model can use. In a 2025 test, this sentence gave little or no gain to reasoning models, but the answer took 20% to 80% more time (Meincke et al.). With these models, describe the goal and the criteria of a good result.
-->

---

<!-- _class: section -->

# How do you test and improve a prompt?

Try it on several real cases. One good answer proves nothing.

---

<!-- _class: steps -->

## Improving a request step by step

1. **Name the problem**: “the frequencies are missing”
2. **Correct** the request, not only the answer
3. **Start again** in a new conversation if it is confused
4. **Save** what works, for example in a skill

<!--
"Do better" does not help the model. In a long conversation, the old mistakes stay in the context. Skills are the subject of lesson 5. This is enough for a request that we use once. A prompt that runs every day needs a real test.
-->

---

<!-- _class: diagram-slide -->

## Testing on real cases

![A loop. Version 1 of the prompt goes to the model with 20 real cases. The 20 answers are compared with the right answers. An arrow goes back to the prompt: change one thing, then test all the cases again](../../../docs/images/03-prompt-engineering/test-loop.svg)

1. **Prompt**: save each version.
2. **Model**: the same 20 cases.
3. **Answers**: keep them all.
4. **Compare**: count the correct ones.

<!--
The right answers were written by a person, before the test. Include some difficult cases. If we change two things together, we do not know which one helped. We test all the cases again, because a correction for one case can create an error in another one. Example with our prompt and the note "We hear only the speaker, without any problem": version 1 gave the right label 6 times out of 8. We added one line, "If the voice has no problem, answer: no noise", and version 2 gave it 8 times out of 8.
-->

---

<!-- _class: picture up -->

## A prompt depends on its model

- A prompt can give a **weaker** result with another model.
- Even the **format** of the prompt can count.
- Test again when the **model changes**.

<!--
On 53 tasks, researchers changed only the format, such as the spaces and the separators. For Llama 2 13B, the accuracy changed by up to 76 points (Sclar et al., 2024). Recent models can react too strongly to old prompts: replace "CRITICAL: You MUST use this tool" with a normal sentence. Sometimes the words are correct, but the model lacks information: this is the subject of the lesson on context engineering.
-->

---

<!-- _class: recap -->

## Key points

- We write a prompt, test it, and improve it.
- A clear request: context, task, constraints, format.
- Examples show a format. A system prompt gives the rules.
- If a task fails, we divide it and check each step.
- We test on real cases, and change one thing at a time.

<!--
Next lesson: what is an agent? It explains how a model uses tools to reach a goal.
-->
