---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: How do you characterize an LLM?
author: Pierre Chabriel
---

<!-- _class: title long -->

# How do you characterize an LLM?

Which characteristics help us to understand and compare LLMs?

Pierre Chabriel

<!--
Two LLMs can work in the same way, but give very different results on the same task. The session presents the characteristics that explain these differences: the context window, the tendency to hallucinate, the modalities and the cognitive capabilities.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Explain what a context window is
2. Describe how the context changes when an agent works
3. Explain why an LLM can hallucinate, and reduce the risk
4. Explain how a model reads an image
5. Compare the capabilities of LLMs

---

<!-- _class: section -->

# What is a context window?

The text that the model can read at one time. Its size is limited.

---

<!-- _class: diagram-slide -->

## What the context window contains

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../../docs/images/02-characteristics-of-an-llm/context-window.svg)

**Figure.** What the context window contains. The model reads the four parts together.

<!--
Instructions: the system prompt. Earlier messages: sent again. Documents: files or tool results. Question: the last message. Model: reads everything. The question of the user is only one part of what the model reads. The developers of the application write the system prompt, and the user usually does not see it. The model reads all of this text to compute each token of its answer. The earlier messages are sent again because the model keeps nothing between two requests: see lesson 1.
-->

---

## The size of the window

| Model | Context window | Maximum answer |
| :--- | :---: | :---: |
| GPT-6.2 Sol | 1.05 million tokens | 128,000 tokens |
| Claude Opus 5.6 | 1 million tokens | 128,000 tokens |
| Gemini 4 Neon | 1 million tokens | 65,536 by default |
| Mistral Large 4 | 1 million tokens | Not given |

A full window has a cost: the answer is **slower and more expensive**.

<!--
December 2026. One million tokens are about 750,000 English words. The models are close on this point, so the size rarely decides between them. For example, when a request to GPT-6.2 Sol contains more than 272,000 tokens, the price of its input tokens doubles. A model that we run on our own computer often has a much smaller window, because the context also takes memory: see the lab of lesson 1.1. Sources: documentation of OpenAI, Anthropic, Google and Mistral AI.
-->

---

<!-- _class: section -->

# What happens in the context when you talk to an agent?

Each step is added to the context, even when the user writes nothing.

---

<!-- _class: diagram-slide -->

## The context grows at each step

![Three requests of one agent. The first contains the instructions and the request of the user. The second also contains the action “Read the file” and the file. The third also contains the action “Run the tests” and the test results. The free space becomes smaller each time](../../../docs/images/02-characteristics-of-an-llm/context-growth.svg)

**Figure.** The context window of an agent during three requests. Each request contains all the text of the one before.

<!--
Request 1: instructions and request. Request 2: also the file. Request 3: also the test results. An agent is a model that uses tools, in several steps, to reach a goal: this is the subject of lesson 4. Our request: "Correct the unit error in the program that filters the signal". At each request, the model reads everything from the beginning. Pale blue comes from the developers and the user. Gray is produced during the work. In a typical session of Claude Code, the context contains 7,850 tokens before the user writes anything, and 22,225 at the end. The two requests of the user are only 85 of them. These values are an illustration from its documentation.
-->

---

<!-- _class: diagram-slide -->

## When the context window is full

![Before: the window contains the instructions, the old messages and tool results, and the latest messages, and it is almost full. After: it contains the instructions and a short summary, and most of the window is free](../../../docs/images/02-characteristics-of-an-llm/compaction.svg)

**Figure.** The context window before and after compaction. A short summary takes the place of a long conversation.

<!--
Compaction replaces the conversation with a summary. The agent can continue, but details are lost. A model cannot read more than its window. Three common solutions: stop, and start a new conversation; forget the oldest messages; or summarize, which is compaction. Many agents do it automatically. In the session of Claude Code, about 14,000 tokens become a summary of 1,725 tokens. If an exact value or a rule is only in the conversation, it can disappear. We can keep an important rule in the instructions of the project: see the lesson on the harness.
-->

---

<!-- _class: section -->

# Why can an LLM hallucinate?

It is trained to produce likely text. Nothing guarantees that this text is true.

---

<!-- _class: definition -->

## Hallucination

A **hallucination** is a false statement presented as a fact, such as a reference that does not exist.

It is difficult to notice, because the text is as fluent as a correct answer.

<!--
For example, we ask for three articles about a precise subject. The model gives three titles, with authors and dates. Two articles exist. The third one has a likely title and a known author, but nobody wrote it.
-->

