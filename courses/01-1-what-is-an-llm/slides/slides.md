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
The session follows the path of a text through the model: representation, computation, training. It ends with the history of LLMs. The next session presents the application around the model, where a model can run, and how to choose one.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Define an LLM
2. Explain how a text becomes numbers
3. Describe the path from these numbers to the next token
4. Distinguish the training of a model from its use
5. Know the main steps in the history of LLMs

---

<!-- _class: section -->

# What is an LLM?

An LLM is a program that writes text by predicting what comes next.

---

## Definition

An LLM (large language model) is a program that predicts the next piece of a text.

- This piece is called a **token**: a word or a part of a word.
- The model gives a **probability** to every possible token.
- After “The filter removes the”, “noise” is likely, “banana” is not.

<!--
It learned to do this from very large amounts of text. An LLM is a function: it takes a sequence of tokens, and returns a probability for every token that could come next. Many examples come from signal processing. A signal is a quantity that changes over time, such as a sound or the vibration of a machine. Noise is the part of a signal that we do not want. A filter keeps a part of a signal, and reduces the rest. The definition is short, but the rest of the session depends on it.
-->

---

<!-- _class: steps -->

## From one token to a full answer

1. **Read** all the text: “The filter removes the”
2. **Choose** the next token: “noise”
3. **Add** it to the text, then start again

<!--
An LLM predicts only one token at a time. The same three steps are repeated until the end of the answer.
-->

---

<!-- _class: section -->

# How is text represented?

The text is cut into tokens, and each token becomes a list of numbers.

---

<!-- _class: diagram-slide -->

## From text to numbers

![The word demodulation is cut into three tokens: dem, od and ulation. Each token becomes a number, then a vector](../../../docs/images/01-1-what-is-an-llm/tokens.svg)

**Figure.** From a word to vectors. Read from top to bottom: each line shows the same word in a new form.

<!--
Text: one word. Tokens: three pieces. Numbers: positions in a fixed list. Vectors: lists of numbers. Demodulation is the recovery of a message from a radio signal. Each token is replaced by its position in a fixed list. This number has no meaning in itself. It is then replaced by a vector, and the model computes with these vectors. The tokens and numbers are real, from the o200k_base vocabulary of OpenAI. The values of the vectors are invented.
-->

---

<!-- _class: diagram-slide -->

## Embeddings

![Map of nine words. The parts of a signal noise, echo and peak are in one area, the actions filter, record and measure in another, and the fruits banana, apple and orange in a third. A short line links noise and echo, and a long dashed line links noise and banana](../../../docs/images/01-1-what-is-an-llm/embeddings.svg)

**Figure.** Each point is the vector of one word. Two points are close when the words have close meanings.

<!--
An embedding is the vector of a token. Tokens used in similar sentences get similar vectors. The model learns the values during training. 1. Close points: "noise" and "echo" are used in similar sentences. 2. Distant points: "noise" and "banana" are rarely used in the same way. The positions are invented, and the map has only two dimensions. In Llama 3, a vector has 4,096 values in the 8B model and 16,384 in the 405B model. The model also receives the position of each token, because the order of the words changes the meaning of a sentence.
-->

---

<!-- _class: section -->

# How does the model compute the next token?

Many layers combine the information of the text. The last one gives a probability to each possible token.

---

<!-- _class: diagram-slide -->

## Inside a neural network

![A small neural network. The words "The filter removes the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: noise 67%, echo 24%, peak 9%. Thick lines show the strongest connections](../../../docs/images/01-1-what-is-an-llm/neural-network.svg)

**Figure.** A small neural network that predicts the next token. Read from left to right: each circle in the middle is a neuron, and each line is a connection.

<!--
Text: tokens enter as numbers. Connections: each one has a weight. Neurons: they add what they receive. Next token: one probability each. Each line sends a number to the next layer, and multiplies it by its weight. Each neuron adds the numbers that it receives, and sends a result to the next layer. The thick lines contribute the most to "noise". The model does not choose one path. It computes all the connections, and some of them count more than others. The weights are parameters of the model: this small network has 60 of them. A simple digital filter does the same calculation: it multiplies each measurement by a weight, then adds the results. For example, it replaces 4, 8 and 6 by their average, with a weight of 1/3 for each, and the result is 6. An engineer often chooses the weights of a filter, but an LLM learns its weights from data. A neuron also applies one more function to its result. The diagram is simplified and its values are invented. In the diagrams of a process, pale blue with an outline enters the model, darker blue is the model, and gray is what the model or the application produces.
-->

---

<!-- _class: diagram-slide -->

## The Transformer architecture

![Tokens become vectors, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-1-what-is-an-llm/transformer.svg)

**Figure.** The path of the vectors in a Transformer, from left to right. The large box is one layer.

<!--
Vectors: one per token. Attention: tokens share information. Feed-forward: each token alone. Repetition: many layers. Softmax: the final probabilities. In attention, each vector receives information from the previous tokens. The feed-forward network transforms each vector separately. Steps 2 and 3 form one layer. Softmax converts the last vector into one probability for each token of the vocabulary. Introduced by researchers at Google in 2017. Each layer has the same structure, but its own parameters.
-->

---

<!-- _class: diagram-slide -->

## Attention

![In the sentence The signal is noisy, so it, a strong link goes from it back to signal, and weak links go to the other words](../../../docs/images/01-1-what-is-an-llm/attention.svg)

**Figure.** Attention for the token "it". The thicker the line, the more the model uses the other token.

<!--
Attention computes how much each token should use the previous ones. Here, “it” uses “signal” a lot. 1. The model processes "it". Alone, this word does not say what it refers to. 2. Strong link: the model adds the information of "signal" to "it". 3. Weak links: it uses the other previous words very little. Simplified: a layer computes many sets of links at the same time, called attention heads. Llama 3 8B has 32 per layer, and their role is often difficult to interpret. The words after it are not used, because the model must predict them.
-->

---

<!-- _class: diagram-slide -->

## From scores to probabilities: temperature

![Three bar charts for three tokens. At temperature 0.5: noise 87%, echo 12%, peak 2%. At 1: noise 67%, echo 24%, peak 9%. At 2: noise 51%, echo 31%, peak 19%](../../../docs/images/01-1-what-is-an-llm/temperature.svg)

**Figure.** Probabilities of the same three tokens for three temperatures T. When T increases, the bars become closer to each other.

<!--
Low temperature: more stable answers. High temperature: more varied answers. The three tokens have the same scores in the three charts: 3, 2 and 1. Only the temperature changes.
-->

---

<!-- _class: diagram-slide -->

## Generation

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-1-what-is-an-llm/writing-loop.svg)

