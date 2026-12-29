---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is an LLM?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is an LLM?

What is a large language model, and how does it work?

Pierre Chabriel

<!--
The session follows the path of a text through the model: representation, computation, training. It then presents the application around the model, the computing power that a model needs, and the types of models.
-->

---

<!-- _class: picture books -->

## What you will learn

1. Define an LLM, and place it within AI and its history
2. Describe the path from a text to the next token
3. Distinguish the training of a model from its use
4. Separate the model from the application around it
5. Explain why an LLM needs a GPU and a lot of memory
6. Compare the types of models

---

<!-- _class: section -->

# What is an LLM?

An LLM is a program that writes text by predicting what comes next.

---

## Definition

An LLM (large language model) is a program that predicts the next piece of a text.

- This piece is called a **token**: a word or a part of a word.
- The model gives a **probability** to every possible token.
- After “Please find attached the”, “report” is likely, “banana” is not.

<!--
It learned to do this from very large amounts of text. An LLM is a function: it takes a sequence of tokens, and returns a probability for every token that could come next. The definition is short, but the rest of the session depends on it.
-->

---

<!-- _class: steps -->

## From one token to a full answer

1. **Read** all the text: “Please find attached the”
2. **Choose** the next token: “report”
3. **Add** it to the text, then start again

<!--
An LLM predicts only one token at a time. The same three steps are repeated until the end of the answer.
-->

---

<!-- _class: diagram-slide -->

## Where LLMs fit within AI

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-what-is-an-llm/ai-family.svg)

- **Machine learning** learns from data, not from written rules.
- **Deep learning** uses neural networks with many layers.

<!--
Artificial intelligence is any program that performs a task associated with human intelligence. An LLM is a deep network trained on very large amounts of text. Go from the outside to the inside. The example of each field is on the right.
-->

---

## How a program learns from data

| Method | What the program receives |
| :--- | :--- |
| **Supervised** | Examples with the correct answer |
| **Unsupervised** | Data without labels, to find groups |
| **Self-supervised** | Data that contains its own answer |
| **Reinforcement** | A reward or a penalty |

<!--
Examples: emails marked spam or normal; groups of customers with similar purchases; a text, where the answer is the next token; a program that learns to win a game. The correct answer of an example is called a label. The training of an LLM combines several of them: self-supervised learning first, then examples of good answers, and often reinforcement learning.
-->

---

<!-- _class: definition -->

## LLMs and generative AI

**Generative AI** creates content: text, images, sound or video. LLMs are the type dedicated to text.

A spam filter creates nothing, so it is not generative AI.

<!--
A program that detects spam sorts emails. An LLM that writes the answer to an email is generative AI. An LLM is also a foundation model: a large model trained on general data, which can be the base of many applications. Images are often created by a diffusion model, which starts from random noise and removes a part of it at each step.
-->

---

<!-- _class: compare -->

## Narrow AI and general AI

### Narrow AI

It does **one type of task**, such as playing chess.

### General AI (AGI)

The idea of a system that does **most intellectual tasks** as well as a person.

<!--
An LLM is between the two: it works on many subjects, but it still fails on tasks that are simple for a person. Researchers do not agree on one definition of AGI, so they do not agree on how close we are (Morris et al., 2023). When a company announces AGI, look at its definition first.
-->

---

<!-- _class: diagram-slide -->

## Inside a neural network

![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../../docs/images/01-what-is-an-llm/neural-network.svg)

1. **Text**: tokens enter as numbers.
2. **Connections**: each one has a **weight**.
3. **Neurons**: they add what they receive.
4. **Next token**: one probability each.

<!--
Each line sends a number to the next layer, and multiplies it by its weight. Each neuron adds the numbers that it receives, and sends a result to the next layer. The thick lines contribute the most to "report". The model does not choose one path. It computes all the connections, and some of them count more than others. The diagram is simplified and its values are invented. In the diagrams of a process, yellow enters the model, blue is the model, and gray is what the model or the application produces.
-->

