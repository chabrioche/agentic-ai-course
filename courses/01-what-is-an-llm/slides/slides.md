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

## An LLM predicts the next token of a text

An LLM (large language model) is a neural network trained on very large amounts of text. It is a function based on probabilities: it takes a sequence of tokens and returns a probability for every token that could come next.

```math
P(\text{next token} \mid \text{previous tokens}) = p
```

- A **token** is a unit of text, such as a word or a part of a word.
- To write a full answer, the model applies this function again and again.
- After “Please find attached the”, the token “report” gets a high probability and “banana” a very low one.
- Answering, translating and writing code all use this same mechanism.

<!--
The definition is short, but the rest of the session depends on it.
-->

---

<!-- _class: diagram-slide -->

## LLMs are a part of deep learning

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-what-is-an-llm/ai-family.svg)

- **Artificial intelligence**: any program that performs a task associated with human intelligence.
- **Machine learning**: the program derives its behavior from data, not from rules written by hand.
- **Deep learning**: machine learning with neural networks that have many layers.
- **LLM**: a deep network trained on very large amounts of text.

<!--
Go from the outside to the inside. The example of each field is on the right.
-->

---

## “Large” refers to parameters and data

A **parameter** is a number inside the model that training adjusts. The parameters contain everything that the model learned. The table gives the figures of Llama 3 405B, a model whose construction is published in detail.

| Llama 3 405B, published in 2024 | |
| --- | --- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |
| Vocabulary, the list of tokens it knows | 128,000 tokens |
| Layers | 126 |

There is no official threshold above which a model is “large”. Source: Llama 3 paper.

<!--
One trillion is 1,000 billion.
-->

---

<!-- _class: compare -->

## Not every LLM needs a data center

### Closed-weight models

- Their parameters are not published.
- They require very expensive infrastructure: highly specialized data centers and expensive GPUs.

### Open-weight models

- Their parameters can be downloaded, and the smaller models run directly on a computer.
- They are increasingly optimized, as are CPUs and GPUs. Some examples for a recent CPU:
- **Gemma 4 E2B** (Google): about 2 billion effective parameters, 30 tokens per second on the CPU of a recent Intel laptop.
- **Qwen3.5 2B** (Alibaba): 2 billion parameters.
- **Ministral 3 3B** (Mistral AI): 3 billion parameters.

<!--
The Gemma speed was measured by Google. The three small models can be downloaded, and are published under the Apache 2.0 license.
-->

---

<!-- _class: section -->

# How is text represented?

A neural network computes with numbers. The text is cut into tokens, and each token becomes a vector.

---

<!-- _class: diagram-slide -->

## A text becomes a list of vectors

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../../docs/images/01-what-is-an-llm/tokens.svg)

1. **Text**: the input, here one word.
2. **Tokens**: the text is cut into pieces taken from a fixed list, the vocabulary.
3. **Numbers**: each token is replaced by its position in this list. The number has no meaning.
4. **Vectors**: each number is replaced by values that represent how the token is used. The values shown are invented.

<!--
The tokens and numbers are real, from the o200k_base vocabulary of OpenAI.
-->

---

<!-- _class: compare -->

## Tokens and embeddings have practical effects

### Tokens

- Parts of words keep the vocabulary limited, and still represent any word.
- In English, 100 tokens are about 75 words.
- Other languages can need more: a 2023 study of the ChatGPT tokenizer measured 1.6 times more for Italian, and 3 times more for Arabic.
- Price and maximum length are counted in tokens.

### Embeddings

- An **embedding** is the vector of a token. Its values are learned during training.
- Tokens used in similar contexts get similar vectors.
- In Llama 3, a vector has 4,096 values in the 8B model, and 16,384 in the 405B model.
- The model also receives the position of each token, because word order changes the meaning.

<!--
Sources: OpenAI for the ratio, Petrov et al. 2023 for the languages. Newer vocabularies can give other ratios.
-->

---

<!-- _class: section -->

# How is the next token computed?

The vectors pass through a stack of layers. The result is converted into probabilities, and one token is chosen.

---

<!-- _class: diagram-slide -->

## The Transformer repeats the same layer

![Tokens become vectors, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-what-is-an-llm/transformer.svg)

1. **Vectors**: one for each token of the text.
2. **Attention**: each vector receives information from the previous tokens.
3. **Feed-forward network**: each vector is then transformed separately.
4. **Repetition**: steps 2 and 3 form one layer. The output of a layer is the input of the next.
5. **Softmax**: the last vector gives one probability for each token of the vocabulary.

<!--
Introduced by researchers at Google in 2017. Each layer has the same structure, but its own parameters.
-->

---

<!-- _class: diagram-slide -->

## Attention links a token to the previous ones

![In the sentence The report is late because it, a strong link goes from it back to report, and weak links go to the other words](../../../docs/images/01-what-is-an-llm/attention.svg)

1. **Current token**: alone, “it” does not say what it refers to.
2. **Strong link**: “report” gets a high weight. Its information is added to the vector of “it”.
3. **Weak links**: the other previous words get low weights. The words after “it” are not used, because the model must predict them.

<!--
Simplified: a layer computes many sets of weights in parallel, called attention heads. Llama 3 8B has 32 per layer, and their role is often difficult to interpret. The words after it are not used, because the model must predict them.
-->

---

## Softmax turns scores into probabilities

The last layer gives one score to each token. The **softmax** function converts these scores into probabilities, and the **temperature** T changes how concentrated they are.

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

| Temperature | “report”, score 3 | “file”, score 2 | “invoice”, score 1 |
| --- | --- | --- | --- |
| 0.5: more stable text | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2: more varied text | 51% | 31% | 19% |

Here, *i* is one token and the sum covers every token *j*. The scores are invented, and the percentages are rounded.