---

<!-- _class: diagram-slide -->

## Hallucination: an example

![An example of a session in OpenCode. We ask in which journal, volume and pages Shannon published Communication in the Presence of Noise. The model answers: Bell System Technical Journal, volume 27, pages 379 to 403, in 1948](../../../docs/images/02-characteristics-of-an-llm/opencode-hallucination.png "0 628")

**Example of a session.** The answer is precise, and **false**: this article is in the *Proceedings of the IRE*, volume 37, 1949.

<!--
An example of a session in OpenCode, with Qwen3.5 2B. The right reference is Proceedings of the IRE, volume 37, pages 10 to 21, 1949. The model gave the journal, the volume and the year of another article of Shannon, A Mathematical Theory of Communication. Nothing in the answer shows the error.
-->

---

<!-- _class: diagram-slide -->

## Where the facts come from

![Three cases enter the model. A fact in the context, such as a value in the datasheet, gives a usually correct answer. A fact that is frequent in training, such as the unit of frequency, also does. A rare or missing fact, such as the birthday of a colleague, brings a risk of hallucination](../../../docs/images/02-characteristics-of-an-llm/fact-sources.svg)

**Figure.** Three places where a fact can be, and the risk for the answer. Each line is one case.

<!--
In the context: the most reliable. Frequent: a strong pattern. Rare or missing: no pattern to learn. A model has no separate list of facts. 1. The exact text is available, but the model can still misread it, or miss it in a long text. 2. The model saw the fact many times. 3. There is no pattern between a person and a birthday. The model can still produce a date, because a date is the likely type of text here. Post-training teaches the model to answer "I don't know", but this does not always work. Anthropic observed a mechanism that refuses by default, and that is turned off when the model recognizes a name (2025).
-->

---

<!-- _class: diagram-slide -->

## Knowledge cutoff

![A timeline. The training data stops at the knowledge cutoff. Recent facts come after it, and the model does not know them. The question comes today. A source, such as a document or the web, gives the recent facts with the question](../../../docs/images/02-characteristics-of-an-llm/knowledge-cutoff.svg)

**Figure.** The knowledge cutoff on a time line. The model knows only what is on the left of the dashed line.

<!--
Training data: learned. Knowledge cutoff: its end. Recent facts: never read. Question: asked today. Source: it adds the facts. Dates given by the providers: March 2026 for Gemini 4 Neon, June 2026 for GPT-6.2 Sol, October 2026 for Claude Opus 5.6. Without a source, the model can give an old answer as if it were still true. A document or a web search brings the recent facts.
-->

---

<!-- _class: definition -->

## Sycophancy

**Sycophancy** is the tendency to agree with the user.

“What are the risks of this contract?” is better than “This contract is safe, isn’t it?”.

<!--
People often prefer an answer that confirms their opinion, so training on human feedback can reinforce this tendency. OpenAI withdrew a version of GPT-4o in April 2025 for this reason. A neutral question reduces the risk.
-->

---

<!-- _class: steps -->

## How to reduce the risk

1. **Provide the source** in the context
2. **Allow “I don’t know”** in the request
3. **Ask for quotes** that we can find
4. **Verify** the important facts

<!--
No method removes hallucinations completely. Verify the figures, the references, the legal points and the recent facts in an independent source. The lesson on recommendations presents the methods to check a result at work. Source: documentation of Anthropic.
-->

---

<!-- _class: section -->

# What is multimodality?

A multimodal model uses several types of data, such as text, images or sound.

---

## Input and output modalities

| Model | Input | Output |
| :--- | :--- | :--- |
| GPT-6.2 Sol | Text, image | Text |
| Claude Opus 5.6 | Text, image | Text |
| Mistral Large 4 | Text, image | Text |
| Gemini 4 Neon | Text, image, audio, video | Text |
| GPT-Image-2.6 Sunburst | Text, image | Image |

Many models can **read** images, but fewer can **create** them.

<!--
December 2026. A modality is a type of data. An application can hide these differences, because it can call several models: the model that writes the text can ask another model to draw an image. A PDF is not a modality. For example, the API of Anthropic converts each page into an image, and also extracts its text. Sources: documentation of the providers.
-->

---

<!-- _class: diagram-slide -->

## How an image becomes tokens

![The image of a measurement report is cut into patches, and each patch becomes a vector. The question becomes tokens, then vectors. All the vectors enter the same model](../../../docs/images/02-characteristics-of-an-llm/image-tokens.svg)