---

## Why “Large” Language Models

“Large” describes the number of parameters and the amount of training data.

| Example: Llama 3 405B, published in 2024 | |
| :--- | :--- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |

A **parameter** is a number that the model adjusts during training.

<!--
The weights of the connections are parameters. The small network of the previous slide has 60 parameters. There is no official threshold. Source: Llama 3 paper. One trillion is 1,000 billion.
-->

---

<!-- _class: picture night -->

## What LLMs do at work

- An LLM can write **technical content**.
- With an application, it can use **tools** to check its work.
- For example, it writes a program, reads the errors of the tests, then corrects it.

<!--
In engineering professions, the model writes from what it learned during training. The application runs the tests and sends the errors back to the model.
-->

---

## When another type of AI is better

| Task | Type of AI often used |
| :--- | :--- |
| Find an unusual payment | Machine learning |
| Predict when a machine will fail | Machine learning |
| Recognize a defect on a photo | Neural network for images |
| Summarize the reports of the technicians | LLM |

<!--
Many uses of AI in companies existed before LLMs. For numbers in a table, a small machine learning model is often faster and cheaper than an LLM, and easier to test. We can combine them: one model detects the problem, and an LLM writes the message to the technician.
-->

---

## A short history of AI

| Date | What happened |
| :--- | :--- |
| 1950 | Alan Turing asks if a machine can think |
| 1955 | First use of the term “artificial intelligence” |
| 1958 | The perceptron, an early neural network |
| 1997 | Deep Blue beats the chess champion |
| 2012 | AlexNet: deep learning classifies photos |
| 2016 | AlphaGo beats the Go champion |

<!--
Two ideas alternate: write the rules by hand, or learn from data. The term comes from the proposal of John McCarthy and three other researchers for the summer project at Dartmouth College, in 1956. The perceptron is by Frank Rosenblatt. In 1969, a book by Minsky and Papert criticizes it, and interest in neural networks falls. Deep Blue, by IBM, does not learn: it calculates 200 million positions per second. AlphaGo learned from human games, then by playing against itself. In 2012, two things had changed: more data, and GPUs.
-->

---

<!-- _class: diagram-slide -->

## A short history of LLMs

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed outline: expected](../../../docs/images/01-what-is-an-llm/history.svg)

- **2017**: the Transformer reads all the words in parallel.
- **End of 2022**: ChatGPT opens LLMs to everyone.

<!--
1950 to 1997: first programs, such as ELIZA. 2013: Word2Vec represents the meaning of a word with a vector. 2018 to 2020: the first LLMs, such as GPT-3. 2024 to 2026: models also read images or sound, and reason in steps. GPT-3 has 175 billion parameters. BERT predicts hidden words, so it analyzes texts but does not write answers. The years between 1997 and 2013 are cut, and the dashed box is still to come. ELIZA is a chatbot that follows written rules. LSTM is a network that reads a text word after word. ChatGPT is easy to use thanks to alignment, a training that teaches the model to answer like an assistant. Open-weight models come from many companies, including Mistral AI in Europe.
-->

---

## What is expected in 2027

| Expected in 2027 | Certainty |
| :--- | :--- |
| Models complete longer tasks alone (METR) | Trend, very uncertain |
| Small models for one task are used more (Gartner) | Forecast |
| Over 40% of AI agent projects are canceled (Gartner) | Forecast |
| New data centers start to run | Announced |
| European rules for high-risk uses apply | Law |

<!--
METR: in July 2027, models succeed half of the time on tasks that take a skilled person 200 hours. Gartner: organizations use small models at least three times more than general-purpose LLMs. The data centers are for example those of Anthropic. The European rules apply from 2 December 2027. Written in December 2026. Nobody knows exactly what 2027 will bring: a trend or a forecast can be wrong. An agent is a model that uses tools to reach a goal. The date of the European rules was already moved once.
-->

