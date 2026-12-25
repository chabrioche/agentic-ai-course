# How do you characterize an LLM?

**Which characteristics help us to understand and compare LLMs?**

This lesson will present the main characteristics of an LLM: its context window, its modalities and its cognitive
capabilities. It will also explain why an LLM can hallucinate.

> [!NOTE]
> In preparation. This lesson is not finished, and its plan can change.

## What you will learn

1. Explain what a context window is, and what its size changes
2. Describe how the context changes during a conversation
3. Explain why an LLM can hallucinate
4. Compare LLMs by their modalities and cognitive capabilities

## Before you start

Read this lesson first:

- [What is an LLM?](../01-what-is-an-llm/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-1-dark.png#gh-dark-mode-only" width="100%">
</p>

## What is a context window?

<!-- TODO: finish this section. The text comes from the first version of lesson 1. -->

The model uses two sources of information: the knowledge stored in its parameters, and the text that it receives with 
the request.

### Parameters and context window

The **context window** is the text that the model can read at one time. Its size is limited, and counted in tokens. The 
answer of the model also takes space in it.

<div align="center">

| | Parameters | Context window |
| :--- | :--- | :--- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

</div>

### What the context window contains

The question of the user is only one part of what the model reads. The diagram shows the other parts.

<div align="center">

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/02-characteristics-of-an-llm/context-window.svg#gh-light-mode-only)
![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/02-characteristics-of-an-llm/context-window-dark.svg#gh-dark-mode-only)

</div>

1. **Instructions**: text written by the developers of the application, often called the **system prompt**. The user 
   usually does not see it.
2. **Earlier messages**: the conversation so far, `sent again` with each request.
3. **Documents**: files added by the user, or results found by a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this text to compute each token of its answer.

<!-- page break -->

### Long contexts

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and 
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) accept about `1 million tokens`, or about 
750,000 English words. However, a model does not use all the parts of a long text equally well.

> For example, in a 2023 test with 20 documents, GPT-3.5 answered correctly in 76% of cases when the useful document
> came first, and in 54% when it was in the middle ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)).

Recent models may behave differently. However, one principle remains useful: provide the `relevant text`, not all the 
available text.

<p>
  <img alt="" src="../../docs/images/sections/section-2-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-2-dark.png#gh-dark-mode-only" width="100%">
</p>

## What happens in the context when you talk to an agent, and why can an LLM hallucinate?

<!-- TODO: finish this section. The text comes from the first version of lesson 1. -->

Planned content:

- What is added at each message: instructions, history, documents and tool results
- What happens when the context window is full
- Missing, old or contradictory information, and its link with hallucinations

An LLM is trained to produce `likely text`. Nothing in this training guarantees that the text is true, and the main 
limits come from this.

### Hallucination

A **hallucination** is a `false statement` presented as a fact, such as a reference that does not exist. It is difficult 
to notice, because the text is as fluent as a correct answer.

OpenAI argues that the usual tests make this problem worse. Most of them give no credit for "I don't know", so a model 
that guesses gets a better score. The table compares two of its models on difficult factual questions 
([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

<div align="center">

| Model | No answer | Correct | Wrong |
| :--- | :---: | :---: | :---: |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

</div>

The two models give almost the same number of correct answers. However, o4-mini is wrong almost `three times as often`, 
because it almost never says that it does not know. These questions were chosen to be difficult, so these 
rates do not describe ordinary use.

### Knowledge cutoff

The parameters contain nothing about events that happened after the end of the training data. This date is called the 
**knowledge cutoff**. More recent information must come from the `context window`, for example from a document or a web 
search.

<!-- page break -->

### Sycophancy

**Sycophancy** is the tendency to `agree with the user`. People often prefer an answer that confirms their opinion, so 
training on human feedback can reinforce this tendency.

> For example, OpenAI withdrew a version of GPT-4o in April 2025 for this reason
> ([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

### Unreliable explanations

We can ask a model to explain how it found its answer. However, this explanation is also `generated text`. It does not 
always describe the real computation.

> For example, researchers asked Claude how it added 36 and 59. Claude described the method taught at school, but the
> analysis of its internal computation showed a different process
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Consequences for professional use

A well-written answer is `not always a correct answer`. When we use an LLM at work, two habits reduce the risk:

- `Verify` the figures, the references, the legal points and the recent facts in an independent source.
- `Provide the source` in the context window when it exists. Do not rely only on the parameters.

<p>
  <img alt="" src="../../docs/images/sections/section-3-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-3-dark.png#gh-dark-mode-only" width="100%">
</p>

## What is multimodality?

<!-- TODO: write this section. -->

Planned content:

- Text, image, audio and video, as input and as output
- How an image becomes tokens
- Example: reading a scanned invoice, and the possible errors

<p>
  <img alt="" src="../../docs/images/sections/section-4-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-4-dark.png#gh-dark-mode-only" width="100%">
</p>

## What are the cognitive capabilities of an LLM?

<!-- TODO: write this section. -->

Planned content:

- Reasoning, planning, following instructions and using tools
- Reasoning models, and the cost of longer reasoning
- Benchmarks: what they measure, and their limits

<p>
  <img alt="" src="../../docs/images/sections/section-5-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-5-dark.png#gh-dark-mode-only" width="100%">
</p>

## Key points

<!-- TODO: the 3 to 5 sentences to remember. -->

To be written with the lesson.

## Sources

<!-- TODO: add the sources of the other sections. -->

- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
