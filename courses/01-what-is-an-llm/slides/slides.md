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
The session follows the path of a text through the model: representation, computation, training. It then presents the application around the model, and the types of models.
-->

---

<!-- _class: section -->

# What is an LLM?

---

## Definition

An LLM (large language model) is a program that predicts the next piece of a text. It learned to do this from very large amounts of text.

- A **token** is a unit of text, such as a word or a part of a word.
- An LLM is a function based on **probabilities**: it takes a sequence of tokens, and returns a probability for every token that could come next.
- For example, after “Please find attached the”, the token “report” gets a high probability, and the token “banana” gets a very low one.
- To write a full answer, the model applies this function again and again.

<!--
The definition is short, but the rest of the session depends on it.
-->

---

<!-- _class: diagram-slide -->

## Where LLMs fit within AI

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-what-is-an-llm/ai-family.svg)

- **Artificial intelligence**: any program that performs a task associated with human intelligence.
- **Machine learning**: the program learns from data, instead of following rules written by hand.
- **Deep learning**: machine learning with neural networks that have many layers.
- **LLM**: a deep network trained on very large amounts of text.

<!--
Go from the outside to the inside. The example of each field is on the right.
-->

---

<!-- _class: diagram-slide -->

## Inside a neural network

![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../../docs/images/01-what-is-an-llm/neural-network.svg)

1. **Text**: the tokens enter the network as numbers.
2. **Connections**: each line sends a number to the next layer, and multiplies it by a **weight**.
3. **Neurons**: each neuron adds the numbers that it receives, and sends a result to the next layer.
4. **Next token**: the last layer gives a probability to each possible token. The thick lines contribute the most to “report”.

<!--
The model does not choose one path. It computes all the connections, and some of them count more than others. The diagram is simplified and its values are invented. In the diagrams of a process, blue enters the model, yellow is the model, and green is what the model or the application produces.
-->

---

## Why “Large” Language Models

A **parameter** is a number that the model adjusts during training. The weights of the connections are parameters. The small network of the previous slide has 60 of them, and an LLM has billions.

“Large” describes this number of parameters, and also the amount of training data. There is no official threshold.

| Example: Llama 3 405B, published in 2024 | |
| :--- | :--- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |

<!--
Source: Llama 3 paper. One trillion is 1,000 billion.
-->

---

<!-- _class: section -->

# How is text represented?

A neural network computes with numbers, so it cannot read text directly. The text is cut into tokens, and each token becomes a list of numbers.

---

<!-- _class: diagram-slide -->

## From text to numbers

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../../docs/images/01-what-is-an-llm/tokens.svg)

1. **Text**: the input, here the word “unbelievable”.
2. **Tokens**: the text is cut into pieces. This word gives three tokens.
3. **Numbers**: each token is replaced by its position in a fixed list. This number has no meaning in itself.
4. **Vectors**: each number is replaced by a **vector**, which is a list of numbers. The model computes with these vectors.

<!--
The tokens and numbers are real, from the o200k_base vocabulary of OpenAI. The values of the vectors are invented.
-->

---

## Tokenization

**Tokenization** is the step that cuts the text into tokens. The model uses a fixed list of tokens, called the **vocabulary**.

- This list contains whole words, but also parts of words. The model can therefore represent any word, even a word that it has never seen.
- In English, 100 tokens are about 75 words. This ratio changes with the vocabulary and with the language.
- For example, a 2023 study measured the tokens used by ChatGPT and GPT-4 for the same text. Italian needed about 1.6 times more tokens than English, and Arabic 3 times more.
- The **price** and the **maximum length** of a request are both counted in tokens. The same text can therefore cost more in one language than in another.

<!--
Sources: OpenAI for the ratio, Petrov et al., 2023 for the languages. Newer vocabularies can give other ratios.
-->

---

## Embeddings

The vector that represents a token is called an **embedding**. The model learns its values during training.

- Tokens used in similar contexts get similar vectors.
- For example, in Llama 3, this vector has 4,096 values in the 8B model, and 16,384 in the 405B model.
- The model also receives the **position** of each token, because the order of the words changes the meaning of a sentence.

<!--
Source: Llama 3 paper.
-->

---

<!-- _class: section -->

# How does the model compute the next token?

The vectors pass through many layers, which combine the information of the text. The last layer gives a probability to each possible token.

---

<!-- _class: diagram-slide -->

## The Transformer architecture

![Tokens become vectors, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-what-is-an-llm/transformer.svg)