---

<!-- _class: section -->

# How is text represented?

The text is cut into tokens, and each token becomes a list of numbers.

---

<!-- _class: diagram-slide -->

## From text to numbers

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../../docs/images/01-what-is-an-llm/tokens.svg)

1. **Text**: one word.
2. **Tokens**: three pieces.
3. **Numbers**: positions in a fixed list.
4. **Vectors**: lists of numbers.

<!--
Each token is replaced by its position in a fixed list. This number has no meaning in itself. It is then replaced by a vector, and the model computes with these vectors. The tokens and numbers are real, from the o200k_base vocabulary of OpenAI. The values of the vectors are invented.
-->

---

## Tokenization

**Tokenization** cuts the text into tokens, from a fixed list called the **vocabulary**.

- In English, 100 tokens are about 75 words.
- Italian needs about 1.6 times more tokens, and Arabic 3 times more.
- Tokens decide the **maximum length** and the **price** of a request.

<!--
The list contains whole words, but also parts of words, so the model can represent any word. The comparison of languages is from a 2023 study of ChatGPT and GPT-4, against English. The price is the price through an API: the same text can cost more in one language than in another. Sources: OpenAI for the ratio, Petrov et al., 2023 for the languages. Newer vocabularies can give other ratios.
-->

---

<!-- _class: diagram-slide -->

## Embeddings

![Map of nine words. The documents report, file and invoice are in one area, the actions send, write and read in another, and the fruits banana, apple and orange in a third. A short line links report and file, and a long dashed line links report and banana](../../../docs/images/01-what-is-an-llm/embeddings.svg)

An **embedding** is the vector of a token. Tokens used in similar sentences get similar vectors.

<!--
The model learns the values during training. 1. Close points: "report" and "file" are used in similar sentences. 2. Distant points: "report" and "banana" are rarely used in the same way. The positions are invented, and the map has only two dimensions. In Llama 3, a vector has 4,096 values in the 8B model and 16,384 in the 405B model. The model also receives the position of each token, because the order of the words changes the meaning of a sentence.
-->

---

<!-- _class: section -->

# How does the model compute the next token?

Many layers combine the information of the text. The last one gives a probability to each possible token.

---

<!-- _class: diagram-slide -->

## The Transformer architecture

![Tokens become vectors, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-what-is-an-llm/transformer.svg)

1. **Vectors**: one per token.
2. **Attention**: tokens share information.
3. **Feed-forward**: each token alone.
4. **Repetition**: many layers.
5. **Softmax**: the final probabilities.

<!--
In attention, each vector receives information from the previous tokens. The feed-forward network transforms each vector separately. Steps 2 and 3 form one layer. Softmax converts the last vector into one probability for each token of the vocabulary. Introduced by researchers at Google in 2017. Each layer has the same structure, but its own parameters.
-->

---

<!-- _class: diagram-slide -->

## Attention

![In the sentence The report is late because it, a strong link goes from it back to report, and weak links go to the other words](../../../docs/images/01-what-is-an-llm/attention.svg)

**Attention** computes how much each token should use the previous ones. Here, “it” uses “report” a lot.

<!--
1. The model processes "it". Alone, this word does not say what it refers to. 2. Strong link: the model adds the information of "report" to "it". 3. Weak links: it uses the other previous words very little. Simplified: a layer computes many sets of links at the same time, called attention heads. Llama 3 8B has 32 per layer, and their role is often difficult to interpret. The words after it are not used, because the model must predict them.
-->

---

## From scores to probabilities

**Softmax** converts the scores of the tokens into probabilities. The **temperature** (T) changes the differences.

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

| Temperature | “report”, score 3 | “file”, score 2 | “invoice”, score 1 |
| :--- | :---: | :---: | :---: |
| 0.5: more stable answers | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2: more varied answers | 51% | 31% | 19% |

