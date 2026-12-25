# What is an LLM?

**What is a large language model, and how does it work?**

A large language model (LLM) is a neural network trained to predict the next token of a text. 
This lesson explains how it represents text, how it computes a prediction, how it is trained, 
and which limits follow from this design.

## What you will learn

1. Define an LLM, place it within AI, and compare the types of models
2. Describe the path from a text to the next token
3. Distinguish pre-training, post-training and use
4. Separate the model from the application around it
5. Relate the main limits of LLMs to their design
  
## What is an LLM?

### Definition

An LLM is a function based on probabilities. A **token** is a unit of text, such as a word or 
a part of a word. The LLM takes a sequence of tokens and returns a probability for every token 
that could come next. To write a full answer, the model applies this function again and again.

### Where LLMs fit within AI

LLMs are a part of `deep learning`, which is itself a part of `machine learning`. In the diagram, 
each box contains a more specific field, with an example on the right.

- **Artificial intelligence**: any program that performs a task associated with `human intelligence`.
- **Machine learning**: the program derives its behavior from `data`, not from `rules written by hand`.
- **Deep learning**: machine learning with `neural networks` that have many layers.
- **LLM**: a `deep network` trained on very `large amounts of text`.

<div align="center">
  
![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family.svg)

</div>

### Why "Large" Language Models

"Large" describes the `number of parameters` and the `amount of training data`. 
A **parameter** is a number that training adjusts. 

> For example, Llama 3 405B, published in 2024, has 405 billion parameters and
> was trained on 15.6 trillion tokens ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).
> There is no official threshold.

<!-- page break -->

### Closed- and open-weight models

There are roughly `two categories` of models:

- `Closed-weight` models: the parameters stay with the provider.
  We use the model through an application or an API, on the hardware of the provider.
- `Open-weight` models: the parameters can be downloaded.
  We can run the model on our own hardware, or continue its training on our own data, which is called **fine-tuning**.
  The original training data is often not published.

The best-known models are closed-weight, such as GPT from `OpenAI` and Claude from `Anthropic`.
Their use through an API is billed by the number of tokens, with one price for the input and a higher price for the output.

Other models are less known to the general public, but are used in development and automation.
Examples of open-weight models are DeepSeek and Qwen (China), and Mistral (Europe).

