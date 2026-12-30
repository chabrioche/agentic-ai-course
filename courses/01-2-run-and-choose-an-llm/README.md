<h1><img alt="Run and choose an LLM" src="../../docs/images/01-2-run-and-choose-an-llm/header.svg" width="100%"></h1>

**What do you need to run an LLM, and how do you choose one?**

To use an LLM, we need an `application` around it, and a computer that is powerful enough. This lesson presents these two 
needs, then compares the levels of models and their cost.

## What you will learn

1. Separate the model from the application around it
2. Distinguish closed-weight and open-weight models
3. Explain why an LLM needs a GPU and a lot of memory
4. Estimate if a model can run on a PC
5. Choose a model by its access, its level and its cost

## Before you start

This lesson uses the words `token`, `parameter`, `training` and `inference`, which are defined in the previous lesson:

- [What is an LLM?](../01-1-what-is-an-llm/README.md)

> [!WARNING]
> The names and the prices of the models are from December 2026, and they change often. The **principles** stay valid longer.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is the difference between a model and an application?

A model only reads and writes tokens. An application calls the model, and adds the functions that we use every day.

### The role of each part

For example, ChatGPT is not a model. It is an application that calls a model, and adds instructions, memory and tools.

<div align="center">

![The application surrounds the model and adds memory and tools](../../docs/images/01-2-run-and-choose-an-llm/model-and-app.svg#gh-light-mode-only)
![The application surrounds the model and adds memory and tools](../../docs/images/01-2-run-and-choose-an-llm/model-and-app-dark.svg#gh-dark-mode-only)

**Figure 1.** The application around the model. The double arrows show that text goes in both directions.

</div>

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens.
3. **Memory**: text saved by the application. The application adds it to the text sent to the model when it is useful.
4. **Tools**: functions run by the application, such as a web search. The model asks for a tool, the application runs
   it, and the result is added to the text that the model reads.

The part of the application that connects the model to its memory and its tools is the **harness**. Lesson 1.0 shows why it matters, and 
gives examples of applications (see [The harness and the clients](../01-0-what-is-ai/README.md#the-harness-and-the-clients)).

### A model without memory

The model is **stateless**: it keeps nothing between two requests. This is why the application usually sends the 
`whole conversation` again each time 
([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)). The diagram shows 
two requests of the same conversation, about the vibration of a machine. The **frequency** is the number of vibrations per 
second, in hertz (Hz).

<div align="center">

![Two requests of one conversation. In the first request, the model receives: main frequency: 25 Hz, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: what is the main frequency? It answers: 25 Hz](../../docs/images/01-2-run-and-choose-an-llm/no-memory.svg#gh-light-mode-only)
![Two requests of one conversation. In the first request, the model receives: main frequency: 25 Hz, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: what is the main frequency? It answers: 25 Hz](../../docs/images/01-2-run-and-choose-an-llm/no-memory-dark.svg#gh-dark-mode-only)

**Figure 2.** Two requests, one after the other. Between them, the model keeps nothing, so the second request contains the first one.

</div>

1. **First request**: the model receives the first message, and answers.
2. **Between the requests**: the model keeps nothing.
3. **Second request**: the model finds the answer in the old messages, sent again with the new question.

Here is an example in OpenCode, an application for the terminal, with Qwen3.5 2B, a small model on our own computer. We ask the question twice: first in the same
conversation, then in a new session.

<div align="center">

<img alt="An example of a session in OpenCode. We write that the main frequency of our signal is 25 Hz, then we ask for it, and the model answers 25 Hz" src="../../docs/images/01-2-run-and-choose-an-llm/opencode-memory.png" width="720">

</div>

<div align="center">

<img alt="A new session, in a second tab. The same model receives the same question, and answers that it cannot determine the frequency" src="../../docs/images/01-2-run-and-choose-an-llm/opencode-no-memory.png" width="720">

</div>

In the first conversation, the model answers `25 Hz`. In the new session, in the second picture, OpenCode does not send the old messages. The same model then answers that it
"cannot determine" the frequency.

> [!NOTE]
> An application can change its model without changing its interface. The user does not always know which model answers.

> [!TIP]
> **Go further**
>
> - [Building A Generative AI Platform, by Chip Huyen](https://huyenchip.com/2024/07/25/genai-platform.html): the parts that a company adds around
>   a model, one after another: data, security, choice of the model, and actions.
> - [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents): how to give tools and memory to a model.
>   This article prepares the lesson on agents.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## Where does a model run?

A model runs on the hardware of a provider, or on our own. This depends on the access to its parameters.

### Closed- and open-weight models

The parameters of a model are stored in files. There are roughly `two categories` of models:

- `Closed-weight` models: the parameters stay with the provider. We can only use the model through an application or an 
  API (a service that our programs can call), on the provider's hardware.
- `Open-weight` models: we can download the parameters, and run the model on our own hardware. We can also continue the 
  training on our own data, which is called **fine-tuning**. The original training data is not always provided.

### Examples of providers

The best-known models are closed-weight, such as GPT from `OpenAI` and Claude from `Anthropic`. Other models are less 
well-known to the general public, but increasingly used in development and automation. Examples include DeepSeek and Qwen 
(China), and Mistral (Europe).

The diagram classifies examples of providers by their main language models, in December 2026. One provider can offer both 
categories: OpenAI, for example, published the open-weight model gpt-oss 
([OpenAI, 2025](https://openai.com/index/introducing-gpt-oss/)).

<div align="center">

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../docs/images/01-2-run-and-choose-an-llm/open-and-closed.svg#gh-light-mode-only)
![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../docs/images/01-2-run-and-choose-an-llm/open-and-closed-dark.svg#gh-dark-mode-only)

**Figure 3.** Providers of closed-weight and open-weight models. In the middle column, each provider has the two types.

</div>

> [!NOTE]
> This classification can change with each new model. Each open-weight model also has its own `license`, and some licenses
> limit commercial use. We must read the license before we use a model in a company.

> [!IMPORTANT]
> Open-weight does not mean small. Gemma 4 E2B can run on a laptop
> ([Google](https://developers.google.com/edge/litert-lm/models/gemma-4)). DeepSeek-V4-Pro has 1.6 trillion parameters
> ([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)), and needs very expensive hardware. However, models and
> processors are `increasingly optimized`, so running a model ourselves becomes easier.

> [!TIP]
> **Go further**
>
> - [Open-weight models are not enough, by Stanford HAI](https://hai.stanford.edu/news/open-weight-models-arent-enough-we-need-truly-open-source-ai-models-for-science-and-society): the difference between
>   a model that we can download and a model that is really open source. It defends one point of view.
> - [The Open Source AI Definition, by the Open Source Initiative](https://opensource.org/ai): the four freedoms that an open source AI
>   system must give.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Why does an LLM need so much computing power?

An LLM does billions of calculations for each token, with billions of parameters. It therefore needs a processor that does many
calculations at the same time, and a memory that is large and fast. This is why everyone talks about GPUs.

### CPU and GPU

A computer calculates with processors. A processor contains **cores**, which are units that calculate at the same time. There
are two main types of processors:

- The **CPU** (central processing unit) is the main processor of every computer. It runs the system and the applications, so
  it must do many `different tasks`, one after another, very fast.
- The **GPU** (graphics processing unit) was first made to draw images. The color of each pixel is a small calculation, and
  the GPU does a very large number of them `at the same time`. It is often on a separate **graphics card**.

<div align="center">

![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../docs/images/01-2-run-and-choose-an-llm/cpu-and-gpu.svg#gh-light-mode-only)
![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../docs/images/01-2-run-and-choose-an-llm/cpu-and-gpu-dark.svg#gh-dark-mode-only)

**Figure 4.** The cores of a CPU and of a GPU. A CPU has a few large cores, and a GPU has thousands of small ones. The number of squares is only an illustration.

</div>

> For example, the Intel Core Ultra 7 270K Plus, a CPU for desktop computers, has 24 cores
> ([Intel](https://newsroom.intel.com/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors)).
> The GeForce RTX 5090, a graphics card for the general public, has 21,760
> ([NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/)).

However, we cannot compare these two numbers directly, because a core of a GPU is much simpler than a core of a CPU. A GPU
also does not replace the CPU: the CPU runs the program, and gives the large calculations to the GPU.

### Why LLMs use GPUs

A neural network repeats the same small calculation: `multiply` a number by a weight, then `add` the results. In one layer,
most of these calculations do not depend on each other, so a GPU can do thousands of them at the same time.

This is useful twice:

- **For training**, the model reads trillions of tokens, and adjusts its parameters many times. One GPU is not enough.
- **For inference**, the model must answer quickly, and a provider answers many users at the same time.

> For example, Meta trained Llama 3 405B with up to 16,000 GPUs
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

> [!NOTE]
> GPUs are not the only solution. Some companies design chips only for AI, such as the TPU (tensor processing unit) of
> Google. The principle is the same.

### The calculations behind one answer

For each new token, the model does about `two operations per parameter`: one multiplication and one addition
([How to Scale Your Model](https://jax-ml.github.io/scaling-book/inference)).

> For example, a model with 8 billion parameters needs about 16 billion operations for one token. An answer of 500 tokens
> needs about 8,000 billion operations, and the model must also read the question.

### The memory that a model needs

Before the first token, all the parameters must be loaded in memory. The size depends on the number of parameters, and on the
precision of each one:

```math
\text{memory} = \text{number of parameters} \times \text{size of one parameter}
```

A parameter often takes 16 bits, which is 2 bytes. We can also store it with fewer bits, for example 4 bits, or 0.5 byte. This
is called **quantization**. The model becomes `smaller and faster`, but it can lose some quality.

> For example, we can store each value of a sound with 8 bits instead of 16. The file is two times smaller, but the sound
> contains more noise. In signal processing, this is also called quantization.

The diagram gives the memory for the parameters of four models
([Hugging Face](https://huggingface.co/blog/llama31), [Ollama](https://ollama.com/library/qwen2.5/tags)). A gigabyte (GB) is
one billion bytes.

<div align="center">

![Memory for the parameters of four models, in 16 bits then in 4 bits, compared with a PC of 16 GB. Qwen2.5 1.5B: 3 GB and 1 GB. Llama 3.1 8B: 16 GB and 4 GB. Llama 3.1 70B: 140 GB and 35 GB. Llama 3.1 405B: 810 GB and 203 GB](../../docs/images/01-2-run-and-choose-an-llm/model-memory.svg#gh-light-mode-only)
![Memory for the parameters of four models, in 16 bits then in 4 bits, compared with a PC of 16 GB. Qwen2.5 1.5B: 3 GB and 1 GB. Llama 3.1 8B: 16 GB and 4 GB. Llama 3.1 70B: 140 GB and 35 GB. Llama 3.1 405B: 810 GB and 203 GB](../../docs/images/01-2-run-and-choose-an-llm/model-memory-dark.svg#gh-dark-mode-only)

**Figure 5.** Memory used by the parameters of four models. A bar that ends before the dashed line fits in the memory of the PC.

</div>

On a PC with 16 GB of memory, the first model runs in both formats, and the second one only in 4 bits. The two others are too
large. The bars with a cut are longer than the diagram can show.

The real need is higher, because the model also stores calculations about the text of the conversation. The system and the other
applications of the PC use memory too.

### Why it is difficult on a PC

The first limit is the `size` of the memory, as the diagram above shows. The second limit is its `speed`. For each token, the
processor must read the parameters from the memory. On a PC, it often waits for the memory. The diagram compares a PC
with the RTX 5090, which has its own memory of 32 GB.

<div align="center">

![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../docs/images/01-2-run-and-choose-an-llm/memory-speed.svg#gh-light-mode-only)
![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../docs/images/01-2-run-and-choose-an-llm/memory-speed-dark.svg#gh-dark-mode-only)

**Figure 6.** Speed of the memory on a PC and on a graphics card. The parameters go from the memory to the processor for each token.

</div>

1. **Memory**: it contains all the parameters of the model.
2. **Transfer**: the speed is in gigabytes per second (GB/s)
   ([Corsair](https://www.corsair.com/explorer/diy-builder/how-tos/cpu-vs-gpu-for-local-ai-what-actually-makes-it-faster/),
   [Vast.ai](https://vast.ai/article/nvidia-geforce-rtx-5090-specs-everything-you-need-to-know)).
3. **Processor**: it calculates the next token with these parameters.

The maximum speed of an answer is the speed of the memory, divided by the size of the model.

> For example, Llama 3.1 8B in 4 bits takes 4 GB. The PC writes at most 12 to 22 tokens per second, and the graphics card at
> most 448. The 70B version takes 35 GB, so it is too large for this graphics card. A PC with enough memory writes at most 1
> to 3 tokens per second.

The largest models therefore run on servers with several GPUs. For example, the files of DeepSeek-V4-Pro take 865 GB
([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)). One DGX B300 server from NVIDIA has 8 GPUs and 2,300 GB
of GPU memory ([NVIDIA](https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html)).

> [!NOTE]
> These calculations are simplified. Some models, called **mixture of experts**, use only a part of their parameters for each
> token. DeepSeek-V4-Pro uses 49 billion of its 1.6 trillion parameters. The model is then faster, but all the parameters must
> still be in memory.

A small model can run on a PC, without a graphics card. In the [lab](lab/README.md), we run two models of this size.
They are much less capable than the models of ChatGPT or Claude.

> [!TIP]
> **Go further**
>
> - [Parallelization, by John Hewitt, Columbia University](https://www.cs.columbia.edu/~johnhew/coms4705/lecs-html/lec_5_parallelization.html): lecture notes on
>   GPUs and neural networks, for students who know matrices.
> - [Mastering LLM Techniques: Inference Optimization, by NVIDIA](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization): why memory limits the
>   speed of an LLM. This article is technical.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How do we choose a model?

We look at our data, our hardware and our task. The models differ by their level of capability, and a higher level costs more.

### Low-tier, mid-tier and frontier models

We can classify models into three levels, called tiers. The main differences are the **autonomy**, which is 
the ability to complete a task in many steps without help, and the `computing power` that the model needs.

<div align="center">

![Comparison of three tiers. Low-tier: explains a filter, in one step, with low computing power. Mid-tier: fixes a bug in a filter, in several steps, with medium computing power. Frontier: builds a whole analysis tool for signals, in many steps, with high computing power](../../docs/images/01-2-run-and-choose-an-llm/model-tiers.svg#gh-light-mode-only)
![Comparison of three tiers. Low-tier: explains a filter, in one step, with low computing power. Mid-tier: fixes a bug in a filter, in several steps, with medium computing power. Frontier: builds a whole analysis tool for signals, in many steps, with high computing power](../../docs/images/01-2-run-and-choose-an-llm/model-tiers-dark.svg#gh-dark-mode-only)

**Figure 7.** The three tiers of models, one on each line. A higher tier does more steps alone, and needs more computing power.

</div>

Each dot is one step that the model completes without help. The numbers of dots and the bars are only an illustration.

- **Low-tier models** are `fast`, and need little computing power. They are effective for simple tasks that do not require much 
  autonomy.
- **Mid-tier models** offer `greater autonomy`, for example for the daily tasks of a developer. They are not always at the top of 
  benchmarks, which are standard tests used to compare models.
- **Frontier models** are the `flagship` models of the providers. They are the most capable and the most autonomous, and they need the 
  most computing power.

Some providers offer several frontier models. We can then call the most powerful ones `Frontier+`: they are made for the
hardest and longest tasks, and they cost more than the other frontier models.

> [!NOTE]
> These tiers are not an official standard, and they depend on the point of view. For example, we can also place Claude
> Opus and Claude Fable in the same tier. A frontier model of today can also be a mid-tier model next year.

### How we pay for computing power

The way we pay depends on where the model runs:

- **Through an API**: the provider runs the model, and we pay a `price per token`. This is the only way for
  closed-weight models.
- **On our own servers**: we run an open-weight model, so there is no price per token. We pay for the `hardware`, the
  electricity and the people who maintain it, even when nobody uses the model.

Many open-weight models are also available through the API of a provider.

In both cases, the cost increases with the tier. On our own servers, many low-tier models can run on small-scale hardware, but the 
mid-tier ones need very expensive hardware.

### Examples of prices through an API

The tokens that the model writes (output) cost more than the tokens that it reads (input). The table compares the 
closed-weight models of two providers in December 2026, in dollars per million tokens ($/Mtk) 
([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).

Some models also cost more for very long requests.

<table>
  <tr>
    <th align="left" width="120">Tier</th>
    <th align="left" width="180">OpenAI</th>
    <th align="center" width="240">Input / output ($/Mtk)</th>
    <th align="left" width="220">Anthropic</th>
    <th align="center" width="240">Input / output ($/Mtk)</th>
  </tr>
  <tr>
    <td>Low</td>
    <td>GPT-6 Luna</td>
    <td align="center">0.10$ / 0.50$</td>
    <td>Claude Haiku 5.5</td>
    <td align="center">0.10$ / 0.50$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>GPT-6.1 Terra</td>
    <td align="center">1$ / 5$</td>
    <td>Claude Sonnet 5.6</td>
    <td align="center">2$ / 10$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>GPT-6.2 Sol</td>
    <td align="center">2$ / 10$</td>
    <td>Claude Opus 5.6</td>
    <td align="center">4$ / 20$</td>
  </tr>
  <tr>
    <td>Frontier+</td>
    <td>GPT-6.3 Astra</td>
    <td align="center">8$ / 40$</td>
    <td>Claude Fable 5.2</td>
    <td align="center">8$ / 40$</td>
  </tr>
</table>

This table gives the tier of four open-weight models, and their price on the API of the provider that created each one
([Mistral AI](https://docs.mistral.ai/inference/pricing), [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing),
[Z.ai](https://docs.z.ai/guides/overview/pricing), [Moonshot AI](https://platform.kimi.ai/)).

<table>
  <tr>
    <th align="left" width="140">Tier</th>
    <th align="left" width="260">Open-weight model</th>
    <th align="left" width="240">Provider</th>
    <th align="center" width="180">Input ($/Mtk)</th>
    <th align="center" width="180">Output ($/Mtk)</th>
  </tr>
  <tr>
    <td>Low</td>
    <td>Mistral 5 Flash</td>
    <td>Mistral AI (France)</td>
    <td align="center">0.21$</td>
    <td align="center">0.60$</td>
  </tr>
  <tr>
    <td>Low</td>
    <td>DeepSeek-V4.1-Flash</td>
    <td>DeepSeek (China)</td>
    <td align="center">0.30$</td>
    <td align="center">1.20$</td>
  </tr>
  <tr>
    <td>Low</td>
    <td>GLM-5.4</td>
    <td>Z.ai (China)</td>
    <td align="center">1.40$</td>
    <td align="center">4.40$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>Kimi K3.1 Pro</td>
    <td>Moonshot AI (China)</td>
    <td align="center">2$</td>
    <td align="center">10$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>None in December 2026</td>
    <td>–</td>
    <td align="center">–</td>
    <td align="center">–</td>
  </tr>
</table>

Another company can also run these models, at a different price. DeepSeek costs half as much outside peak hours.

To choose the tier, we used an independent index of capability, in December 2026 
([Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)). Each open-weight model has the tier of the 
closed-weight model with the `closest score`:

- **Low**: Mistral 5 Flash and GLM-5.4 score 37, and DeepSeek-V4.1-Flash 40. The closest model is Claude Haiku 5.5, with 34.
- **Mid**: Kimi K3.1 Pro scores 43. The closest model is GPT-6.1 Terra, with 47.
- **Frontier**: the closed-weight models score from 54 to 65. No open-weight model reaches this level.

### Three questions before choosing

The ideas of this lesson give three questions to ask, in this order:

1. **Our data**: can we send it to a provider? If not, we need an open-weight model on our own hardware.
2. **Our hardware**: if we run the model ourselves, does it fit in memory, and is it fast enough? This limits the size of the model.
3. **Our task**: how many steps must the model complete alone? We start with the lowest tier that can do it, because it costs less.

> For example, we want to summarize confidential measurement reports on a PC with 16 GB of memory. The data must stay on the PC, so we
> choose an open-weight model. Llama 3.1 8B fits in 4 bits. A summary needs only one step, so we can start with a small model.

These questions reduce the list, but they do not prove that a model is good enough. The next lesson adds 
[other criteria](../02-characteristics-of-an-llm/README.md#how-to-choose-a-model-for-a-task), and tests on our own examples.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## Key points

- A model only reads and writes tokens. The harness of the application adds memory and tools.
- The model keeps nothing between two requests, so the application sends the whole conversation again.
- Open-weight models can be downloaded and run on our own hardware. Closed-weight models stay with their provider.
- An LLM repeats billions of simple calculations for each token. A GPU does many of them at the same time, and needs a large 
  and fast memory.
- The number of parameters and their precision give the memory that a model needs.
- A higher tier brings more autonomy, but needs more computing power. We start with the lowest tier that can do the task.

In the [lab](lab/README.md), we run a small LLM on our own computer. The next lesson, 
[How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md), explains the context window and the limits of LLMs.

## Sources

The links of the "Go further" notes were checked on 2026-12-28.

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [Gemma 4 on LiteRT-LM, by Google](https://developers.google.com/edge/litert-lm/models/gemma-4), checked on 2026-12-25
- [Introducing gpt-oss, by OpenAI](https://openai.com/index/introducing-gpt-oss/), checked on 2026-12-25
- [DeepSeek-V4-Pro model card and files](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), checked on 2026-12-28
- [Mistral Large 4 is now open weight, by Mistral AI](https://mistral.ai/news/mistral-large-4-oss/), checked on 2026-12-25
- [Kimi K3.1 Pro model card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), checked on 2026-12-25
- [GLM-5.3 model card](https://huggingface.co/zai-org/GLM-5.3), checked on 2026-12-25
- [Gemma models overview, by Google](https://ai.google.dev/gemma/docs/core), checked on 2026-12-25
- [Qwen models and their licenses, by innFactory](https://innfactory.ai/en/ai-models/qwen/), checked on 2026-12-25
- [Amazon Nova model guide, by Beam](https://beam.ai/llm/amazon-nova/), checked on 2026-12-25
- [What Anthropic publishes and what it holds back, by Sulat](https://news.sulat.com/2026/12/25/anthropic-open-research/), checked on 2026-12-25
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-28
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-28
- [Pricing, by Mistral AI](https://docs.mistral.ai/inference/pricing), checked on 2026-12-28
- [Models and pricing, by DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), checked on 2026-12-28
- [Pricing, by Z.ai](https://docs.z.ai/guides/overview/pricing), checked on 2026-12-28
- [Kimi API platform, by Moonshot AI](https://platform.kimi.ai/), checked on 2026-12-28
- [Model leaderboard, by Artificial Analysis](https://artificialanalysis.ai/leaderboards/models), checked on 2026-12-28
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Intel Core Ultra 200S Plus processors, by Intel](https://newsroom.intel.com/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors), checked on 2026-12-28
- [GeForce RTX 5090, by NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/), checked on 2026-12-28
- [Memory speed of the RTX 5090, by Vast.ai](https://vast.ai/article/nvidia-geforce-rtx-5090-specs-everything-you-need-to-know), checked on 2026-12-28
- [The difference between a CPU and a GPU, by NVIDIA](https://blogs.nvidia.com/blog/2009/12/16/whats-the-difference-between-a-cpu-and-a-gpu), checked on 2026-12-28
- [The difference between GPUs and CPUs, by AWS](https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/), checked on 2026-12-28
- [CPU and GPU for local AI, by Corsair](https://www.corsair.com/explorer/diy-builder/how-tos/cpu-vs-gpu-for-local-ai-what-actually-makes-it-faster/), checked on 2026-12-28
- [How to Scale Your Model, chapter on inference](https://jax-ml.github.io/scaling-book/inference), checked on 2026-12-28
- [Memory for Llama 3.1, by Hugging Face](https://huggingface.co/blog/llama31), checked on 2026-12-28
- [Sizes of Qwen2.5, by Ollama](https://ollama.com/library/qwen2.5/tags), checked on 2026-12-28
- [DGX B300 user guide, by NVIDIA](https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html), checked on 2026-12-28
