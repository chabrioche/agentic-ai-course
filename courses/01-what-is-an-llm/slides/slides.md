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

<!-- _class: picture books -->

## What you will learn

1. Define an LLM, and place it within AI and its history
2. Describe the path from a text to the next token
3. Distinguish the training of a model from its use
4. Separate the model from the application around it
5. Compare the types of models

---

<!-- _class: section -->

# What is an LLM?

An LLM is a program that writes text by predicting what comes next.

---

## Definition

An LLM (large language model) is a program that predicts the next piece of a text. It learned to do this from very large amounts of text.

- This piece of text is called a **token**. A token is a word or a part of a word.
- An LLM is a function based on **probabilities**. It takes a sequence of tokens, and returns a probability for every token that could come next.
- For example, after “Please find attached the”, the token “report” gets a high probability, and the token “banana” gets a very low one.

<!--
The definition is short, but the rest of the session depends on it.
-->

---

<!-- _class: steps -->

## From one token to a full answer

1. **Read**: the model reads all the text written so far, such as “Please find attached the”.
2. **Choose**: it chooses the next token from the probabilities. Here, it chooses “report”.
3. **Add**: it adds this token to the text, and starts again with “Please find attached the report”.

<!--
An LLM predicts only one token at a time. The same three steps are repeated until the end of the answer.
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

<!-- _class: definition -->

## LLMs and generative AI

**Generative AI** is the part of AI that creates content, such as text, images, sound or video. LLMs are the type of generative AI dedicated to text.

For example, a program that detects spam sorts emails, but it creates nothing: it is not generative AI. An LLM that writes the answer to an email is generative AI.

---

<!-- _class: diagram-slide -->

## Inside a neural network

![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../../docs/images/01-what-is-an-llm/neural-network.svg)

1. **Text**: the tokens enter the network as numbers.
2. **Connections**: each line sends a number to the next layer, and multiplies it by a **weight**.
3. **Neurons**: each neuron adds the numbers that it receives, and sends a result to the next layer.
4. **Next token**: the last layer gives a probability to each possible token. The thick lines contribute the most to “report”.

<!--
The model does not choose one path. It computes all the connections, and some of them count more than others. The diagram is simplified and its values are invented. In the diagrams of a process, yellow enters the model, blue is the model, and gray is what the model or the application produces.
-->

---

## Why “Large” Language Models

“Large” describes two things: the number of parameters and the amount of training data.

- A **parameter** is a number that the model adjusts during training. The weights of the connections are parameters.
- The small network of the previous slide has 60 parameters. An LLM has billions.
- There is no official threshold.

| Example: Llama 3 405B, published in 2024 | |
| :--- | :--- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |

<!--
Source: Llama 3 paper. One trillion is 1,000 billion.
-->

---

<!-- _class: picture night -->

## What LLMs do at work

- In engineering professions, an LLM can write **technical content** from what it learned during training.
- With the right application, it can also use **tools** to check its own work and correct it.
- For example, an LLM writes a small program and its tests. The application runs the tests and sends the errors back to the model, which corrects the program.

---

<!-- _class: diagram-slide -->

## A short history of LLMs

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed outline: expected](../../../docs/images/01-what-is-an-llm/history.svg)

- **1950 to 1997**: first programs, such as ELIZA.
- **2013**: Word2Vec represents the meaning of a word with a vector.
- **2017**: the Transformer processes all the words of a text in parallel.
- **2018 to 2020**: the first LLMs, such as GPT-3.
- **End of 2022**: ChatGPT makes LLMs easy to use in a conversation.
- **2024 to 2026**: models also read images or sound, and reason in steps.

<!--
GPT-3 has 175 billion parameters. The years between 1997 and 2013 are cut, and the dashed box is still to come. ELIZA is a chatbot that follows written rules. LSTM is a network that reads a text word after word. ChatGPT is easy to use thanks to alignment, a training that teaches the model to answer like an assistant. Open-weight models come from many companies, including Mistral AI in Europe.
-->

---

## What is expected in 2027

| Expected in 2027 | Certainty |
| :--- | :--- |
| Models complete longer tasks alone: in July 2027, they succeed half of the time on tasks that take a skilled person 200 hours (METR) | Trend, very uncertain |
| Organizations use small models, made for one task, at least three times more than general-purpose LLMs (Gartner) | Forecast |
| More than 40% of the projects with AI agents are canceled by the end of 2027 (Gartner) | Forecast |
| New data centers start to run, for example those of Anthropic | Announced by a company |
| The rules of the European Union for high-risk uses of AI apply from 2 December 2027 | Law |

<!--
Written in December 2026. Nobody knows exactly what 2027 will bring: a trend or a forecast can be wrong. An agent is a model that uses tools to reach a goal. The date of the European rules was already moved once.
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
- The **maximum length** of a request is counted in tokens, and so is its **price** through an API. The same text can therefore cost more in one language than in another.

<!--
Sources: OpenAI for the ratio, Petrov et al., 2023 for the languages. Newer vocabularies can give other ratios.
-->

---

<!-- _class: diagram-slide -->

## Embeddings

![Map of nine words. The documents report, file and invoice are in one area, the actions send, write and read in another, and the fruits banana, apple and orange in a third. A short line links report and file, and a long dashed line links report and banana](../../../docs/images/01-what-is-an-llm/embeddings.svg)

The vector that represents a token is called an **embedding**. The model learns its values during training.

