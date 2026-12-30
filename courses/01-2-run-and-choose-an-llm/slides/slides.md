---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: Run and choose an LLM
author: Pierre Chabriel
---

<!-- _class: title long -->

# Run and choose an LLM

What do you need to run an LLM, and how do you choose one?

Pierre Chabriel

<!--
The previous session explained how an LLM works. This session presents what we need to use one: an application, and a computer that is powerful enough. It then compares the levels of models and their cost, to choose one.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Separate the model from the application around it
2. Distinguish closed-weight and open-weight models
3. Explain why an LLM needs a GPU and a lot of memory
4. Estimate if a model can run on a PC
5. Choose a model by its access, its level and its cost

---

<!-- _class: section -->

# What is the difference between a model and an application?

A model only reads and writes tokens. An application calls it, and adds the rest.

---

<!-- _class: diagram-slide -->

## The role of each part

![The application surrounds the model and adds memory and tools](../../../docs/images/01-2-run-and-choose-an-llm/model-and-app.svg)

1. **User**: writes to the application.
2. **Model**: reads and writes tokens.
3. **Memory**: text saved for later.
4. **Tools**: functions, such as a web search.

<!--
The application adds the memory to the text sent to the model when it is useful. The model asks for a tool, the application runs it and adds the result to the text. The harness is the part of the application that connects the model to its memory and its tools. ChatGPT is not a model. It is an application that calls a model.
-->

---

<!-- _class: diagram-slide -->

## A model without memory

![Two requests of one conversation. In the first request, the model receives: main frequency: 25 Hz, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: what is the main frequency? It answers: 25 Hz](../../../docs/images/01-2-run-and-choose-an-llm/no-memory.svg)

The model is **stateless**: it keeps nothing between two requests. The application sends the old messages again.

<!--
The example is the vibration of a machine. The frequency is the number of vibrations per second, in hertz (Hz). 1. First request: the model receives the first message, and answers. 2. Between the requests: it keeps nothing, not even its own answer. 3. Second request: the application sends the old messages, with the new question at the end. Source: Claude documentation. An application can change its model without changing its interface, so the user does not always know which model answers.
-->

---

<!-- _class: diagram-slide -->

## A model without memory: the same conversation

![An example of a session in OpenCode. We write that the main frequency of our signal is 25 Hz, then we ask for it, and the model answers 25 Hz](../../../docs/images/01-2-run-and-choose-an-llm/opencode-memory.png "166 904")

In the **same conversation**, the first message is sent again with the question.

<!--
An example of a session in OpenCode, with Qwen3.5 2B. The model answers 25 Hz, because the application sends the first message again with the new question.
-->

---

<!-- _class: diagram-slide -->

## A model without memory: a new session

![An example of a session in OpenCode. In a new session, in a second tab, the model receives the question about the main frequency of our signal, and answers that it cannot determine it](../../../docs/images/01-2-run-and-choose-an-llm/opencode-no-memory.png "0 582")

In a **new session**, the old messages are not sent. The same model cannot answer.

<!--
An example of a session in OpenCode, with Qwen3.5 2B. In the first conversation, the model answered 25 Hz. In the new session, the question is the same, but the first message is not in the context.
-->

---

<!-- _class: section -->

# Where does a model run?

On the hardware of a provider, or on our own.

---

<!-- _class: compare -->

## Closed- and open-weight models

### Closed-weight models

- The parameters stay with the provider.
- We use the model through an application or an **API**.
- Examples: GPT, Claude

### Open-weight models

- We can download the parameters.
- We can run the model on our own hardware, and train it on our data (**fine-tuning**).
- Examples: DeepSeek, Qwen, Mistral

<!--
An API is a service that our programs can call. A closed-weight model runs on the hardware of the provider. For open-weight models, the original training data is not always provided. They are less well-known to the general public, but increasingly used in development and automation.
-->

---

<!-- _class: diagram-slide -->

## Examples of providers

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../../docs/images/01-2-run-and-choose-an-llm/open-and-closed.svg)

- Each open-weight model has its own **license**.
- Open-weight does not mean small.

<!--
Some licenses limit commercial use: read the license before you use a model in a company. Gemma 4 E2B can run on a laptop, but DeepSeek-V4-Pro has 1.6 trillion parameters and needs very expensive hardware. Examples of providers by their main language models, in December 2026. This classification can change with each new model. Models and processors are increasingly optimized, so running a model ourselves becomes easier.
-->

---

<!-- _class: section -->

# Why does an LLM need so much computing power?

