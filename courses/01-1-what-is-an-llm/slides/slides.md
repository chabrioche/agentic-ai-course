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

## Why “Large” Language Models

“Large” describes the number of parameters and the amount of training data.

| Example: Llama 3 405B, published in 2024 | |
| :--- | :--- |
| Parameters | 405 billion |
| Training data | 15.6 trillion tokens |

A **parameter** is a number that the model adjusts during training.

<!--
There is no official threshold. Source: Llama 3 paper. One trillion is 1,000 billion.
-->

---

<!-- _class: picture up -->

## One model for many tasks

- An LLM is a **foundation model**: the base of many applications.
- It can write **technical content**, in many fields.
- With an application, it can use **tools** to check its work.

<!--
The same LLM can summarize a measurement report, translate it or write a program. In engineering professions, the model writes from what it learned during training. For example, it writes a program that filters a signal, and its tests. The application runs the tests and sends the errors back to the model, which corrects the program.
-->

---

<!-- _class: section -->

# How is text represented?

The text is cut into tokens, and each token becomes a list of numbers.

---

<!-- _class: diagram-slide -->

## From text to numbers

![The word demodulation is cut into three tokens: dem, od and ulation. Each token becomes a number, then a vector](../../../docs/images/01-1-what-is-an-llm/tokens.svg)

1. **Text**: one word.
2. **Tokens**: three pieces.
3. **Numbers**: positions in a fixed list.
4. **Vectors**: lists of numbers.

<!--
Demodulation is the recovery of a message from a radio signal. Each token is replaced by its position in a fixed list. This number has no meaning in itself. It is then replaced by a vector, and the model computes with these vectors. The tokens and numbers are real, from the o200k_base vocabulary of OpenAI. The values of the vectors are invented.
-->

---

## Tokenization

**Tokenization** cuts the text into tokens, from a fixed list called the **vocabulary**.

- In English, 100 tokens are about 75 words.
- Italian needs about 1.6 times more tokens, and Arabic 3 times more.
- Tokens decide the **maximum length** and the **price** of a request.

<!--
The list contains whole words, but also parts of words, so the model can represent any word. The comparison of languages is from a 2023 study of ChatGPT and GPT-4, against English. The price is counted in tokens when a provider runs the model: the same text can cost more in one language than in another. Sources: OpenAI for the ratio, Petrov et al., 2023 for the languages. Newer vocabularies can give other ratios.
-->

---

<!-- _class: diagram-slide -->

## Embeddings

![Map of nine words. The parts of a signal noise, echo and peak are in one area, the actions filter, record and measure in another, and the fruits banana, apple and orange in a third. A short line links noise and echo, and a long dashed line links noise and banana](../../../docs/images/01-1-what-is-an-llm/embeddings.svg)

An **embedding** is the vector of a token. Tokens used in similar sentences get similar vectors.

<!--
The model learns the values during training. 1. Close points: "noise" and "echo" are used in similar sentences. 2. Distant points: "noise" and "banana" are rarely used in the same way. The positions are invented, and the map has only two dimensions. In Llama 3, a vector has 4,096 values in the 8B model and 16,384 in the 405B model. The model also receives the position of each token, because the order of the words changes the meaning of a sentence.
-->

---

<!-- _class: section -->

# How does the model compute the next token?

Many layers combine the information of the text. The last one gives a probability to each possible token.

---

<!-- _class: diagram-slide -->

## Inside a neural network