**Figure.** The model writes one token at each pass. The arrow at the bottom sends this token back to the text.

<!--
Text: all the text so far. Model: one score per token. Probabilities: “noise” is first. Addition: one token is drawn, then added. Softmax converts the scores into probabilities. Drawing a token is called sampling. In signal processing, this word has another meaning: we measure a signal at regular intervals, for example 1,000 times per second. The loop starts again, until a special end token. This is autoregressive generation: each output becomes a part of the next input.
-->

---

<!-- _class: diagram-slide -->

## Generation: an example

![An example of a session in OpenCode. We ask what a low-pass filter removes from a signal. The answer is not finished: it stops in the middle of the second sentence](../../../docs/images/01-1-what-is-an-llm/opencode-generation.png "0 536")

**Example of a session.** The text appears **piece by piece**: about 14 tokens per second on our computer.

<!--
An example of a session in OpenCode, with Qwen3.5 2B, a small model that runs on our own computer. Each token is shown as soon as the model has chosen it.
-->

---

<!-- _class: section -->

# How is an LLM trained?

Pre-training teaches the model to predict text. Post-training turns it into an assistant.

---

<!-- _class: diagram-slide -->

## The two stages of training

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-1-what-is-an-llm/training.svg)

**Figure.** The two stages of training. Each stage gives new data to the model, and the second one starts with the result of the first.

<!--
Raw text: web, books and code. Base model: it continues a text. Feedback: good answers, rankings. Assistant: it follows instructions. The feedback is made of examples of good answers, and rankings of several answers to the same question. A base model may continue a question with other questions.
-->

---

<!-- _class: diagram-slide -->

## Pre-training

![Loop of pre-training. The text The filter removes the enters the model. The model gives only 5% to the token noise. The loss compares this answer with the real next token, noise. An arrow goes back to the model and adjusts its parameters, so that noise gets more than 5% next time](../../../docs/images/01-1-what-is-an-llm/pre-training-loop.svg)

**Figure.** One step of pre-training. The arrow at the bottom shows that the error changes the model.

<!--
Text: the beginning of a real text. Prediction: “noise” gets only 5%. Error: measured by the loss. Adjustment: by gradient descent. The loss is high when the real token had a low probability. Gradient descent is an algorithm that adjusts the parameters to reduce the loss. The real text is "The filter removes the noise". The value of 5% is invented. The steps are repeated on very large amounts of text.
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

<!-- _class: section -->

# How did LLMs develop?

LLMs have existed since 2017-2018, but their roots go back to the 1950s.

---

<!-- _class: diagram-slide -->

## A short history of LLMs

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed line: expected](../../../docs/images/01-1-what-is-an-llm/history.svg)

**Figure.** From the first ideas to the models of today. The axis is cut between 1997 and 2012.

<!--
2017: the Transformer reads all the words in parallel. End of 2022: ChatGPT opens LLMs to everyone. 1950 to 1997: first programs, such as ELIZA. 2013: Word2Vec represents the meaning of a word with a vector. 2018 to 2020: the first LLMs, such as GPT-3. 2024 to 2026: models also read images or sound, and reason in steps. GPT-3 has 175 billion parameters. BERT predicts hidden words, so it analyzes texts but does not write answers. The axis is cut between 1997 and 2012, and the dashed part is still to come. ELIZA is a chatbot that follows written rules. LSTM is a network that reads a text word after word. ChatGPT is easy to use thanks to post-training, also called alignment. Open-weight models come from many companies, including Mistral AI in Europe.
-->

---

<!-- _class: recap -->

## Key points

- An LLM writes one token at a time, from probabilities.
- Text becomes tokens, then vectors.
- Attention combines the information of the text.
- Pre-training predicts text. Post-training makes an assistant.
- After training, the parameters are fixed.

<!--
The model draws each token, so the same question can receive different answers. Modern LLMs come from the Transformer (2017), and ChatGPT opened them to the general public at the end of 2022. Next lesson: run and choose an LLM. It presents the application around the model, where a model can run, and how to choose one.
-->