**Figure.** An image becomes patches, then vectors. The question, at the bottom, also becomes vectors, and the model reads them all together.

<!--
Image: a scan. Patches: small squares. Vectors: one per patch. Question: tokens, then vectors. Model: receives all the vectors. A neural network converts the patches into vectors, of the same size as the vectors of the text. The diagram is simplified, and its values are invented.
-->

---

<!-- _class: diagram-slide -->

## Example: a scanned report

![A scanned report contains a period of 20 ms, and a frequency of 50 Hz with a stain on the 5. The model extracts a frequency of 80 Hz. The check calculates 1 / 20 ms = 50 Hz, which is not equal to 80 Hz](../../../docs/images/02-characteristics-of-an-llm/report-check.svg)

**Figure.** A reading error, found by a check. The stain hides a digit, the model writes 80 Hz, and a calculation shows that it should be 50 Hz.

<!--
Scan: a stain covers one digit. Model: writes the most likely text. Fields: the frequency is wrong. Check: a program finds the error. Nothing in the answer shows the error. The frequency is 1 divided by the period, which is the duration of one repetition of the signal. The program calculates it again, the two values are different, and a person looks at the report. Three types of errors are frequent: a character is misread, a line is missing, or a value is invented when the field is empty. A 2026 study on 2,000 images of receipts observed invented values, such as an invoice number (ReceiptBench).
-->

---

<!-- _class: section -->

# What are the cognitive capabilities of an LLM?

The ability to succeed at tasks that ask a person to think, such as reasoning or planning.

---

<!-- _class: diagram-slide -->

## Reasoning models and effort

![With a low effort, the model writes one step, then the answer: fast, with fewer tokens. With a high effort, it writes five steps, then the answer: slower, with more tokens](../../../docs/images/02-characteristics-of-an-llm/reasoning-effort.svg)

**Figure.** Low and high reasoning effort. With a high effort, the model writes more steps before the answer.

<!--
Low effort: for a simple task, such as sorting an email. High effort: for a difficult task, such as finding an error in a program. A reasoning model writes intermediate steps before its answer: see lesson 1.1. The effort changes how many tokens it uses for these steps. They are paid as output tokens, they take time, and they use space in the context window. Start with a low or medium effort, and increase it if the results are not good enough. The steps do not always show the real reasons of the model: Claude 3.7 Sonnet mentioned a hint that it used in only 25% of cases, and DeepSeek R1 in 39% (Anthropic, 2025).
-->

---

## Benchmarks

A **benchmark** is a standard test: the same tasks and the same scoring for every model.

| Benchmark | What the model must do |
| :--- | :--- |
| SWE-bench Pro | Solve problems in the code of 41 software projects |
| ARC-AGI-3 | Discover the rules of a small game |
| IFScale | Respect up to 500 instructions |
| AA-Omniscience | Answer questions, or say “I don’t know” |

<!--
Each benchmark measures only a part of the capabilities. SWE-bench Pro: using tools and planning. ARC-AGI-3: reasoning and planning, without instructions. IFScale: following instructions. AA-Omniscience: knowledge and hallucination, with 6,000 questions, and a wrong answer loses points. Before we use a score, we ask two questions: what does the test measure, and is it close to our task?
-->

---

## How to choose a model for a task

| Characteristic | Question to ask |
| :--- | :--- |
| Context window | Do our longest documents fit? |
| Knowledge cutoff | Does the task need recent facts? |
| Modalities | Does the task use images, sound or video? |
| Capabilities | Does the model succeed on similar tasks? |
| Hallucination | Does the model say that it does not know? |
| Access and price | Can we send our data? What is our budget? |

Then, test two or three models on **our own examples**.

<!--
The first rows remove the models that cannot do the task. For example, take 30 real scanned reports, including some difficult ones, and write the correct frequencies by hand. Give the same request to each model, and count the errors. Choose the least expensive model that is good enough. Real documents can contain personal or confidential data: check that we have the right to send them to a provider. Access and price are in lesson 1.
-->

---

<!-- _class: recap -->

## Key points

- The context window is everything that the model can read for one request.
- Each step of an agent is added to the context.
- An LLM writes likely text, not verified text.
- A multimodal model can misread an image: check the important values.
- Choose a model with tests on our own examples.

<!--
Next lesson: what is prompt engineering? It explains how to write a request that gives a good result.
-->