One provider can offer both categories.
OpenAI, for example, also published the open-weight model gpt-oss
([OpenAI, 2025](https://openai.com/index/introducing-gpt-oss/)).

> [!NOTE]
> Open-weight does not mean small. Gemma 4 E2B, with about 2 billion effective parameters, runs on a recent laptop
> ([Google](https://developers.google.com/edge/litert-lm/models/gemma-4)). DeepSeek-V4-Pro has 1.6 trillion parameters
> ([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)), and needs the hardware of a data center.
> Models and hardware are `increasingly optimized`, which makes local use more and more feasible.

### Low-tier, mid-tier and frontier models

We can broadly classify models into three categories.
Here, `autonomy` means the ability to complete a task in many steps without help.

1. **Low-tier** models are `fast` and `inexpensive`.
   They are effective for tasks that do not require much autonomy, such as sorting messages or extracting data.
   Many open-weight ones run on a single computer.
2. **Mid-tier** models offer `greater autonomy`, but are not always at the top of benchmarks.
   They are useful for the daily tasks of a developer.
   The open-weight ones can run on in-house hardware, but this hardware is expensive.
3. **Frontier** models are the most capable and autonomous models of each provider.
   They are also the most expensive.

The prices show the difference, in dollars per million tokens, in December 2026:

| Tier | OpenAI | Anthropic | Input | Output |
| --- | --- | --- | --- | --- |
| Low | GPT-6 Luna | Claude Haiku 5.5 | 0.10 | 0.50 |
| Mid | GPT-6.2 Sol | Claude Sonnet 5.6 | 2 | 10 |
| Frontier | GPT-6.3 Astra | Claude Fable 5.2 | 8 | 40 |

The two providers have the same prices in this table ([OpenAI](https://developers.openai.com/api/docs/models),
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).
The price of Claude Haiku 5.5 is for prompts of up to 100,000 tokens.

These tiers are not an official standard.
Some models are between two tiers, and a frontier model of today can be a mid-tier model next year.

## How is text represented?

A neural network computes with `numbers`, so text must be converted.
It is cut into tokens, and each token becomes a `vector`.

<div align="center">

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../docs/images/01-what-is-an-llm/tokens.svg)

</div>

The numbers in the diagram correspond to these steps:

1. **Text**: the input, here the word "unbelievable".
2. **Tokens**: the text is cut into pieces taken from a fixed list.
   This word gives three tokens.
3. **Numbers**: each token is replaced by its position in the list.
   The number itself has no meaning.
4. **Vectors**: each number is replaced by a list of values that represents how the token is used.
   The layers of the model compute with these vectors.

The tokens and their numbers are real, and come from the `o200k_base` vocabulary of OpenAI.
The values of the vectors are invented.

<!-- page break -->

### Tokenization

The **vocabulary** is the fixed list of tokens that a model knows.

Using parts of words keeps this list limited, and still allows the model to represent any word.

In English, 100 tokens are about 75 words
([OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)).
The ratio depends on the vocabulary and on the language.

A 2023 study of the tokenizer of ChatGPT and GPT-4 measured about 1.6 times more tokens for Italian than
for English, and 3 times more for Arabic ([Petrov et al., 2023](https://arxiv.org/pdf/2305.15425.pdf)).

This matters in practice, because price and maximum length are both counted in tokens.

### Embeddings

Each token number is replaced by an **embedding**: a vector whose values are learned during training.
Tokens used in similar contexts get similar vectors.

In Llama 3, this vector has 4,096 values in the 8B model and 16,384 in the 405B model.

The model also receives the position of each token, because the order of words changes the meaning.

## How does the model compute the next token?

The vectors pass through a stack of layers.
The last vector is then converted into probabilities.

Most LLMs use the same architecture, the **Transformer**, introduced by researchers at Google in 2017
([Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762)).

<div align="center">

![Tokens become embeddings, pass through many layers made of attention and a feed-forward network, and give probabilities](../../docs/images/01-what-is-an-llm/transformer.svg)

</div>

The numbers in the diagram correspond to these steps:

1. **Vectors**: the input contains one vector for each token of the text.
2. **Attention**: each vector receives information from the vectors of the previous tokens.
3. **Feed-forward network**: each vector is then transformed separately, by the same calculation.
4. **Repetition**: steps 2 and 3 form one layer.
   The output of a layer is the input of the next one.
   Each layer has the same structure, but its own parameters.
5. **Softmax**: the last vector is converted into one probability for each token of the vocabulary.

<!-- page break -->

### Attention

Attention computes, for each token, how much it should use each of the previous tokens.
The diagram shows this for one token, in the sentence "The report is late because it needs a signature".

<div align="center">

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention.svg)

</div>

The numbers in the diagram correspond to these elements:

1. **The current token**: the model processes "it".
   Alone, this word does not say what it refers to.
2. **Strong link**: "report" receives a high weight.
   Its information is added to the vector of "it", which now represents "it, the report".
3. **Weak links**: the other previous words receive low weights and contribute little.

The words after "it" are not used, because the model must predict them.

The diagram is simplified.
A layer computes many sets of weights in parallel, called **attention heads**: 32 per layer in Llama 3 8B.
Their role is often difficult to interpret.

<!-- page break -->

### From scores to probabilities

The last layer gives one score to each token of the vocabulary.
The **softmax** function converts these scores into probabilities.

The **temperature** T changes how concentrated they are:

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

Here, *i* is one token, and the sum covers every token *j* of the vocabulary.

With three possible tokens and invented scores of 3, 2 and 1:

| Temperature | "report" (3) | "file" (2) | "invoice" (1) |
| --- | --- | --- | --- |
| 0.5 | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2 | 51% | 31% | 19% |

Values are rounded.
A low temperature favors the most likely token, and a high temperature gives more varied text.

<!-- page break -->

### Generation

An answer is produced one token at a time.
This process is called **autoregressive** generation: each output becomes a part of the next input.

<div align="center">

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop.svg)

</div>

The numbers in the diagram correspond to these steps:

1. **Text**: the model receives all the text written so far.
2. **Model**: the text passes through all the layers, which produce one score per token of the vocabulary.
3. **Probabilities**: softmax converts the scores.
   Here, "report" is the most likely token.
   The lengths of the bars are invented.
4. **Addition**: one token is drawn from the probabilities, a step called **sampling**.
   It is added to the text, and the loop starts again.

The loop stops when the model produces a special end token, or when it reaches a maximum length.

Two consequences follow:

- **The output varies.** Two runs can choose different tokens.

  Temperature 0 always takes the most likely token, but it does not guarantee identical results: in one
  experiment, 1,000 identical requests gave 80 different texts, because the grouping of requests on the
  server changed the calculations slightly
  ([Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)).
- **Intermediate text helps.** A **reasoning model** is trained to write intermediate steps before its
  answer.

  On the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model,
  against 12% by GPT-4o ([OpenAI, 2024](https://openai.com/index/learning-to-reason-with-llms/)).

Predicting one token at a time does not mean that the computation is limited to one word.
Anthropic observed one of its models selecting a rhyme before writing the line that ends with it
([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

## How is an LLM trained?

Training has two stages.
Pre-training teaches the model to predict text.
Post-training turns this predictor into an assistant.

<div align="center">

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-what-is-an-llm/training.svg)

</div>

The numbers in the diagram correspond to these steps:

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: the result of pre-training.
   It can continue any text.
3. **Feedback**: examples of good answers, and rankings of several answers to the same question.
4. **Assistant**: the result of post-training.
   It starts from the base model, and learns to follow instructions.

### Pre-training

The model receives real text and predicts each next token.
The **loss** measures the error: it is high when the model gave a low probability to the real token.

An algorithm called **gradient descent** then adjusts the parameters to reduce the loss.

This is **self-supervised** learning: the correct answer is the next token of the text itself, so nobody
has to label the data.

To predict well, the model must capture grammar, facts and patterns of reasoning present in the data.

The result is a **base model**.
It continues a document, but it does not reliably follow an instruction.
A question may be continued with other questions.

<!-- page break -->

### Post-training

The model is then trained on examples of good answers, and on **feedback** that indicates which answers
are better.

In **RLHF** (reinforcement learning from human feedback), people rank answers, a second model learns to
predict their preferences, and the LLM is trained to obtain high scores from it.

The effect is large.
In 2022, human evaluators preferred the answers of InstructGPT, with 1.3 billion parameters, to those of
GPT-3, with 175 billion ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)).

### After training

The parameters are then fixed.
Using the model, which is called **inference**, does not change them.

A conversation therefore teaches nothing to the model.

> [!WARNING]
> A provider may still store conversations and use them to train a later model. This depends on its terms and on your settings.

## What information does the model use to answer?

It uses two sources: the knowledge stored in its parameters, and the text in its context window.

| | Parameters | Context window |
| --- | --- | --- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

The **context window** is the maximum number of tokens that the model can process at one time, including
its own answer.

<div align="center">

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window.svg)

</div>

The numbers in the diagram correspond to these parts:

1. **Instructions**: text written by the developers of the application, often called the **system
   prompt**.
   The user usually does not see it.
2. **Earlier messages**: the conversation so far, sent again with each request.
3. **Documents**: files added by the user, or results found by a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this text to compute each token of its answer.
   Each new token also takes space in the window.

<!-- page break -->

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) accept about 1 million
tokens, or about 750,000 English words.

A long context is not used evenly.
In a 2023 test with 20 documents, GPT-3.5 answered correctly in 76% of cases when the useful document came
first, and in 54% when it was in the middle ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)).

Recent models may behave differently, but the principle remains useful: provide the relevant text, not all
the available text.

### Model and application

ChatGPT is not a model.
It is an application that calls a model and adds instructions, memory and tools.

<div align="center">

![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg)

</div>

The numbers in the diagram correspond to these parts:

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens.
   It does nothing else.
3. **Memory**: text saved by the application, and inserted into the context window when it is useful.
4. **Tools**: functions run by the application, such as a web search.
   The model writes a request for a tool, the application runs it, and the result is added to the context.

The model itself is **stateless**: it keeps nothing between two requests.
The application usually sends the whole conversation again each time
([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)).

An application can also change its model without changing its interface.

## What are the limits of LLMs?

The training objective is to produce likely text.
Nothing in it guarantees that the text is true.
The main limits follow from this.

### Hallucination

A **hallucination** is a false statement presented as a fact, such as a reference that does not exist.

OpenAI argues that evaluation makes the problem worse: most tests give no credit for "I don't know", so a
model that guesses obtains a better score.

It compared two of its models on difficult factual questions
([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

| Model | No answer | Correct | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

By accuracy alone, o4-mini is slightly better.
It is also wrong almost three times as often.

These questions are chosen to be difficult, so the rates do not describe ordinary use.

### Knowledge cutoff

The parameters contain nothing about events after the training data was collected.
This date is the **knowledge cutoff**.

More recent information must come from the context.

<!-- page break -->

### Sycophancy

**Sycophancy** is the tendency to agree with the user.
Training on human preferences can reinforce it, because people often prefer an answer that confirms their
opinion.

OpenAI withdrew a version of GPT-4o in April 2025 for this reason
([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

### Unreliable explanations

The explanation that a model gives of its own answer is also generated text.

Asked how it added 36 and 59, Claude described the method taught at school.
The analysis of its internal computation showed a different process
([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Consequence for professional use

Fluent writing is not evidence of accuracy.
Figures, references, legal points and recent facts must be verified in an independent source.

When the source exists, put it in the context rather than relying on the parameters.

## Key points

- An LLM computes a probability for each possible next token, and generates text one token at a time.
- Closed-weight models stay with their provider. Open-weight models can be downloaded.
- The Transformer combines attention, which links tokens, and feed-forward networks, over many layers.
- Pre-training teaches prediction, and post-training teaches the behavior of an assistant.
- Parameters are fixed after training. Only the context window changes between requests.
- The objective is likely text, not true text, so important facts must be verified.

## Sources

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [Gemma 4 on LiteRT-LM, by Google](https://developers.google.com/edge/litert-lm/models/gemma-4), checked on 2026-12-25
- [Introducing gpt-oss, by OpenAI](https://openai.com/index/introducing-gpt-oss/), checked on 2026-12-25
- [DeepSeek-V4-Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), checked on 2026-12-25
- [What are tokens and how to count them, by OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), checked on 2026-12-25
- [gpt-tokenizer, used for the tokens in the diagram, with the o200k_base vocabulary](https://www.npmjs.com/package/gpt-tokenizer), checked on 2026-12-25
- [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/pdf/2305.15425.pdf), checked on 2026-12-25
- [Attention Is All You Need](https://arxiv.org/pdf/1706.03762), checked on 2026-12-25
- [Defeating Nondeterminism in LLM Inference, by Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), checked on 2026-12-25
- [Learning to reason with LLMs, by OpenAI](https://openai.com/index/learning-to-reason-with-llms/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
- [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155), checked on 2026-12-25
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-25
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-25
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