<!--
A low temperature concentrates the probability on the most likely token. A high temperature spreads it.
-->

---

<!-- _class: diagram-slide -->

## The answer is written one token at a time

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-what-is-an-llm/writing-loop.svg)

1. **Text**: the model receives all the text written so far.
2. **Model**: the text passes through all the layers, which give one score per token.
3. **Probabilities**: softmax converts the scores. Here “report” is the most likely. The bars are invented.
4. **Addition**: one token is drawn (**sampling**) and added to the text. The loop starts again until an end token.

<!--
This is autoregressive generation: each output becomes a part of the next input.
-->

---

## This loop explains how LLMs behave

- **The same question can give different answers.** The next token is drawn from probabilities. One different token changes everything that follows.
- **Temperature 0 does not guarantee identical answers.** In one experiment, 1,000 identical requests gave 80 different texts, because the grouping of requests on the server changed the calculations slightly (Thinking Machines Lab, 2025).
- **Writing intermediate steps helps.** A **reasoning model** is trained to write steps before its answer. On the AIME 2024 mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against 12% by GPT-4o.
- **One token at a time does not mean one word of planning.** Anthropic observed a model selecting a rhyme before writing the line that ends with it (2025).

<!--
The o1 and GPT-4o figures come from OpenAI, about its own models.
-->

---

<!-- _class: section -->

# How is an LLM trained?

Pre-training teaches the model to predict text. Post-training turns this predictor into an assistant.

---

<!-- _class: diagram-slide -->

## Training has two stages

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-what-is-an-llm/training.svg)

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: it can continue any text, but does not reliably follow an instruction.
3. **Feedback**: examples of good answers, and rankings of several answers.
4. **Assistant**: it starts from the base model and learns to follow instructions.

<!--
A base model may continue a question with other questions.
-->

---

<!-- _class: compare -->

## Each stage has its own learning signal

### Pre-training

- The model predicts each next token of a real text.
- The **loss** measures the error: it is high when the real token had a low probability.
- **Gradient descent** adjusts the parameters to reduce the loss.
- The text itself gives the correct answer, so nobody labels the data. This is **self-supervised** learning.

### Post-training

- The model first imitates examples of good answers.
- In **RLHF** (reinforcement learning from human feedback), people rank answers. A second model learns their preferences and scores the LLM.
- In 2022, evaluators preferred InstructGPT, with 1.3 billion parameters, to GPT-3, with 175 billion.

<!--
After training the parameters are fixed. A conversation does not change them. The provider may still store it to train a later model: check its terms and your settings.
-->

---

<!-- _class: section -->

# What does the model use to answer?

It uses its parameters, which are fixed after training, and the text of its context window, which changes at each request.

---

<!-- _class: diagram-slide -->

## The context window contains the whole request

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../../docs/images/01-what-is-an-llm/context-window.svg)

1. **Instructions**: written by the developers of the application (**system prompt**).
2. **Earlier messages**: the conversation, sent again each time.
3. **Documents**: files from the user, or results from a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this for each new token.

<!--
The context window is the maximum number of tokens that the model can process at one time, including its answer.
-->

---

## Parameters and context do not have the same role

| | Parameters | Context window |
| --- | --- | --- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

- **Size**: in December 2026, the main OpenAI and Anthropic models accept about 1 million tokens, or about 750,000 English words.
- **Limit**: a long context is not used evenly. In a 2023 test with 20 documents, GPT-3.5 was correct in 76% of cases when the useful document came first, and in 54% when it was in the middle. Recent models may differ.
- **Consequence**: give the model the relevant text, not all the available text.

<!--
Source of the test: Liu et al., 2023.
-->

---

<!-- _class: diagram-slide -->

## The application surrounds the model

![The application surrounds the model and adds memory and tools](../../../docs/images/01-what-is-an-llm/model-and-app.svg)

1. **User**: writes to the application, not directly to the model.
2. **Model**: receives and produces tokens. It keeps nothing between two requests.
3. **Memory**: text saved by the application, and inserted into the context window.
4. **Tools**: the model asks for a search, the application runs it and adds the result to the context.

<!--
ChatGPT is not a model. It is an application that calls a model.
-->

---

<!-- _class: section -->

# What are the limits?

The training objective is to produce likely text. Nothing in it guarantees that the text is true.

---

## Four limits follow from the design

- **Hallucination**: a false statement presented as a fact, such as a reference that does not exist. The text is likely, but not true.
- **Knowledge cutoff**: the parameters contain nothing about events after the training data was collected. Recent information must come from the context.
- **Sycophancy**: a tendency to agree with the user. Training on human preferences can reinforce it. OpenAI withdrew a version of GPT-4o in April 2025 for this reason.
- **Unreliable explanations**: the explanation of an answer is also generated text. Asked how it added 36 and 59, Claude described the method taught at school, but its internal computation was different (Anthropic, 2025).

---

## Accuracy alone hides wrong answers

OpenAI compared two of its models on difficult factual questions (2025). Most tests give no credit for “I don’t know”, so a model that guesses obtains a better score.

| Model | No answer | Correct | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

- By accuracy alone, o4-mini is slightly better. It is also wrong almost three times as often.
- These questions are chosen to be difficult, so the rates do not describe ordinary use.
- **For professional use**: verify figures, references, legal points and recent facts in an independent source.

---

<!-- _class: recap -->

## Key points

- An LLM computes a probability for each possible next token, and writes one token at a time.
- The Transformer combines attention, which links tokens, and feed-forward networks, over many layers.
- Pre-training teaches prediction, and post-training teaches the behavior of an assistant.
- Parameters are fixed after training. Only the context window changes between requests.
- The objective is likely text, not true text, so important facts must be verified.

<!--
Next topic: prompts and context.
-->