1. **Close points**: “report” and “file” are used in similar sentences, so their vectors are similar.
2. **Distant points**: “report” and “banana” are rarely used in the same way, so their vectors are different.

<!--
The positions are invented, and the map has only two dimensions. In Llama 3, a vector has 4,096 values in the 8B model and 16,384 in the 405B model. The model also receives the position of each token, because the order of the words changes the meaning of a sentence.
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
2. **Strong link**: the model uses “report” a lot. It adds the information of “report” to “it”.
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

<!-- _class: diagram-slide -->

## Pre-training

![Loop of pre-training. The text Please find attached the enters the model. The model gives only 5% to the token report. The loss compares this answer with the real next token, report. An arrow goes back to the model and adjusts its parameters, so that report gets more than 5% next time](../../../docs/images/01-what-is-an-llm/pre-training-loop.svg)

1. **Text**: the model receives the beginning of a real text.
2. **Prediction**: the model gives a probability to each possible token. Here, “report” gets only 5%.
3. **Error**: the **loss** measures the error. It is high when the real token had a low probability.
4. **Adjustment**: an algorithm called **gradient descent** adjusts the parameters to reduce the loss.

<!--
The real text is "Please find attached the report". The value of 5% is invented. The steps are repeated on very large amounts of text.
-->

---

## Pre-training: the result

- **Nobody has to label the data**, because the correct answer is already in the text: it is the next token. This is called **self-supervised** learning.
- To predict well, the model must learn grammar, facts and patterns of reasoning.
- The result is a **base model**. It continues a text, but it does not reliably follow an instruction.
- For example, a base model that receives a question may continue with other questions, instead of an answer.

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

<!-- _class: diagram-slide -->

## A model without memory

![Two requests of one conversation. In the first request, the model receives: the meeting is on Monday, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: when is the meeting? It answers: on Monday](../../../docs/images/01-what-is-an-llm/no-memory.svg)

The model is **stateless**: it keeps nothing between two requests.

1. **First request**: the model receives the first message, and answers.
2. **Between the requests**: the model keeps nothing, not even its own answer.
3. **Second request**: the application sends the old messages again, with the new question at the end.

<!--
Source: Claude documentation. An application can change its model without changing its interface, so the user does not always know which model answers.
-->

---

<!-- _class: section -->

# Which types of models exist?

We can compare models in two ways: by access to their parameters, and by their level of capability.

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

![Comparison of three tiers. Low-tier: sorts an email, in one step, with low computing power. Mid-tier: fixes a bug in a program, in several steps, with medium computing power. Frontier: builds a whole application, in many steps, with high computing power](../../../docs/images/01-what-is-an-llm/model-tiers.svg)

- **Low-tier**: fast, with little computing power, for simple tasks that do not require much autonomy.
- **Mid-tier**: greater autonomy, for example for the daily tasks of a developer.
- **Frontier**: the most capable and the most autonomous models. They need the most computing power.
- **Autonomy** is the ability to complete a task in many steps without help.

<!--
The number of dots and the length of the bars are only an illustration. Mid-tier models are not always at the top of benchmarks, which are standard tests used to compare models. These tiers are not an official standard, and they depend on the point of view. A frontier model of today can be a mid-tier model next year.
-->

---

<!-- _class: compare -->

## How we pay for computing power

### Through an API

- The provider runs the model, and we pay a **price per token**.
- Closed-weight models always run on the hardware of a provider.
- An open-weight model can also be used this way.

### On our own servers

- We run an open-weight model, so there is no price per token.
- We pay for the **hardware**, the electricity and the people who maintain it, even when nobody uses the model.
- Many low-tier models can run on small-scale hardware. Mid-tier ones need very expensive hardware.

---

## Examples of prices through an API

The tokens that the model writes (output) cost more than the tokens that it reads (input). Prices are from December 2026, in dollars per million tokens ($/Mtk).

| Tier | OpenAI | Anthropic | Input ($/Mtk) | Output ($/Mtk) |
| :--- | :--- | :--- | :---: | :---: |
| Low | GPT-6 Luna | Claude Haiku 5.5 | 0.10$ | 0.50$ |
| Mid | GPT-6.2 Sol | Claude Sonnet 5.6 | 2$ | 10$ |
| Frontier | – | Claude Opus 5.6 | 4$ | 20$ |
| Frontier+ | GPT-6.3 Astra | Claude Fable 5.2 | 8$ | 40$ |

- **Frontier+** is our name for the most powerful frontier models, made for the hardest and longest tasks.
- It depends on the point of view: Claude Opus and Claude Fable can also share one tier.

<!--
OpenAI has no general model at the price of the Frontier line, so its cell is empty. When both providers have a model in a tier, their prices are the same. The higher the tier, the higher the price, because the model needs more computing power. Some models cost more for very long requests.
Sources: price pages of OpenAI and Anthropic, checked on 2026-12-28.
-->

---

<!-- _class: recap -->

## Key points

- An LLM gives a probability to each possible next token, and writes one token at a time.
- The layers of the Transformer combine the vectors of the text with attention.
- Pre-training teaches the model to predict text. Post-training makes it an assistant.
- After training, the parameters are fixed. Memory and tools come from the application.
- Open-weight models can be downloaded. A higher tier brings more autonomy, but needs more computing power.

<!--
Next lesson: how do you characterize an LLM? It explains the context window and the limits of LLMs.
-->