![A small neural network. The words "The filter removes the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: noise 67%, echo 24%, peak 9%. Thick lines show the strongest connections](../../../docs/images/01-1-what-is-an-llm/neural-network.svg)

1. **Text**: tokens enter as numbers.
2. **Connections**: each one has a **weight**.
3. **Neurons**: they add what they receive.
4. **Next token**: one probability each.

<!--
Each line sends a number to the next layer, and multiplies it by its weight. Each neuron adds the numbers that it receives, and sends a result to the next layer. The thick lines contribute the most to "noise". The model does not choose one path. It computes all the connections, and some of them count more than others. The weights are parameters of the model: this small network has 60 of them. A simple digital filter does the same calculation: it multiplies each measurement by a weight, then adds the results. For example, it replaces 4, 8 and 6 by their average, with a weight of 1/3 for each, and the result is 6. An engineer often chooses the weights of a filter, but an LLM learns its weights from data. A neuron also applies one more function to its result. The diagram is simplified and its values are invented. In the diagrams of a process, pale blue with an outline enters the model, darker blue is the model, and gray is what the model or the application produces.
-->

---

<!-- _class: diagram-slide -->

## The Transformer architecture

![Tokens become vectors, pass through many layers made of attention and a feed-forward network, and give probabilities](../../../docs/images/01-1-what-is-an-llm/transformer.svg)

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

![In the sentence The signal is noisy, so it, a strong link goes from it back to signal, and weak links go to the other words](../../../docs/images/01-1-what-is-an-llm/attention.svg)

**Attention** computes how much each token should use the previous ones. Here, “it” uses “signal” a lot.

<!--
1. The model processes "it". Alone, this word does not say what it refers to. 2. Strong link: the model adds the information of "signal" to "it". 3. Weak links: it uses the other previous words very little. Simplified: a layer computes many sets of links at the same time, called attention heads. Llama 3 8B has 32 per layer, and their role is often difficult to interpret. The words after it are not used, because the model must predict them.
-->

---

## From scores to probabilities

**Softmax** converts the scores of the tokens into probabilities. The **temperature** (T) changes the differences.

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

The last layer gives one **score** to each token. A higher score gives a higher probability.

<!--
The last layer gives one score to each token of the vocabulary. In the formula, i is one token and the sum covers every token j. The scores are invented, and the percentages are rounded. A low temperature favors the most likely token. A high temperature gives more chances to the other tokens.
-->

---

<!-- _class: diagram-slide -->

## From scores to probabilities: temperature

![Three bar charts for three tokens. At temperature 0.5: noise 87%, echo 12%, peak 2%. At 1: noise 67%, echo 24%, peak 9%. At 2: noise 51%, echo 31%, peak 19%](../../../docs/images/01-1-what-is-an-llm/temperature.svg)

- **Low temperature**: more stable answers.
- **High temperature**: more varied answers.

<!--
The three tokens have the same scores in the three charts: 3, 2 and 1. Only the temperature changes.
-->

---

<!-- _class: diagram-slide -->

## Generation

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../../docs/images/01-1-what-is-an-llm/writing-loop.svg)

1. **Text**: all the text so far.
2. **Model**: one score per token.
3. **Probabilities**: “noise” is first.
4. **Addition**: one token is drawn, then added.

<!--
Softmax converts the scores into probabilities. Drawing a token is called sampling. In signal processing, this word has another meaning: we measure a signal at regular intervals, for example 1,000 times per second. The loop starts again, until a special end token. This is autoregressive generation: each output becomes a part of the next input.
-->

---

<!-- _class: diagram-slide -->

## Generation: an example

![An example of a session in OpenCode. We ask what a low-pass filter removes from a signal. The answer is not finished: it stops in the middle of the second sentence](../../../docs/images/01-1-what-is-an-llm/opencode-generation.png "0 536")

The text appears **piece by piece**: about 14 tokens per second on our computer.

<!--
An example of a session in OpenCode, with Qwen3.5 2B, a small model that runs on our own computer. Each token is shown as soon as the model has chosen it.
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

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../../docs/images/01-1-what-is-an-llm/training.svg)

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

![Loop of pre-training. The text The filter removes the enters the model. The model gives only 5% to the token noise. The loss compares this answer with the real next token, noise. An arrow goes back to the model and adjusts its parameters, so that noise gets more than 5% next time](../../../docs/images/01-1-what-is-an-llm/pre-training-loop.svg)

1. **Text**: the beginning of a real text.
2. **Prediction**: “noise” gets only 5%.
3. **Error**: measured by the **loss**.
4. **Adjustment**: by **gradient descent**.

<!--
The loss is high when the real token had a low probability. Gradient descent is an algorithm that adjusts the parameters to reduce the loss. The real text is "The filter removes the noise". The value of 5% is invented. The steps are repeated on very large amounts of text.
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

<!-- _class: picture up -->

## After training

- The parameters are **fixed**.
- Using the model is called **inference**.
- A conversation teaches nothing to the model.

<!--
Inference does not change the parameters. However, a provider may still store conversations, and use them to train a later model. This depends on its terms and on our settings.
-->

---

<!-- _class: section -->

# How did LLMs develop?

LLMs have existed since 2017-2018, but their roots go back to the 1950s.

---

<!-- _class: diagram-slide -->

## A short history of LLMs

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed outline: expected](../../../docs/images/01-1-what-is-an-llm/history.svg)

- **2017**: the Transformer reads all the words in parallel.
- **End of 2022**: ChatGPT opens LLMs to everyone.

<!--
1950 to 1997: first programs, such as ELIZA. 2013: Word2Vec represents the meaning of a word with a vector. 2018 to 2020: the first LLMs, such as GPT-3. 2024 to 2026: models also read images or sound, and reason in steps. GPT-3 has 175 billion parameters. BERT predicts hidden words, so it analyzes texts but does not write answers. The years between 1997 and 2013 are cut, and the dashed box is still to come. ELIZA is a chatbot that follows written rules. LSTM is a network that reads a text word after word. ChatGPT is easy to use thanks to post-training, also called alignment. Open-weight models come from many companies, including Mistral AI in Europe.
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