1. **Vectors**: one vector for each token of the text.
2. **Attention**: each vector receives information from the previous tokens.
3. **Feed-forward network**: each vector is transformed separately.
4. **Repetition**: steps 2 and 3 form one layer. The model repeats this layer many times.
5. **Softmax**: the last vector is converted into one probability for each token of the vocabulary.

<!--
Introduced by researchers at Google in 2017. Each layer has the same structure, but its own parameters.
-->

---

<!-- _class: diagram-slide -->

## Attention

![In the sentence The report is late because it, a strong link goes from it back to report, and weak links go to the other words](../../../docs/images/01-what-is-an-llm/attention.svg)

**Attention** computes, for each token, how much the model should use each of the previous tokens.

1. **The current token**: the model processes “it”. Alone, this word does not say what it refers to.
2. **Strong link**: the model uses “report” a lot. The information of “report” is added to the vector of “it”.
3. **Weak links**: the model uses the other previous words very little.

<!--
Simplified: a layer computes many sets of links at the same time, called attention heads. Llama 3 8B has 32 per layer, and their role is often difficult to interpret. The words after it are not used, because the model must predict them.
-->

---

## From scores to probabilities

The last layer gives one score to each token of the vocabulary. The **softmax** function converts these scores into probabilities. The **temperature** (T) changes the difference between high and low probabilities.

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

| Temperature | “report”, score 3 | “file”, score 2 | “invoice”, score 1 |
| :--- | :---: | :---: | :---: |
| 0.5: more stable answers | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2: more varied answers | 51% | 31% | 19% |

Here, *i* is one token and the sum covers every token *j*. Scores are invented, percentages are rounded.

<!--
A low temperature favors the most likely token. A high temperature gives more chances to the other tokens.
-->

---

<!-- _class: diagram-slide -->

## Generation

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-what-is-an-llm/writing-loop.svg)

1. **Text**: the model receives all the text written so far.
2. **Model**: the layers compute one score for each token of the vocabulary.
3. **Probabilities**: softmax converts the scores. Here, “report” is the most likely token.
4. **Addition**: the model draws one token (**sampling**) and adds it to the text. The loop starts again, until a special end token.

<!--
This is autoregressive generation: each output becomes a part of the next input.
-->

---

## What this changes in practice

- **The output varies.** The model draws each token, so the same question can receive different answers.
- **A temperature of 0 does not guarantee identical answers.** In one experiment, 1,000 identical requests gave 80 different texts. The server grouped the requests in different ways, and this changed the calculations slightly (Thinking Machines Lab, 2025).
- **Intermediate steps help.** A **reasoning model** is trained to write intermediate steps before its answer. On the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against 12% by GPT-4o.
- **The model can prepare the next words.** Anthropic observed one of its models choosing a rhyme before it wrote the line that ends with this rhyme (2025).

<!--
The o1 and GPT-4o figures come from OpenAI, about its own models.
-->

---

<!-- _class: section -->

# How is an LLM trained?

Training has two stages. Pre-training teaches the model to predict text, and post-training turns this model into an assistant.

---

<!-- _class: diagram-slide -->

## The two stages of training

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-what-is-an-llm/training.svg)

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: the result of pre-training. It can continue any text.
3. **Feedback**: examples of good answers, and rankings of several answers to the same question.
4. **Assistant**: the result of post-training. It can follow instructions.

<!--
A base model may continue a question with other questions.
-->

---

## Pre-training

The model reads real text and predicts each next token. Three steps are repeated on very large amounts of text:

1. The model gives a probability to each possible token.
2. The **loss** measures the error. It is high when the real token had a low probability.
3. An algorithm called **gradient descent** adjusts the parameters to reduce the loss.

Nobody has to label the data, because the correct answer is already in the text: it is the next token. This is called **self-supervised** learning.

The result is a **base model**. It continues a text, but it does not reliably follow an instruction. For example, a base model that receives a question may continue with other questions, instead of an answer.

<!--
To predict well, the model must learn grammar, facts and patterns of reasoning.
-->

---

## Post-training

Post-training teaches the model to behave like an assistant. The model learns from examples of good answers, and from feedback that shows which answers are better.

A well-known method is **RLHF** (reinforcement learning from human feedback):

1. People rank several answers to the same question.
2. A second model learns to predict these rankings.
3. The LLM is trained to write answers that this second model ranks highly.

For example, in 2022, people preferred the answers of InstructGPT, with 1.3 billion parameters, to those of GPT-3, with 175 billion. The smaller model was better because of its post-training.

<!--
Source: Ouyang et al., 2022.
-->

---

<!-- _class: picture night -->

## After training

- After training, the parameters are **fixed**.
- Using the model is called **inference**, and it does not change the parameters.
- A conversation therefore teaches nothing to the model.
- However, a provider may still store conversations, and use them to train a later model. This depends on its terms and on our settings.

