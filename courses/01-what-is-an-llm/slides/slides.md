---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is an LLM?
---

<!-- _class: title -->

# What is an LLM?

What is a large language model, and how does it work?

<!--
The session follows the path of a text through the model: representation, computation, training, use, limits.
-->

---

<!-- _class: definition -->

## Large language model

A neural network trained to predict the next token of a text.

`P(next token | previous tokens)`

<!--
An LLM is a function: a sequence of tokens in, a probability for each possible next token out. A token is a word or a part of a word. To write a full answer, this function is applied again and again.
-->

---

<!-- _class: diagram-slide -->

## LLMs are a part of deep learning

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-what-is-an-llm/ai-family.svg)

<!--
Machine learning derives behavior from data, not from rules written by hand. Deep learning uses neural networks with many layers.
-->

---

## “Large” refers to parameters and data

- A parameter is a number adjusted by training
- There is no official threshold

| Llama 3 405B (2024) | |
| --- | --- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |
| Vocabulary | 128,000 tokens |

<!--
Source: Llama 3 paper. Many companies do not publish these figures, so we use a model that is well documented.
-->

---

<!-- _class: section -->

# How is text represented?

---

<!-- _class: diagram-slide -->

## Text is first cut into tokens

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token has its own number](../../../docs/images/01-what-is-an-llm/tokens.svg)

<!--
The example is real, with the o200k_base vocabulary of OpenAI. Parts of words keep the vocabulary limited and still represent any word.
-->

---

## Tokens determine price and length

- In English, 100 tokens are about 75 words
- The ratio depends on the vocabulary and the language
- 2023 study of the ChatGPT tokenizer, compared with English: Italian ×1.6, Arabic ×3
- Price and maximum length are counted in tokens

<!--
Source: OpenAI for the ratio, Petrov et al. 2023 for the languages. Newer vocabularies reduce these differences.
-->

---

## Each token then becomes a vector

- An embedding is a vector learned during training
- Similar use gives similar vectors
- Its size is 4,096 in Llama 3 8B, and 16,384 in 405B
- The position of each token is also encoded

<!--
The position is necessary because the order of words changes the meaning: "the dog bites the man" is not "the man bites the dog".
-->

---

<!-- _class: section -->

# How is the next token computed?

---

<!-- _class: diagram-slide -->

## The Transformer repeats one layer

![Tokens become embeddings, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-what-is-an-llm/transformer.svg)

<!--
Introduced by researchers at Google in 2017. Attention moves information between tokens. The feed-forward network transforms each token separately.
-->

---

<!-- _class: diagram-slide -->

## Attention links each token to others

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../../docs/images/01-what-is-an-llm/attention.svg)

<!--
For each token, attention computes how much to use each previous token. The diagram is simplified: Llama 3 8B has 32 attention heads per layer, and their role is often difficult to interpret.
-->

---

## Softmax turns scores into probabilities

`p(i) = exp(score(i) / T) / sum of exp(score(j) / T)`

| Temperature T | report | file | invoice |
| --- | --- | --- | --- |
| 0.5 | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2 | 51% | 31% | 19% |

Invented scores: 3, 2 and 1. Values are rounded.

<!--
A low temperature concentrates the probability on the most likely token. A high temperature spreads it.
-->

---

<!-- _class: diagram-slide -->

## Generation adds one token at a time

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-what-is-an-llm/writing-loop.svg)

<!--
Drawing one token from the probabilities is called sampling. This process is autoregressive generation: each output becomes part of the next input.
-->

---

## Generation explains two behaviors

- **The output varies.** Two runs can choose different tokens. At temperature 0, 1,000 identical requests still gave 80 texts.
- **Intermediate steps help.** On AIME 2024, o1 solved 74% of problems and GPT-4o 12%.

<!--
Temperature 0: experiment by Thinking Machines Lab, 2025. The cause was the grouping of requests on the server.
o1 is a reasoning model: it is trained to write steps before its answer. The figures come from OpenAI, about its own models.
-->

---

<!-- _class: section -->

# How is an LLM trained?

---

<!-- _class: diagram-slide -->

## Training has two stages

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-what-is-an-llm/training.svg)

<!--
A base model continues a document. It does not reliably follow an instruction. Post-training changes its behavior.
-->

---

<!-- _class: compare -->

## Each stage has its own objective

### Pre-training

- Predict the next token
- Reduce the loss, by gradient descent
- The text itself gives the answer

### Post-training

- Follow instructions
- Imitate good answers
- Learn from ranked answers (RLHF)

<!--
The loss is high when the model gave a low probability to the real token.
Effect of post-training: in 2022, evaluators preferred InstructGPT, with 1.3 billion parameters, to GPT-3, with 175 billion.
After training, the parameters are fixed. A conversation does not change them. The provider may still store it to train a later model.
-->

---

<!-- _class: section -->

# What does the model use to answer?

---

<!-- _class: diagram-slide -->

## Its context window, at each request

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../../docs/images/01-what-is-an-llm/context-window.svg)

<!--
The model uses its parameters, which are fixed and approximate, and its context, which contains the exact text.
In December 2026, the main OpenAI and Anthropic models accept about 1 million tokens.
A long context is not used evenly. In a 2023 test with GPT-3.5 and 20 documents: 76% correct when the useful document was first, 54% in the middle.
-->

---

<!-- _class: diagram-slide -->

## The application surrounds the model

![The application surrounds the model and adds memory and tools](../../../docs/images/01-what-is-an-llm/model-and-app.svg)

<!--
The model is stateless: it keeps nothing between two requests. The application sends the conversation again each time. Its memory is saved text, inserted into the context.
-->

---

<!-- _class: section -->

# What are the limits?

---

## The objective is likely text, not truth

- **Hallucination:** a false statement presented as a fact
- **Knowledge cutoff:** nothing after the training data
- **Sycophancy:** a tendency to agree with the user
- **Explanations:** generated text, not a trace of the computation

<!--
Sycophancy: OpenAI withdrew a version of GPT-4o in April 2025 for this reason.
Explanations: asked how it added 36 and 59, Claude described the school method. The analysis by Anthropic showed a different internal process.
-->

---

## Accuracy alone hides errors

| Model | No answer | Correct | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

Most tests give no credit for “I don’t know”, so they reward guessing. OpenAI, 2025, on difficult factual questions.

<!--
By accuracy, o4-mini is slightly better. It is also wrong almost three times as often. The questions are chosen to be difficult, so the rates do not describe ordinary use.
For professional use: verify figures, references, legal points and recent facts in an independent source.
-->

---

<!-- _class: recap -->

## Key points

- An LLM predicts one token at a time
- Parameters are fixed. Only the context changes
- Likely text is not always true: verify

<!--
Next topic: prompts and context.
-->