It does billions of calculations for each token, with billions of parameters.

---

<!-- _class: diagram-slide -->

## CPU and GPU

![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../../docs/images/01-2-run-and-choose-an-llm/cpu-and-gpu.svg)

The **CPU** runs the system and the applications. The **GPU** was first made to draw images.

<!--
CPU: central processing unit. GPU: graphics processing unit. A core is a unit that calculates at the same time as the others. The color of each pixel is a small calculation, and the GPU does a very large number of them at the same time. For example, the Intel Core Ultra 7 270K Plus has 24 cores, and the GeForce RTX 5090 has 21,760. We cannot compare these numbers directly, because a core of a GPU is much simpler. A GPU does not replace the CPU: the CPU runs the program, and gives the large calculations to the GPU.
-->

---

## Why LLMs use GPUs

A neural network repeats the same calculation: **multiply** by a weight, then **add**.

- A GPU does thousands of these calculations at the same time.
- **For training**, one GPU is not enough: Llama 3 405B used up to 16,000.
- **For inference**, the model must answer many users quickly.

<!--
In one layer, most of these calculations do not depend on each other. This is why everyone talks about GPUs. GPUs are not the only solution: some companies design chips only for AI, such as the TPU of Google. The principle is the same. Source: Llama 3 paper.
-->

---

## The calculations behind one answer

For each new token, the model does about **two operations per parameter**.

- A model with 8 billion parameters: 16 billion operations for one token.
- An answer of 500 tokens: about 8,000 billion operations.

<!--
The two operations are one multiplication and one addition. The model must also read the question. Source: How to Scale Your Model.
-->

---

<!-- _class: diagram-slide -->

## The memory that a model needs

![Memory for the parameters of four models, in 16 bits then in 4 bits, compared with a PC of 16 GB. Qwen2.5 1.5B: 3 GB and 1 GB. Llama 3.1 8B: 16 GB and 4 GB. Llama 3.1 70B: 140 GB and 35 GB. Llama 3.1 405B: 810 GB and 203 GB](../../../docs/images/01-2-run-and-choose-an-llm/model-memory.svg)

**Quantization** stores each parameter with fewer bits. The model is smaller, but it can lose some quality.

<!--
Before the first token, all the parameters must be loaded in memory. The word quantization also exists in signal processing: with 8 bits instead of 16 for each value of a sound, the file is two times smaller, but the sound contains more noise. Memory = number of parameters × size of one parameter. 16 bits are 2 bytes, and 4 bits are 0.5 byte. The real need is higher, because the model also stores calculations about the text of the conversation, and the system uses memory too. Sources: Hugging Face and Ollama.
-->

---

<!-- _class: diagram-slide -->

## Why it is difficult on a PC

![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../../docs/images/01-2-run-and-choose-an-llm/memory-speed.svg)

1. **Memory**: contains all the parameters.
2. **Transfer**: happens again for each token.
3. **Processor**: calculates the next token.

<!--
Two limits: the size of the memory, and its speed. On a PC, the processor often waits for the memory. The graphics card is the RTX 5090, with 32 GB of memory. Maximum speed = speed of the memory divided by the size of the model. Llama 3.1 8B in 4 bits takes 4 GB: at most 12 to 22 tokens per second on the PC, and 448 on the graphics card. These are calculated maximums, not measurements.
The largest models run on servers with several GPUs. The files of DeepSeek-V4-Pro take 865 GB. A DGX B300 server has 8 GPUs and 2,300 GB of GPU memory. Some models, called mixture of experts, use only a part of their parameters for each token, but all the parameters must be in memory.
In the lab, we run Qwen2.5 1.5B on a PC, without a graphics card.
-->

---

<!-- _class: section -->

# How do we choose a model?

We look at our data, our hardware and our task.

---

<!-- _class: diagram-slide -->

## Low-tier, mid-tier and frontier models

![Comparison of three tiers. Low-tier: explains a filter, in one step, with low computing power. Mid-tier: fixes a bug in a filter, in several steps, with medium computing power. Frontier: builds a whole analysis tool for signals, in many steps, with high computing power](../../../docs/images/01-2-run-and-choose-an-llm/model-tiers.svg)

**Autonomy** is the ability to complete a task in many steps without help.

<!--
Low-tier: fast, with little computing power, for simple tasks. Mid-tier: greater autonomy, for example for the daily tasks of a developer. Frontier: the most capable and the most autonomous models, which need the most computing power. The number of dots and the length of the bars are only an illustration. Mid-tier models are not always at the top of benchmarks, which are standard tests used to compare models. These tiers are not an official standard, and they depend on the point of view. A frontier model of today can be a mid-tier model next year.
-->