<!--
The last layer gives one score to each token of the vocabulary. In the formula, i is one token and the sum covers every token j. The scores are invented, and the percentages are rounded. A low temperature favors the most likely token. A high temperature gives more chances to the other tokens.
-->

---

<!-- _class: diagram-slide -->

## Generation

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-what-is-an-llm/writing-loop.svg)

1. **Text**: all the text so far.
2. **Model**: one score per token.
3. **Probabilities**: “report” is first.
4. **Addition**: one token is drawn, then added.

<!--
Softmax converts the scores into probabilities. Drawing a token is called sampling. The loop starts again, until a special end token. This is autoregressive generation: each output becomes a part of the next input.
-->

---

## What this changes in practice

- **The output varies**: the same question can receive different answers.
- **Temperature 0 is not a guarantee** of identical answers.
- **Intermediate steps help**: a **reasoning model** writes them first.

<!--
The model draws each token. At temperature 0, 1,000 identical requests gave 80 different texts in one experiment: the server grouped the requests in different ways, and this changed the calculations slightly (Thinking Machines Lab, 2025). On the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against 12% by GPT-4o. A model can also prepare the next words: Anthropic observed one of its models choosing a rhyme before it wrote the line that ends with this rhyme (2025). The o1 and GPT-4o figures come from OpenAI, about its own models.
-->

---

<!-- _class: section -->

# How is an LLM trained?

Pre-training teaches the model to predict text. Post-training turns it into an assistant.

---

<!-- _class: diagram-slide -->

## The two stages of training

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-what-is-an-llm/training.svg)

1. **Raw text**: web, books and code.
2. **Base model**: it continues a text.
3. **Feedback**: good answers, rankings.
4. **Assistant**: it follows instructions.

<!--
The feedback is made of examples of good answers, and rankings of several answers to the same question. A base model may continue a question with other questions.
-->

---

<!-- _class: diagram-slide -->

## Pre-training

![Loop of pre-training. The text Please find attached the enters the model. The model gives only 5% to the token report. The loss compares this answer with the real next token, report. An arrow goes back to the model and adjusts its parameters, so that report gets more than 5% next time](../../../docs/images/01-what-is-an-llm/pre-training-loop.svg)

1. **Text**: the beginning of a real text.
2. **Prediction**: “report” gets only 5%.
3. **Error**: measured by the **loss**.
4. **Adjustment**: by **gradient descent**.

<!--
The loss is high when the real token had a low probability. Gradient descent is an algorithm that adjusts the parameters to reduce the loss. The real text is "Please find attached the report". The value of 5% is invented. The steps are repeated on very large amounts of text.
-->

---

## Pre-training: the result

- **Nobody labels the data**: the correct answer is the next token.
- The model learns grammar, facts and patterns of reasoning.
- The result is a **base model**: it continues a text, but does not reliably follow instructions.

<!--
Learning without labels is called self-supervised learning. A base model that receives a question may continue with other questions, instead of an answer.
-->

---

<!-- _class: steps -->

## Post-training

1. **Rank**: people rank several answers
2. **Predict**: a second model learns these rankings
3. **Train**: the LLM learns to write answers that rank highly

<!--
Post-training teaches the model to behave like an assistant, from examples of good answers and from feedback. This method is RLHF (reinforcement learning from human feedback). For example, in 2022, people preferred the answers of InstructGPT, with 1.3 billion parameters, to those of GPT-3, with 175 billion. Source: Ouyang et al., 2022.
-->

---

<!-- _class: picture night -->

## After training

- The parameters are **fixed**.
- Using the model is called **inference**.
- A conversation teaches nothing to the model.

<!--
Inference does not change the parameters. However, a provider may still store conversations, and use them to train a later model. This depends on its terms and on our settings.
-->

---

<!-- _class: section -->

# What is the difference between a model and an application?

A model only reads and writes tokens. An application calls it, and adds the rest.

---

<!-- _class: diagram-slide -->

## The role of each part

