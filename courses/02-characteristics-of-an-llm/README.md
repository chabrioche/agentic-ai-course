<h1><img alt="How do you characterize an LLM?" src="../../docs/images/02-characteristics-of-an-llm/header.svg" width="100%"></h1>

**Which characteristics help us to understand and compare LLMs?**

Two LLMs can work in the same way, but give very different results on the same task. 
This lesson presents the characteristics that explain these differences: the `context window`, the tendency to 
`hallucinate`, the `modalities` and the `cognitive capabilities`.

## What you will learn

1. Explain what a context window is, and what its size changes
2. Describe how the context changes when an agent works
3. Explain why an LLM can hallucinate, and reduce the risk
4. Explain how a model reads an image, and check the result
5. Compare the capabilities of LLMs, and know the limits of benchmarks

## Before you start

Read these lessons first:

- [What is an LLM?](../01-1-what-is-an-llm/README.md)
- [Run and choose an LLM](../01-2-run-and-choose-an-llm/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is a context window?

The context window is the text that the model can read at one time. Its size is limited, and a model does not use all the 
parts of a long text equally well.

### Parameters and context window

The model uses two sources of information: its `parameters`, and the text that it receives with the request.

The **context window** is the maximum size of this text. It is counted in tokens, and the answer of the model also takes
space in it. The text inside the window is called the **context**.

<table>
  <tr>
    <th align="left" width="160"></th>
    <th align="left" width="420">Parameters</th>
    <th align="left" width="420">Context window</th>
  </tr>
  <tr>
    <td>Content</td>
    <td>Patterns learned in training</td>
    <td>Text of the current request</td>
  </tr>
  <tr>
    <td>Updated</td>
    <td>Only by new training</td>
    <td>At each request</td>
  </tr>
  <tr>
    <td>Precision</td>
    <td>Approximate, without a source</td>
    <td>The exact text is available</td>
  </tr>
</table>

> For example, a model can explain from its parameters what a sampling rate is: the number of measurements of a signal per second. However,
> it can only give the sampling rate of our recording if this value is in the context window.

### What the context window contains

The question of the user is only one part of what the model reads.

<div align="center">

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/02-characteristics-of-an-llm/context-window.svg#gh-light-mode-only)
![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/02-characteristics-of-an-llm/context-window-dark.svg#gh-dark-mode-only)

**Figure 1.** What the context window contains. The model reads the four parts together.

</div>

1. **Instructions**: text written by the developers of the application, often called the **system prompt**. The user 
   usually does not see it.
2. **Earlier messages**: the conversation so far, `sent again` with each request 
   (see [A model without memory](../01-2-run-and-choose-an-llm/README.md#a-model-without-memory)).
3. **Documents**: files added by the user, or results found by a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this text to compute each token of its answer.

### The size of the window

In December 2026, the main models accept about `1 million tokens`, or about 750,000 English words. The table gives four 
examples ([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), 
[Google](https://aistudio.google.com/docs/models/gemini-4-neon), 
[Mistral AI](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/f12dabdc0c1e99e7f7924461a6f308859b05af4d/README.md)).

<table>
  <tr>
    <th align="left" width="340">Model</th>
    <th align="center" width="330">Context window</th>
    <th align="center" width="330">Maximum answer</th>
  </tr>
  <tr>
    <td>GPT-6.2 Sol (OpenAI)</td>
    <td align="center">1.05 million tokens</td>
    <td align="center">128,000 tokens</td>
  </tr>
  <tr>
    <td>Claude Opus 5.6 (Anthropic)</td>
    <td align="center">1 million tokens</td>
    <td align="center">128,000 tokens</td>
  </tr>
  <tr>
    <td>Gemini 4 Neon (Google)</td>
    <td align="center">1 million tokens</td>
    <td align="center">65,536 tokens by default</td>
  </tr>
  <tr>
    <td>Mistral Large 4 (Mistral AI)</td>
    <td align="center">1 million tokens</td>
    <td align="center">Not given</td>
  </tr>
</table>

The models are close on this point, so the size of the window rarely decides between them. However, a full window has a cost: 
the model must read `more tokens`, so the answer is slower and more expensive.

> For example, when a request to GPT-6.2 Sol contains more than 272,000 tokens, the price of its input tokens doubles
> ([OpenAI](https://developers.openai.com/api/docs/models/gpt-6.2-sol)).

> [!NOTE]
> A model that we run on our own computer often has a much smaller window, because the context also takes memory. We see
> the effect in the [lab](lab/README.md).

### Long contexts

A model can accept a long text without using all of it well. The loss of quality when the context becomes longer is 
often called **context rot**. Three studies show it:

- **The position matters.** In a 2023 test with 20 documents, one document contained the answer. When it came first, 
  GPT-3.5 was correct in 76% of cases. When it was in the middle, only in 54% ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)).
- **The length matters.** In 2025, researchers tested models with the useful part of a conversation, about 300 
  tokens, then with the whole conversation, about 113,000 tokens. All the models did better with the short text 
  ([Chroma, 2025](https://www.trychroma.com/research/context-rot)).
- **The task matters.** In a small 2026 test with 1 million tokens, three models out of five found one fact every time. 
  When they had to connect three facts, only one of the five models made no mistake 
  ([Chow, 2026](https://arxiv.org/html/2605.02173v1)).

Recent models are better at this than older ones. However, one principle remains useful: provide the `relevant text`, not 
all the available text.

> [!TIP]
> **Go further**
>
> - [Context Rot, by Chroma](https://www.trychroma.com/research/context-rot): the full study on 18 models, with a graph for each experiment.
> - [Context windows, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/context-windows): what counts in the window, and what
>   happens when a request is too long.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## What happens in the context when you talk to an agent?

An [**agent**](../04-what-is-an-agent/README.md) is a model that uses tools, in several steps, to reach a goal. The
application adds each step to the context, so the context grows even when the user writes nothing.

### The context grows at each step

We ask an agent: "Correct the unit error in the program that filters the signal". The agent reads a file, then runs the
tests. The model receives more text at each request.

<div align="center">

![Three requests of one agent. The first contains the instructions and the request of the user. The second also contains the action “Read the file” and the file. The third also contains the action “Run the tests” and the test results. The free space becomes smaller each time](../../docs/images/02-characteristics-of-an-llm/context-growth.svg#gh-light-mode-only)
![Three requests of one agent. The first contains the instructions and the request of the user. The second also contains the action “Read the file” and the file. The third also contains the action “Run the tests” and the test results. The free space becomes smaller each time](../../docs/images/02-characteristics-of-an-llm/context-growth-dark.svg#gh-dark-mode-only)

**Figure 2.** The context window of an agent during three requests. Each request contains all the text of the one before.

</div>

1. **Request 1**: the model receives the instructions and our request. It answers with an action: "Read the file".
2. **Request 2**: the application adds this action and the content of the file. The model asks for another action.
3. **Request 3**: the application adds the action and the results of the tests. The model now reads `everything` from the 
   beginning.

The white parts come from the developers and the user. The gray parts are produced during the work, and they quickly take most 
of the space.

> For example, the documentation of Claude Code, an agent for developers, describes a typical session. The context contains 7,850 
> tokens before the user writes anything. At the end, it contains 22,225 tokens, and the two requests of the user are only
> 85 of them ([Claude Code](https://code.claude.com/docs/en/context-window)). These values are an illustration.

### When the context window is full

A model cannot read more than its window. There are three common solutions:

- **Stop**: the request is refused, and the user starts a new conversation.
- **Forget**: the application removes the oldest messages.
- **Summarize**: the application asks a model to summarize the conversation, then continues with the summary. This is called 
  **compaction**, and many agents do it automatically.

<div align="center">

![Before: the window contains the instructions, the old messages and tool results, and the latest messages, and it is almost full. After: it contains the instructions and a short summary, and most of the window is free](../../docs/images/02-characteristics-of-an-llm/compaction.svg#gh-light-mode-only)
![Before: the window contains the instructions, the old messages and tool results, and the latest messages, and it is almost full. After: it contains the instructions and a short summary, and most of the window is free](../../docs/images/02-characteristics-of-an-llm/compaction-dark.svg#gh-dark-mode-only)

**Figure 3.** The context window before and after compaction. A short summary takes the place of a long conversation.

</div>

1. **Before**: the old messages and the results of the tools fill the window.
2. **After**: the instructions stay, and a `summary` replaces the conversation. The agent has space to continue.

> For example, in the session of Claude Code, compaction replaces a conversation of about 14,000 tokens with a summary of
> 1,725 tokens.

A summary `loses details`. If an exact value or a rule is only in the conversation, it can disappear.

> [!NOTE]
> We can keep an important rule in the instructions of the project, or in a file that the agent reads again. The lesson
> [What is a harness?](../07-what-is-a-harness/README.md) explains how.

### What can go wrong in the context

The model has no other view of the situation than its context. The table gives four frequent problems.

<table>
  <tr>
    <th align="left" width="180">Problem</th>
    <th align="left" width="400">Example</th>
    <th align="left" width="420">Possible result</th>
  </tr>
  <tr>
    <td><code>Missing</code></td>
    <td>The request does not give the unit of the frequency.</td>
    <td>The model chooses a unit, and does not always say so.</td>
  </tr>
  <tr>
    <td><code>Old</code></td>
    <td>The user changed the file after the agent read it.</td>
    <td>The agent works on the old version.</td>
  </tr>
  <tr>
    <td><code>Contradictory</code></td>
    <td>The instructions ask for English, and a document asks for French.</td>
    <td>The model follows one of them, and we do not know which one in advance.</td>
  </tr>
  <tr>
    <td><code>False</code></td>
    <td>An early answer of the model contains an error.</td>
    <td>The next steps read this error as a fact.</td>
  </tr>
</table>

The model rarely stops to ask. It usually `fills the gap` with a likely assumption, then builds the next steps on it.

> For example, researchers gave the same tasks to 15 models in two ways: in one complete message, or in several messages with
> one detail in each. With several messages, the performance was 39% lower on average
> ([Laban et al., 2025](https://arxiv.org/html/2505.06120v1)). The models assumed the missing details too early, and did not
> correct themselves afterward.

Two habits follow from this. First, give all the important details `at the beginning`. Then, if a conversation goes in a
wrong direction, `start a new one` with a complete request, instead of adding corrections. The lesson [What is context
engineering?](../06-context-engineering/README.md) gives a complete method.

> [!TIP]
> **Go further**
>
> - [Explore the context window, by Claude Code](https://code.claude.com/docs/en/context-window): an animation that fills the window step by step, during an
>   example session.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Why can an LLM hallucinate?

An LLM is trained to produce `likely text`. Nothing in this training guarantees that the text is true. When the model does not 
have a fact, it can still write a sentence that looks correct.

### Hallucination

A **hallucination** is a `false statement` presented as a fact, such as a reference that does not exist. It is difficult 
to notice, because the text is as fluent as a correct answer.

> For example, we ask for three articles about a precise subject. The model gives three titles, with authors and dates. Two 
> articles exist. The third one has a likely title and a known author, but nobody wrote it.

Here is an example in OpenCode, with Qwen3.5 2B, a small model on our own computer. We ask for the reference of a famous article on signals:

<div align="center">

<img alt="An example of a session in OpenCode. We ask in which journal, volume and pages Shannon published Communication in the Presence of Noise. The model answers: Bell System Technical Journal, volume 27, pages 379 to 403, in 1948" src="../../docs/images/02-characteristics-of-an-llm/opencode-hallucination.png" width="720">

</div>

The answer is precise, and it is `false`. This article is in the *Proceedings of the IRE*, volume 37, pages 10 to 21, in 1949
([IEEE](https://doi.org/10.1109/JRPROC.1949.232969)). The model gave the journal, the volume and the year of another article of Shannon,
"A Mathematical Theory of Communication" ([IEEE](https://ieeexplore.ieee.org/abstract/document/6773024)). Nothing in the answer shows the error.

### Where the facts come from

A model has no separate list of facts. It finds a fact in its context, or it rebuilds it from its parameters. There are
three cases.

<div align="center">

![Three cases enter the model. A fact in the context, such as a value in the datasheet, gives a usually correct answer. A fact that is frequent in training, such as the unit of frequency, also does. A rare or missing fact, such as the birthday of a colleague, brings a risk of hallucination](../../docs/images/02-characteristics-of-an-llm/fact-sources.svg#gh-light-mode-only)
![Three cases enter the model. A fact in the context, such as a value in the datasheet, gives a usually correct answer. A fact that is frequent in training, such as the unit of frequency, also does. A rare or missing fact, such as the birthday of a colleague, brings a risk of hallucination](../../docs/images/02-characteristics-of-an-llm/fact-sources-dark.svg#gh-dark-mode-only)

**Figure 4.** Three places where a fact can be, and the risk for the answer. Each line is one case.

</div>

1. **In the context**: the exact text is available. This is the most reliable case, but the model can still misread it, or 
   miss it in a long text.
2. **Frequent in training**: the model saw the fact many times, in many texts. It learned a strong pattern.
3. **Rare or missing**: the model saw the fact once, or never. There is no pattern to learn, for example between a person and 
   a birthday. The model can still produce a date, because `a date is the likely type of text` here.

Post-training teaches the model to answer "I don't know" in the third case, but this does not always work.

> For example, Anthropic studied this inside one of its models. By default, a mechanism makes the model refuse to answer. When the
> model recognizes a name, this mechanism is turned off. A hallucination can happen when the name is known, but the
> facts about it are not ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Why models guess

OpenAI argues that the usual tests make this problem worse. Most of them give no credit for "I don't know", so a model 
that guesses gets a better score. The table compares two of its models on difficult factual questions 
([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)).

<table>
  <tr>
    <th align="left" width="340">Model</th>
    <th align="center" width="220">No answer</th>
    <th align="center" width="220">Correct</th>
    <th align="center" width="220">Wrong</th>
  </tr>
  <tr>
    <td>gpt-5-thinking-mini</td>
    <td align="center">52%</td>
    <td align="center">22%</td>
    <td align="center">26%</td>
  </tr>
  <tr>
    <td>o4-mini</td>
    <td align="center">1%</td>
    <td align="center">24%</td>
    <td align="center">75%</td>
  </tr>
</table>

The two models give almost the same number of correct answers, but o4-mini is wrong almost `three times as often`.

> [!NOTE]
> These questions were chosen to be difficult, so these rates do not describe ordinary use. They show that two models with the 
> same knowledge can have a very different `tendency to guess`. This tendency is a characteristic of the model.

### Knowledge cutoff

The parameters contain nothing about events that happened after the end of the training data. This date is called the
**knowledge cutoff**. More recent information must come from a document or a web search.

<div align="center">

![A timeline. The training data stops at the knowledge cutoff. Recent facts come after it, and the model does not know them. The question comes today. A source, such as a document or the web, gives the recent facts with the question](../../docs/images/02-characteristics-of-an-llm/knowledge-cutoff.svg#gh-light-mode-only)
![A timeline. The training data stops at the knowledge cutoff. Recent facts come after it, and the model does not know them. The question comes today. A source, such as a document or the web, gives the recent facts with the question](../../docs/images/02-characteristics-of-an-llm/knowledge-cutoff-dark.svg#gh-dark-mode-only)

**Figure 5.** The knowledge cutoff on a time line. The model knows only what is on the left of the dashed line. A source adds the rest.

</div>

1. **Training data**: the texts that the model learned.
2. **Knowledge cutoff**: the end of these texts.
3. **Recent facts**: the model has never read them.
4. **Question**: we ask it today, often several months after the cutoff.
5. **Source**: it adds the recent facts to the context.

> For example, the cutoff that the provider gives is March 2026 for Gemini 4 Neon
> ([Google](https://deepmind.google/models/model-cards/gemini-4-neon/)), June 2026 for GPT-6.2 Sol
> ([OpenAI](https://developers.openai.com/api/docs/models)) and October 2026 for Claude Opus 5.6
> ([Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview)).

If we ask about a more recent event without a source, the model can give an `old answer` as if it were still true.

### Bias

A **bias** is a systematic difference in the way a model treats people or subjects. The model learns from texts written by people, so 
it also learns their `stereotypes`. A bias can also come from data that represents one group much more than another 
([IBM](https://www.ibm.com/fr-fr/think/topics/ai-bias)).

> For example, in 2024, researchers asked three LLMs to compare more than 550 real résumés with job offers. They changed 
> only the names. The models preferred the names associated with white people in 85% of the tests, and those associated with Black people 
> in 9% ([University of Washington](https://www.washington.edu/news/2024-10-31/ai-bias-resume-screening-race-gender)).

One answer does not show a bias, because it looks normal. To find it, we `change one detail`, such as the name, and compare the results 
on many examples. For a decision about a person, a human must make the choice.

### Sycophancy

**Sycophancy** is the tendency to `agree with the user`. People often prefer an answer that confirms their opinion, so 
training on human feedback can reinforce this tendency.

> For example, OpenAI withdrew a version of GPT-4o in April 2025 for this reason
> ([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

A neutral question reduces this risk. "What are the risks of this contract?" is better than "This contract is safe, isn't it?".

### Unreliable explanations

When a model explains how it found its answer, this explanation is also `generated text`. It does not always describe
the real computation.

> For example, researchers asked Claude how it added 36 and 59. Claude described the method taught at school, but the
> analysis of its internal computation showed a different process
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

It is therefore `not a proof`, and we must check the result itself.

### How to reduce the risk

No method removes hallucinations completely. Four habits reduce them 
([Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)):

1. **Provide the source** in the context when it exists. Do not rely only on the parameters.
2. **Allow "I don't know"**: write in the request that the model can say that the information is missing.
3. **Ask for quotes**: the model must give the exact sentence that supports each statement. We can then find it in the
   document.
4. **Verify** the figures, the references, the legal points and the recent facts in an independent source. The lesson
   [Recommendations](../09-recommendations/README.md) presents the methods.

> [!TIP]
> **Go further**
>
> - [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/): the full argument, with the example of the birthday.
> - [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model): what researchers see inside a model when
>   it calculates, plans a rhyme or invents a fact.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## What is multimodality?

A **modality** is a type of data, such as text, image, audio or video. A **multimodal** model can use several of them. It 
converts each one into vectors, and it can make mistakes when it reads them.

### Input and output modalities

Many models can `read` images, but fewer can `create` them. The table gives examples from December 2026
([OpenAI](https://developers.openai.com/api/docs/models),
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), [Mistral
AI](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/f12dabdc0c1e99e7f7924461a6f308859b05af4d/README.md),
[Google](https://aistudio.google.com/docs/models/gemini-4-neon)).

<table>
  <tr>
    <th align="left" width="340">Model</th>
    <th align="left" width="420">Input</th>
    <th align="left" width="240">Output</th>
  </tr>
  <tr>
    <td>GPT-6.2 Sol (OpenAI)</td>
    <td>Text, image</td>
    <td>Text</td>
  </tr>
  <tr>
    <td>Claude Opus 5.6 (Anthropic)</td>
    <td>Text, image</td>
    <td>Text</td>
  </tr>
  <tr>
    <td>Mistral Large 4 (Mistral AI)</td>
    <td>Text, image</td>
    <td>Text</td>
  </tr>
  <tr>
    <td>Gemini 4 Neon (Google)</td>
    <td>Text, image, audio, video</td>
    <td>Text</td>
  </tr>
  <tr>
    <td>GPT-Image-2.6 Sunburst (OpenAI)</td>
    <td>Text, image</td>
    <td>Image</td>
  </tr>
</table>

An application can hide these differences, because it can call several models.

> For example, when a chatbot creates an image, the model that writes the text can ask another model to draw it.

> [!NOTE]
> A PDF is not a modality. For example, the API of Anthropic converts each page into an image, and also extracts its text
> ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/pdf-support)).

### How an image becomes tokens

An image becomes vectors, as a text does in lesson 1.1.

<div align="center">

![The image of a measurement report is cut into patches, and each patch becomes a vector. The question becomes tokens, then vectors. All the vectors enter the same model](../../docs/images/02-characteristics-of-an-llm/image-tokens.svg#gh-light-mode-only)
![The image of a measurement report is cut into patches, and each patch becomes a vector. The question becomes tokens, then vectors. All the vectors enter the same model](../../docs/images/02-characteristics-of-an-llm/image-tokens-dark.svg#gh-dark-mode-only)

**Figure 6.** An image becomes patches, then vectors. The question, at the bottom, also becomes vectors, and the model reads them all together.

</div>

1. **Image**: here, the scan of a report, with the curve of a signal.
2. **Patches**: the image is cut into small squares, called **patches**.
3. **Vectors**: a neural network converts the patches into vectors, of the same size as the vectors of the text.
4. **Question**: the text becomes tokens, then vectors.
5. **Model**: it receives all the vectors together, and writes its answer one token at a time.

The number of tokens depends on the size of the image. For Claude, one patch is a square of 28 pixels 
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/vision)). The number of patches is rounded up on each side:

```math
\text{tokens} = \left\lceil \frac{\text{width}}{28} \right\rceil \times \left\lceil \frac{\text{height}}{28} \right\rceil
```

> For example, an image of 1,000 × 1,000 pixels gives 36 × 36 patches, so 1,296 tokens. This is about the same as 970 English
> words.

When an image is very large, the provider makes it smaller before the model reads it. Small characters can then become impossible 
to read.

> [!NOTE]
> The diagram is simplified, and its values are invented. The calculation also changes with the provider. Sound is counted
> with its duration: for Gemini, one second is 32 tokens, so one hour is 115,200 tokens
> ([Google](https://ai.google.dev/gemini-api/docs/tokens?hl=en)).

### Example: a scanned report

A laboratory has old measurement reports on paper, and wants their values in a table. A multimodal model can do this without a
special program for each type of report. However, a digit that is difficult to read can become another digit.

<div align="center">

![A scanned report contains a period of 20 ms, and a frequency of 50 Hz with a stain on the 5. The model extracts a frequency of 80 Hz. The check calculates 1 / 20 ms = 50 Hz, which is not equal to 80 Hz](../../docs/images/02-characteristics-of-an-llm/report-check.svg#gh-light-mode-only)
![A scanned report contains a period of 20 ms, and a frequency of 50 Hz with a stain on the 5. The model extracts a frequency of 80 Hz. The check calculates 1 / 20 ms = 50 Hz, which is not equal to 80 Hz](../../docs/images/02-characteristics-of-an-llm/report-check-dark.svg#gh-dark-mode-only)

**Figure 7.** A reading error, found by a check. The stain hides a digit, the model writes 80 Hz, and a calculation shows that it should be 50 Hz.

</div>

1. **Scan**: a stain covers one digit of the frequency.
2. **Model**: it reads the image, and writes the most likely text.
3. **Fields**: the amplitude and the period are correct, but the frequency is `wrong`. Nothing in the answer shows it.
4. **Check**: a small program calculates the frequency again. The **period** is the duration of one repetition of the signal, and the
   frequency is 1 divided by the period. The two values are different, so a person looks at the report.

Three types of errors are frequent: a character is `misread`, a line is `missing`, or a value is `invented` when the field 
is empty.

> For example, a 2026 study tested models on 2,000 images of receipts. When a field was not on the receipt, some models
> invented a likely value, such as an invoice number ([ReceiptBench, 2026](https://arxiv.org/html/2605.22413v1)).

### The limits of visual understanding

A model can describe a complex photo, and fail on a detail that is clear for us.

- **Reading an instrument**: in a test with analog clocks, people read the time correctly in about 90% of cases. The best 
  model of the test, GPT-5.4 High, reached 50.6% ([AI Index, 2026](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf)).
- **Counting**: in 2025, five models counted the legs of animals in normal photos without any mistake. When the researchers 
  added or removed a leg, only 2% of the answers were correct ([Vo et al., 2025](https://arxiv.org/pdf/2505.23941)).

The second result has the same cause as a hallucination: the models answer with what is `likely`, "a dog has four legs", 
instead of what is in the image.

> [!TIP]
> **Go further**
>
> - [Understanding Multimodal LLMs, by Sebastian Raschka](https://magazine.sebastianraschka.com/p/understanding-multimodal-llms): the two main ways to connect images to an LLM,
>   with diagrams. The article is technical, and from 2024.
> - [Vision, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/vision): the size of images, their number of tokens, and a list of known limits.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## What are the cognitive capabilities of an LLM?

A **cognitive capability** is the ability to succeed at a type of task that asks a person to think, such as reasoning or 
planning. These words describe `results`. They do not say that a model thinks as a person does.

### The main capabilities

Four capabilities are important at work.

<table>
  <tr>
    <th align="left" width="200">Capability</th>
    <th align="left" width="380">What it means</th>
    <th align="left" width="420">Example at work</th>
  </tr>
  <tr>
    <td><code>Reasoning</code></td>
    <td>Combining several facts to reach a conclusion</td>
    <td>Find why a signal is noisy, from the settings of the measurement</td>
  </tr>
  <tr>
    <td><code>Planning</code></td>
    <td>Dividing a goal into steps, and changing the plan when a step fails</td>
    <td>Prepare the update of a program, file after file</td>
  </tr>
  <tr>
    <td><code>Following instructions</code></td>
    <td>Respecting all the constraints of a request</td>
    <td>Write a summary of five lines, with a unit after each value</td>
  </tr>
  <tr>
    <td><code>Using tools</code></td>
    <td>Choosing the right tool, with the right values</td>
    <td>Search for a recording in the database before writing a report</td>
  </tr>
</table>

A model can be strong in one capability and weak in another. An agent needs all four, because it works in several steps.

> For example, a 2025 test asked 20 models to write a report that respects many simple instructions at the same time.
> With 500 instructions, the best models respected only 68% of them ([Jaroslawicz et al.,
> 2025](https://arxiv.org/abs/2507.11538)).

### Reasoning models and effort

A reasoning model writes intermediate steps before its answer (see 
[What this changes in practice](../01-1-what-is-an-llm/README.md#what-this-changes-in-practice)). Many recent models have a 
setting, often called the **effort**, which changes `how many tokens` the model uses for these steps.

<div align="center">

![With a low effort, the model writes one step, then the answer: fast, with fewer tokens. With a high effort, it writes five steps, then the answer: slower, with more tokens](../../docs/images/02-characteristics-of-an-llm/reasoning-effort.svg#gh-light-mode-only)
![With a low effort, the model writes one step, then the answer: fast, with fewer tokens. With a high effort, it writes five steps, then the answer: slower, with more tokens](../../docs/images/02-characteristics-of-an-llm/reasoning-effort-dark.svg#gh-dark-mode-only)

**Figure 8.** Low and high reasoning effort. With a high effort, the model writes more steps before the answer.

</div>

1. **Low effort**: few steps. This is enough for a simple task, such as sorting an email.
2. **High effort**: many steps. This helps for a difficult task, such as finding an error in a program.

The steps have a cost. They are paid as output tokens, they take time, and they use space in the context window
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/context-windows)). We therefore start with a low or medium effort, 
and increase it if the results are not good enough.

> [!NOTE]
> The steps do not always show the real reasons of the model. In a 2025 experiment, researchers put a hint about the answer in 
> the question. When Claude 3.7 Sonnet used the hint, it mentioned it in its steps in only 25% of cases, and DeepSeek R1 in 39%
> ([Anthropic, 2025](https://www.anthropic.com/research/reasoning-models-dont-say-think)).

### Benchmarks

A **benchmark** is a standard test: the same tasks and the same scoring for every model. Each benchmark measures only a
part of the capabilities.

<table>
  <tr>
    <th align="left" width="200">Benchmark</th>
    <th align="left" width="540">What the model must do</th>
    <th align="left" width="260">Capability</th>
  </tr>
  <tr>
    <td><a href="https://arxiv.org/abs/2509.16941v1">SWE-bench Pro</a></td>
    <td>Solve real problems in the code of 41 software projects</td>
    <td>Using tools, planning</td>
  </tr>
  <tr>
    <td><a href="https://arcprize.org/arc-agi/3">ARC-AGI-3</a></td>
    <td>Discover the rules and the goal of a small game, without instructions</td>
    <td>Reasoning, planning</td>
  </tr>
  <tr>
    <td><a href="https://arxiv.org/abs/2507.11538">IFScale</a></td>
    <td>Write a report that respects up to 500 instructions</td>
    <td>Following instructions</td>
  </tr>
  <tr>
    <td><a href="https://artificialanalysis.ai/articles/aa-omniscience-knowledge-hallucination-benchmark">AA-Omniscience</a></td>
    <td>Answer 6,000 questions, or say “I don’t know”. A wrong answer loses points</td>
    <td>Knowledge, hallucination</td>
  </tr>
</table>

Before we use a score, we ask two questions: `what does the test measure`, and is it close to our task?

### The limits of benchmarks

A good score does not guarantee a good result on our task, for four reasons.

- **The answers can be in the training data.** This is called **contamination**. In February 2026, OpenAI stopped using 
  SWE-bench Verified, a well-known test of programming. All the frontier models that it tested could write some of the original 
  solutions from memory ([OpenAI, 2026](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)).
- **The test can contain errors.** In the same article, OpenAI checked 138 difficult problems of this test, and found important 
  defects in 59.4% of them.
- **The score depends on the application.** On ARC-AGI-3, GPT-6.2 Astra alone reached 56%. With an application that kept its 
  reasoning between the actions, it reached 100% ([ARC Prize, 2026](https://arcprize.org/blog/arc-prize-2026-results-analysis)).
- **A score hides the differences between tasks.** In 2025, a model of Google reached the level of a gold medal at the 
  International Mathematical Olympiad. However, the best models still have difficulty reading a clock. Researchers call this 
  **jagged intelligence** ([AI Index, 2026](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf)).

Benchmarks also become too easy. On ARC-AGI-3, the best models were near zero in March 2026, and Claude Opus 5 reached
30% in July.

### How to choose a model for a task

The table gives the question to ask for each characteristic.

<table>
  <tr>
    <th align="left" width="230">Characteristic</th>
    <th align="left" width="470">Question to ask</th>
    <th align="left" width="300">Where to find the answer</th>
  </tr>
  <tr>
    <td>Context window</td>
    <td>Do our longest documents fit, with enough space for the answer?</td>
    <td>Documentation of the provider</td>
  </tr>
  <tr>
    <td>Knowledge cutoff</td>
    <td>Does the task need recent facts? If so, how do we provide them?</td>
    <td>Documentation of the provider</td>
  </tr>
  <tr>
    <td>Modalities</td>
    <td>Does the task use images, sound or video?</td>
    <td>Documentation of the provider</td>
  </tr>
  <tr>
    <td>Capabilities</td>
    <td>Does the model succeed on tasks similar to ours?</td>
    <td>Benchmarks, then our own tests</td>
  </tr>
  <tr>
    <td>Hallucination</td>
    <td>Does the model say that it does not know?</td>
    <td>Benchmarks, then our own tests</td>
  </tr>
  <tr>
    <td>Access and price</td>
    <td>Can we send our data to a provider? What is our budget?</td>
    <td><a href="../01-2-run-and-choose-an-llm/README.md#how-do-we-choose-a-model">Lesson 1.2</a></td>
  </tr>
</table>

The first rows remove the models that cannot do the task. Then, we test the two or three models that remain on `our own examples`.

> For example, we want to extract the frequencies from scanned reports. We take 30 real reports, including some difficult ones, and we
> write the correct frequencies by hand. We give the same request to each model, and count the errors. We then choose the least
> expensive model that is good enough.

> [!WARNING]
> Real documents can contain personal or confidential data. Before we send them to a provider, we must check that we have the 
> right to do it. The lesson [Recommendations](../09-recommendations/README.md) explains how to protect data.

> [!TIP]
> **Go further**
>
> - [Let's talk about LLM evaluation, by Clémentine Fourrier, Hugging Face](https://huggingface.co/blog/clefourrier/llm-evaluation): the three ways to evaluate a model, with their
>   advantages and their limits.
> - [ARC-AGI-3, by ARC Prize](https://arcprize.org/arc-agi/3): a benchmark made of small games. It shows how researchers
>   try to measure the ability to learn something new.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- The context window is everything that the model can read for one request. A long context is accepted, but not always well used.
- When an agent works, each action and each result is added to the context. A full context is often summarized, and details are lost.
- An LLM writes likely text, not verified text. When a fact is rare or missing, it can hallucinate.
- A multimodal model converts images or sound into vectors. It can misread them, so we check the important values.
- A benchmark measures one type of task. We choose a model with tests on our own examples.

To practise, do the [lab](lab/README.md): see a small model invent an answer, then give it a file to read.

The next lesson, [What is prompt engineering?](../03-prompt-engineering/README.md), explains how to write a request that gives a good result.

## Sources

The links of the "Go further" notes were checked on 2026-12-28.

- [Communication in the Presence of Noise, by C. E. Shannon, 1949](https://doi.org/10.1109/JRPROC.1949.232969) and [A Mathematical Theory of Communication, 1948](https://ieeexplore.ieee.org/abstract/document/6773024), checked on 2026-12-30
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-28
- [GPT-6.2 Sol, by OpenAI](https://developers.openai.com/api/docs/models/gpt-6.2-sol), checked on 2026-12-28
- [GPT-Image-2.6 Sunburst, by OpenAI](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst), checked on 2026-12-28
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-28
- [Gemini 4 Neon, by Google](https://aistudio.google.com/docs/models/gemini-4-neon), checked on 2026-12-28
- [Gemini 4 Neon model card, by Google DeepMind](https://deepmind.google/models/model-cards/gemini-4-neon/), checked on 2026-12-28
- [Mistral Large 4 model card](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/f12dabdc0c1e99e7f7924461a6f308859b05af4d/README.md), checked on 2026-12-28
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-28
- [Context Rot, by Chroma](https://www.trychroma.com/research/context-rot), checked on 2026-12-28
- [Retrieval and Multi-Hop Reasoning in 1M-Token Context Windows](https://arxiv.org/html/2605.02173v1), checked on 2026-12-28
- [Context windows, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/context-windows), checked on 2026-12-28
- [Explore the context window, by Claude Code](https://code.claude.com/docs/en/context-window), checked on 2026-12-28
- [LLMs Get Lost In Multi-Turn Conversation](https://arxiv.org/html/2505.06120v1), checked on 2026-12-28
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-28
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-28
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-28
- [Reduce hallucinations, by Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), checked on 2026-12-28
- [Vision, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/vision), checked on 2026-12-28
- [PDF support, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/pdf-support), checked on 2026-12-28
- [Understand and count tokens, by Google](https://ai.google.dev/gemini-api/docs/tokens?hl=en), checked on 2026-12-28
- [ReceiptBench: From Recognition to Reasoning](https://arxiv.org/html/2605.22413v1), checked on 2026-12-28
- [AI Index Report 2026, chapter on technical performance, by Stanford HAI](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf), checked on 2026-12-28
- [Vision Language Models are Biased](https://arxiv.org/pdf/2505.23941), checked on 2026-12-28
- [How Many Instructions Can LLMs Follow at Once?](https://arxiv.org/abs/2507.11538), checked on 2026-12-28
- [Effort, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/effort), checked on 2026-12-28
- [Reasoning models don't always say what they think, by Anthropic](https://www.anthropic.com/research/reasoning-models-dont-say-think), checked on 2026-12-28
- [SWE-bench Pro](https://arxiv.org/abs/2509.16941v1), checked on 2026-12-28
- [AA-Omniscience, by Artificial Analysis](https://artificialanalysis.ai/articles/aa-omniscience-knowledge-hallucination-benchmark), checked on 2026-12-28
- [Why we no longer evaluate SWE-bench Verified, by OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), checked on 2026-12-28
- [ARC-AGI-3, by ARC Prize](https://arcprize.org/arc-agi/3), checked on 2026-12-28
- [ARC Prize 2026 results and analysis](https://arcprize.org/blog/arc-prize-2026-results-analysis), checked on 2026-12-28
- [AI bias, by IBM](https://www.ibm.com/fr-fr/think/topics/ai-bias), checked on 2026-12-29
- [Bias in the ranking of résumés, by the University of Washington](https://www.washington.edu/news/2024-10-31/ai-bias-resume-screening-race-gender), checked on 2026-12-29