---

<!-- _class: section -->

# What is the difference between a model and an application?

A model only reads and writes tokens. An application calls the model, and adds the functions that we use every day.

---

<!-- _class: diagram-slide -->

## The role of each part

![The application surrounds the model and adds memory and tools](../../../docs/images/01-what-is-an-llm/model-and-app.svg)

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens. It does nothing else.
3. **Memory**: text saved by the application, which adds it to the text sent to the model when it is useful.
4. **Tools**: functions run by the application, such as a web search. The model asks for a tool, and the application adds the result to the text.

<!--
ChatGPT is not a model. It is an application that calls a model.
-->

---

<!-- _class: picture question -->

## A model without memory

- The model is **stateless**: it keeps nothing between two requests.
- This is why the application usually sends the whole conversation again each time.
- An application can change its model without changing its interface. The user does not always know which model answers.

<!--
Source: Claude documentation.
-->

---

<!-- _class: section -->

# Which types of models exist?

We can compare models in two ways: by access to their parameters, and by their level of capability and price.

---

<!-- _class: compare -->

## Closed- and open-weight models

### Closed-weight models

- The parameters stay with the provider.
- We can only use the model through an application or an **API**, a service that our programs can call.
- The model runs on the hardware of the provider.
- The best-known models are closed-weight, such as GPT from OpenAI and Claude from Anthropic.

### Open-weight models

- We can download the parameters, and run the model on our own hardware.
- We can continue the training on our own data. This is called **fine-tuning**.
- The original training data is not always provided.
- They are less well-known to the general public, but increasingly used in development and automation.

---

<!-- _class: diagram-slide -->

## Closed- and open-weight models: examples of providers

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../../docs/images/01-what-is-an-llm/open-and-closed.svg)

- **License**: each open-weight model has its own license, and some licenses limit commercial use. Read it before you use a model in a company.
- **Size**: open-weight does not mean small. Gemma 4 E2B can run on a laptop, but DeepSeek-V4-Pro has 1.6 trillion parameters and needs very expensive hardware.

<!--
Examples of providers by their main language models, in December 2026. This classification can change with each new model. Models, CPUs and GPUs are increasingly optimized, so running a model ourselves becomes easier.
-->

---

<!-- _class: diagram-slide -->

## Low-tier, mid-tier and frontier models

![Comparison of three tiers. Low-tier: sorts an email, in one step, for 0.10$. Mid-tier: fixes a bug in a program, in several steps, for 2$. Frontier: builds a whole application, in many steps, for 8$](../../../docs/images/01-what-is-an-llm/model-tiers.svg)

- **Low-tier**: fast and inexpensive, for simple tasks that do not require much autonomy.
- **Mid-tier**: greater autonomy, for example for the daily tasks of a developer.
- **Frontier**: the most capable, the most autonomous and the most expensive models.
- **Autonomy** is the ability to complete a task in many steps without help. The number of dots is only an illustration.

<!--
Mid-tier models are not always at the top of benchmarks, which are standard tests used to compare models. Many low-tier open-weight models can run on small-scale hardware. Mid-tier ones need very expensive hardware.
-->

---

## Examples of models and prices

API use is billed by the number of tokens. The tokens that the model writes (output) cost more than the tokens that it reads (input). Prices are in dollars per million tokens ($/Mtk).

| Tier | OpenAI | Anthropic | Input ($/Mtk) | Output ($/Mtk) |
| :--- | :--- | :--- | :---: | :---: |
| Low | GPT-6 Luna | Claude Haiku 5.5 | 0.10$ | 0.50$ |
| Mid | GPT-6.2 Sol | Claude Sonnet 5.6 | 2$ | 10$ |
| Frontier | GPT-6.3 Astra | Claude Fable 5.2 | 8$ | 40$ |

- In December 2026, the prices of the two providers are the same.
- These tiers are not an official standard. Some models are between two tiers, and a frontier model of today can be a mid-tier model next year.

<!--
Sources: price pages of OpenAI and Anthropic, checked on 2026-12-25.
-->

---

<!-- _class: recap -->

## Key points

- An LLM gives a probability to each possible next token, and writes one token at a time.
- The layers of the Transformer combine the vectors of the text with attention.
- Pre-training teaches the model to predict text. Post-training makes it an assistant.
- After training, the parameters are fixed. Memory and tools come from the application.
- Open-weight models can be downloaded. A higher tier brings more autonomy at a higher price.

<!--
Next lesson: how do you characterize an LLM? It explains the context window and the limits of LLMs.
-->