![The application surrounds the model and adds memory and tools](../../../docs/images/01-what-is-an-llm/model-and-app.svg)

1. **User**: writes to the application.
2. **Model**: reads and writes tokens.
3. **Memory**: text saved for later.
4. **Tools**: functions, such as a web search.

<!--
The application adds the memory to the text sent to the model when it is useful. The model asks for a tool, the application runs it and adds the result to the text. ChatGPT is not a model. It is an application that calls a model.
-->

---

<!-- _class: diagram-slide -->

## A model without memory

![Two requests of one conversation. In the first request, the model receives: the meeting is on Monday, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: when is the meeting? It answers: on Monday](../../../docs/images/01-what-is-an-llm/no-memory.svg)

The model is **stateless**: it keeps nothing between two requests. The application sends the old messages again.

<!--
1. First request: the model receives the first message, and answers. 2. Between the requests: it keeps nothing, not even its own answer. 3. Second request: the application sends the old messages, with the new question at the end. Source: Claude documentation. An application can change its model without changing its interface, so the user does not always know which model answers.
-->

---

<!-- _class: section -->

# Why does an LLM need so much computing power?

It does billions of calculations for each token, with billions of parameters.

---

<!-- _class: diagram-slide -->

## CPU and GPU

![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../../docs/images/01-what-is-an-llm/cpu-and-gpu.svg)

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

## The memory that a model needs

| Model | Parameters | In 16 bits | In 4 bits | On a PC with 16 GB |
| :--- | :---: | :---: | :---: | :--- |
| Qwen2.5 1.5B | 1.5 billion | 3 GB | 1 GB | Yes |
| Llama 3.1 8B | 8 billion | 16 GB | 4 GB | Only in 4 bits |
| Llama 3.1 70B | 70 billion | 140 GB | 35 GB | No |
| Llama 3.1 405B | 405 billion | 810 GB | 203 GB | No |

**Quantization** stores each parameter with fewer bits. The model is smaller, but it can lose some quality.

<!--
Before the first token, all the parameters must be loaded in memory. Memory = number of parameters × size of one parameter. 16 bits are 2 bytes, and 4 bits are 0.5 byte. The real need is higher, because the model also stores calculations about the text of the conversation, and the system uses memory too. Sources: Hugging Face and Ollama.
-->

---

<!-- _class: diagram-slide -->

## Why it is difficult on a PC

![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../../docs/images/01-what-is-an-llm/memory-speed.svg)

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

# Which types of models exist?

We can compare them by access to their parameters, and by their level of capability.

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

## Closed- and open-weight models: examples of providers

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../../docs/images/01-what-is-an-llm/open-and-closed.svg)

- Each open-weight model has its own **license**.
- Open-weight does not mean small.

<!--
Some licenses limit commercial use: read the license before you use a model in a company. Gemma 4 E2B can run on a laptop, but DeepSeek-V4-Pro has 1.6 trillion parameters and needs very expensive hardware. Examples of providers by their main language models, in December 2026. This classification can change with each new model. Models, CPUs and GPUs are increasingly optimized, so running a model ourselves becomes easier.
-->

---

<!-- _class: diagram-slide -->

## Low-tier, mid-tier and frontier models

![Comparison of three tiers. Low-tier: sorts an email, in one step, with low computing power. Mid-tier: fixes a bug in a program, in several steps, with medium computing power. Frontier: builds a whole application, in many steps, with high computing power](../../../docs/images/01-what-is-an-llm/model-tiers.svg)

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

<!-- _class: recap -->

## Key points

- An LLM writes one token at a time, from probabilities.
- Attention combines the information of the text.
- Pre-training predicts text. Post-training makes an assistant.
- Memory and tools come from the application.
- A GPU does many calculations at the same time, with a fast memory.
- A higher tier brings more autonomy, but needs more computing power.

<!--
Next lesson: how do you characterize an LLM? It explains the context window and the limits of LLMs.
-->
