# What is an LLM?

**What is a large language model, and how does it work?**

A large language model (LLM) is a neural network trained to predict the next token of a text. This lesson explains how it represents text, how it computes a prediction, how it is trained, and which limits follow from this design.

## What you will learn

- Define an LLM and place it within AI
- Describe the path from a text to the next token
- Distinguish pre-training, post-training and use
- Separate the model from the application around it
- Relate the main limits of LLMs to their design

## Before you start

You need basic notions of probability and vectors. No earlier lesson is required.

## What is an LLM?

An LLM is a function. It takes a sequence of tokens and returns a probability for every token that could come next:

```text
P(next token | previous tokens)
```

A **token** is a unit of text, such as a word or a part of a word. To write a full answer, the model applies this function again and again.

LLMs are a part of deep learning, which is itself a part of machine learning.

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family.svg)

- **Machine learning**: the program derives its behavior from data, not from rules written by hand.
- **Deep learning**: machine learning with neural networks that have many layers.
- **LLM**: a deep network trained on very large amounts of text.

"Large" describes the number of parameters and the amount of training data. A **parameter** is a number that training adjusts. Llama 3 405B, published in 2024, has 405 billion parameters and was trained on 15.6 trillion tokens ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)). There is no official threshold.

## How is text represented?

A neural network computes with numbers, so text is converted in two steps: it is cut into tokens, then each token becomes a vector.

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token has its own number](../../docs/images/01-what-is-an-llm/tokens.svg)

### Tokenization

The **vocabulary** is the fixed list of tokens that a model knows. Llama 3 has 128,000 of them. Using parts of words keeps this list limited, and still allows the model to represent any word.

In English, 100 tokens are about 75 words ([OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)). The ratio depends on the vocabulary and on the language. A 2023 study of the tokenizer of ChatGPT and GPT-4 measured about 1.6 times more tokens for Italian than for English, and 3 times more for Arabic ([Petrov et al., 2023](https://arxiv.org/pdf/2305.15425.pdf)). This matters in practice, because price and maximum length are both counted in tokens.

### Embeddings

Each token number is replaced by an **embedding**: a vector whose values are learned during training. Tokens used in similar contexts get similar vectors. In Llama 3, this vector has 4,096 values in the 8B model and 16,384 in the 405B model. The model also receives the position of each token, because the order of words changes the meaning.

## How does the model compute the next token?

The vectors pass through a stack of layers. The last vector is then converted into probabilities. Most LLMs use the same architecture, the **Transformer**, introduced by researchers at Google in 2017 ([Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762)).

![Tokens become embeddings, pass through many layers made of attention and a feed-forward network, and give probabilities](../../docs/images/01-what-is-an-llm/transformer.svg)

Each layer has two parts:

- **Attention** moves information between tokens.
- **The feed-forward network** transforms each token separately.

Llama 3 8B has 32 layers, and the 405B model has 126.

### Attention

Attention computes, for each token, how much it should use each of the previous tokens. In the sentence below, "it" refers to "report". A high weight on "report" lets the model add this information to the vector of "it".

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention.svg)

The diagram is simplified. A layer computes many sets of weights in parallel, called **attention heads**: 32 per layer in Llama 3 8B. Their role is often difficult to interpret.

### From scores to probabilities

The last layer gives one score to each token of the vocabulary. The **softmax** function converts these scores into probabilities. The **temperature** T changes how concentrated they are:

```text
p(i) = exp(score(i) / T) / sum over j of exp(score(j) / T)
```

With three possible tokens and invented scores of 3, 2 and 1:

| Temperature | "report" (3) | "file" (2) | "invoice" (1) |
| --- | --- | --- | --- |
| 0.5 | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2 | 51% | 31% | 19% |

Values are rounded. A low temperature favors the most likely token, and a high temperature gives more varied text.

### Generation

One token is drawn from these probabilities, a step called **sampling**. It is added to the text, and the computation starts again. This is **autoregressive** generation.

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop.svg)

Two consequences follow:

- **The output varies.** Two runs can choose different tokens. Temperature 0 always takes the most likely token, but it does not guarantee identical results: in one experiment, 1,000 identical requests gave 80 different texts, because the grouping of requests on the server changed the calculations slightly ([Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)).
- **Intermediate text helps.** A **reasoning model** is trained to write intermediate steps before its answer. On the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against 12% by GPT-4o ([OpenAI, 2024](https://openai.com/index/learning-to-reason-with-llms/)).

Predicting one token at a time does not mean that the computation is limited to one word. Anthropic observed one of its models selecting a rhyme before writing the line that ends with it ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

## How is an LLM trained?

Training has two stages. Pre-training teaches the model to predict text. Post-training turns this predictor into an assistant.

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-what-is-an-llm/training.svg)

### Pre-training

The model receives real text and predicts each next token. The **loss** measures the error: it is high when the model gave a low probability to the real token. An algorithm called **gradient descent** then adjusts the parameters to reduce the loss.

This is **self-supervised** learning: the correct answer is the next token of the text itself, so nobody has to label the data. To predict well, the model must capture grammar, facts and patterns of reasoning present in the data.

The result is a **base model**. It continues a document, but it does not reliably follow an instruction. A question may be continued with other questions.

### Post-training

The model is then trained on examples of good answers, and on **feedback** that indicates which answers are better. In **RLHF** (reinforcement learning from human feedback), people rank answers, a second model learns to predict their preferences, and the LLM is trained to obtain high scores from it.

The effect is large. In 2022, human evaluators preferred the answers of InstructGPT, with 1.3 billion parameters, to those of GPT-3, with 175 billion ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)).

### After training

The parameters are then fixed. Using the model, which is called **inference**, does not change them. A conversation therefore teaches nothing to the model.

> [!WARNING]
> A provider may still store conversations and use them to train a later model. This depends on its terms and on your settings.

## What information does the model use to answer?

It uses two sources: the knowledge stored in its parameters, and the text in its context window.

| | Parameters | Context window |
| --- | --- | --- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

The **context window** is the maximum number of tokens that the model can process at one time, including its own answer.

![The context window contains the instructions, the earlier messages, the documents and your question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window.svg)

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) accept about 1 million tokens, or about 750,000 English words.

A long context is not used evenly. In a 2023 test with 20 documents, GPT-3.5 answered correctly in 76% of cases when the useful document came first, and in 54% when it was in the middle ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)). Recent models may behave differently, but the principle remains useful: provide the relevant text, not all the available text.

### Model and application

ChatGPT is not a model. It is an application that calls a model and adds instructions, memory and tools.

![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg)

The model itself is **stateless**: it keeps nothing between two requests. The application usually sends the whole conversation again each time ([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)). Its "memory" is saved text that it inserts into the context window. In the same way, a web search is run by the application, and its results are added to the context.

## What are the limits of LLMs?

The training objective is to produce likely text. Nothing in it guarantees that the text is true. The main limits follow from this.

### Hallucination

A **hallucination** is a false statement presented as a fact, such as a reference that does not exist. OpenAI argues that evaluation makes the problem worse: most tests give no credit for "I don't know", so a model that guesses obtains a better score. It compared two of its models on difficult factual questions ([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

| Model | No answer | Correct | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

By accuracy alone, o4-mini is slightly better. It is also wrong almost three times as often. These questions are chosen to be difficult, so the rates do not describe ordinary use.

### Knowledge cutoff

The parameters contain nothing about events after the training data was collected. This date is the **knowledge cutoff**. More recent information must come from the context.

### Sycophancy

**Sycophancy** is the tendency to agree with the user. Training on human preferences can reinforce it, because people often prefer an answer that confirms their opinion. OpenAI withdrew a version of GPT-4o in April 2025 for this reason ([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

### Unreliable explanations

The explanation that a model gives of its own answer is also generated text. Asked how it added 36 and 59, Claude described the method taught at school. The analysis of its internal computation showed a different process ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Consequence for professional use

Fluent writing is not evidence of accuracy. Figures, references, legal points and recent facts must be verified in an independent source. When the source exists, put it in the context rather than relying on the parameters.

## Key points

- An LLM computes a probability for each possible next token, and generates text one token at a time.
- The Transformer combines attention, which links tokens, and feed-forward networks, over many layers.
- Pre-training teaches prediction, and post-training teaches the behavior of an assistant.
- Parameters are fixed after training. Only the context window changes between requests.
- The objective is likely text, not true text, so important facts must be verified.

## Sources

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [What are tokens and how to count them, by OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), checked on 2026-12-25
- [gpt-tokenizer, used for the tokens in the diagram, with the o200k_base vocabulary](https://www.npmjs.com/package/gpt-tokenizer), checked on 2026-12-25
- [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/pdf/2305.15425.pdf), checked on 2026-12-25
- [Attention Is All You Need](https://arxiv.org/pdf/1706.03762), checked on 2026-12-25
- [Defeating Nondeterminism in LLM Inference, by Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), checked on 2026-12-25
- [Learning to reason with LLMs, by OpenAI](https://openai.com/index/learning-to-reason-with-llms/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
- [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155), checked on 2026-12-25
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-25
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