---

<!-- _class: compare -->

## How we pay for computing power

### Through an API

- We pay a **price per token**.
- The provider runs the model.

### On our own servers

- We pay for the **hardware**, the electricity and the people.
- We pay even when nobody uses the model.

<!--
Closed-weight models always run on the hardware of a provider. An open-weight model can also be used through an API. On our own servers, we run an open-weight model, so there is no price per token. Many low-tier models can run on small-scale hardware. Mid-tier ones need very expensive hardware.
-->

---

## Examples of prices through an API

| Tier | OpenAI | Input / output ($/Mtk) | Anthropic | Input / output ($/Mtk) |
| :--- | :--- | :---: | :--- | :---: |
| Low | GPT-6 Luna | 0.10$ / 0.50$ | Claude Haiku 5.5 | 0.10$ / 0.50$ |
| Mid | GPT-6.1 Terra | 1$ / 5$ | Claude Sonnet 5.6 | 2$ / 10$ |
| Frontier | GPT-6.2 Sol | 2$ / 10$ | Claude Opus 5.6 | 4$ / 20$ |
| Frontier+ | GPT-6.3 Astra | 8$ / 40$ | Claude Fable 5.2 | 8$ / 40$ |

$/Mtk: dollars per million tokens, in December 2026. These prices are **only an indication**, to give an idea of how much AI costs.

<!--
The tokens that the model writes (output) cost more than the tokens that it reads (input). Frontier+ models are made for the hardest and longest tasks. This classification depends on the point of view: Claude Opus and Claude Fable can also share one tier. In the same tier, prices can be different from one provider to another. The higher the tier, the higher the price, because the model needs more computing power. Some models cost more for very long requests.
Sources: price pages of OpenAI and Anthropic, checked on 2026-12-28.
-->

---

## Examples of prices through an API: open-weight models

| Tier | Open-weight model | Provider | Input ($/Mtk) | Output ($/Mtk) |
| :--- | :--- | :--- | :---: | :---: |
| Low | Mistral 5 Flash | Mistral AI (France) | 0.21$ | 0.60$ |
| Low | DeepSeek-V4.1-Flash | DeepSeek (China) | 0.30$ | 1.20$ |
| Low | GLM-5.4 | Z.ai (China) | 1.40$ | 4.40$ |
| Mid | Kimi K3.1 Pro | Moonshot AI (China) | 2$ | 10$ |
| Frontier | None in December 2026 | – | – | – |

The tier comes from an independent index of capability. No open-weight model reaches the **frontier** level.

<!--
Each price is for the API of the provider that created the model. Another company can run the same model at a different price. DeepSeek costs half as much outside peak hours. On our own servers, there is no price per token. The tier comes from the index of Artificial Analysis, in December 2026. Each model has the tier of the closed-weight model with the closest score. Mistral 5 Flash and GLM-5.4 score 37, and DeepSeek-V4.1-Flash 40: the closest is Claude Haiku 5.5, with 34. Kimi K3.1 Pro scores 43: the closest is GPT-6.1 Terra, with 47. The frontier models score from 54 to 65.
Sources: price pages of the four providers, checked on 2026-12-28.
-->

---

<!-- _class: steps -->

## Three questions before choosing

1. **Our data**: can we send it to a provider?
2. **Our hardware**: is it large and fast enough?
3. **Our task**: how many steps must the model complete alone?

<!--
If we cannot send the data, we need an open-weight model on our own hardware. The hardware then limits the size of the model. We start with the lowest tier that can do the task, because it costs less. Example: confidential measurement reports, on a PC with 16 GB of memory. The data must stay on the PC, so we choose an open-weight model. Llama 3.1 8B fits in 4 bits. A summary needs only one step, so we can start with a small model. The next lesson adds other criteria, and tests on our own examples.
-->

---

<!-- _class: recap -->

## Key points

- The harness adds memory and tools to the model.
- Open-weight models can run on our own hardware.
- A GPU does many calculations at the same time, with a fast memory.
- Parameters and their precision give the memory needed.
- A higher tier brings more autonomy, but needs more computing power.

<!--
The model keeps nothing between two requests. Closed-weight models stay with their provider. We start with the lowest tier that can do the task. In the lab, we run a small LLM on our own computer. Next lesson: how do you characterize an LLM? It explains the context window and the limits of LLMs.
-->
