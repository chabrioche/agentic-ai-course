---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is AI?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is AI?

What is artificial intelligence, and where do LLMs fit within it?

Pierre Chabriel

<!--
The session defines AI and its fields, explains how a program learns from data, helps to choose a type of AI for a task, and ends with a short history. The next session is about LLMs.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Define AI, machine learning and deep learning
2. Explain how a program learns from data
3. Choose a type of AI adapted to a task
4. Place LLMs in the history of AI

---

<!-- _class: section -->

# What is AI?

AI contains several fields, one inside the other. LLMs are one of the smallest.

---

<!-- _class: definition -->

## Definition

**Artificial intelligence** is any program that performs a task associated with human intelligence.

Examples: playing chess, recognizing a voice, translating a text.

<!--
The definition describes the task, and not the method. A program that follows rules written by a person can be AI, even if it learns nothing.
-->

---

<!-- _class: diagram-slide -->

## The fields of AI

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-0-what-is-ai/ai-family.svg)

- **Machine learning** learns from data, not from written rules.
- **Deep learning** uses neural networks with many layers.

<!--
Artificial intelligence is any program that performs a task associated with human intelligence. An LLM is a deep network trained on very large amounts of text. Go from the outside to the inside. The example of each field is on the right.
-->

---

<!-- _class: definition -->

## Generative AI

**Generative AI** creates content: text, images, sound or video. LLMs are the type dedicated to text.

A program that detects a fault in a motor creates nothing, so it is not generative AI.

<!--
A program that detects a fault only sorts recordings. An LLM that writes the report about this fault is generative AI. Images are often created by a diffusion model, which starts from random noise and removes a part of it at each step.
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

<!-- _class: section -->

# How does a program learn from data?

An algorithm adjusts a model with examples. We then test it on new examples.

---

<!-- _class: diagram-slide -->

## Rules or learning

![Two ways to detect a fault in a motor. Rules: a person writes the rules, the program applies them, and a recording shows a fault or is normal. Learning: examples of recordings with their label enter the training, which produces a model, and the model sorts a new recording](../../../docs/images/01-0-what-is-ai/rules-or-learning.svg)

- **Rules**: written by a person.
- **Learning**: the behavior comes from the data.

<!--
The program receives the signal of a sensor: a quantity that changes over time, here the vibration of the motor. Example of a rule: if the vibration is above 7 mm/s, there is a fault. We can read each rule, but some faults do not follow it. Learning is useful when nobody can write all the rules. The model depends on its examples: if they contain errors, the model learns the errors.
-->

---

## Four ways to learn

| Method | What the program receives |
| :--- | :--- |
| **Supervised** | Examples with the correct answer |
| **Unsupervised** | Data without labels, to find groups |
| **Self-supervised** | Data that contains its own answer |
| **Reinforcement** | A reward or a penalty |

<!--
Examples: vibrations marked fault or normal; groups of recordings that look similar; a text, where the answer is the next token; a program that learns to win a game. The correct answer of an example is called a label. The training of an LLM combines several of them: self-supervised learning first, then examples of good answers, and often reinforcement learning.
-->

---

<!-- _class: diagram-slide -->

## Training, test and use

![The examples are divided in two. Most of them are used for training, which produces a model. The others are kept for the test. The test gives a score on examples that the model has never seen. If the score is good enough, the model is used](../../../docs/images/01-0-what-is-ai/training-and-test.svg)

1. **Examples**: two groups.
2. **Training**: with the first group.
3. **Test**: with the second group.
4. **Use**: on real cases.

<!--
A good result on known examples proves nothing. Using the model is called inference. When a model learns its examples by heart, it succeeds in training and fails on new cases: this is overfitting. Example: all the faults of the training were recorded with the same sensor, which adds a constant hum. The model learns the hum, and then finds a fault in every recording of this sensor.
-->

---

<!-- _class: section -->

# Which type of AI fits a task?

The type depends on the data and on the result that we need.

---

## When another type of AI is better

| Task | Type of AI often used |
| :--- | :--- |
| Remove a constant hum from a recording | None: a classic filter |
| Predict when a machine will fail | Machine learning |
| Recognize a defect on a photo | Neural network for images |
| Summarize the reports of the technicians | LLM |

<!--
Many uses of AI in companies existed before LLMs. We know the frequency of the hum, its number of vibrations per second, so an exact method exists. For numbers, a small machine learning model is often faster and cheaper than an LLM, and easier to test. We can combine them: one model detects the problem, and an LLM writes the message to the technician.
-->

---

<!-- _class: diagram-slide -->

## Three questions to choose

![Three questions in order. Does an exact rule exist? If yes, a program with rules. If no: is the data numbers or images? If yes, a specialized model. If no: is the data a text? If yes, an LLM](../../../docs/images/01-0-what-is-ai/choose-type.svg)

1. **An exact rule**: a normal program.
2. **Numbers or images**: a specialized model.
3. **Text**: an LLM.

<!--
A normal program is cheaper, faster and always gives the same result: for example, an alarm when the temperature of a motor is above 80 degrees. Numbers can be a table or a signal. Without examples to train a specialized model, we can try an LLM that reads images.
-->

---

<!-- _class: section -->

# How did AI develop?

AI started in the 1950s. Learning from data became the main method much later.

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

<!-- _class: recap -->

## Key points

- LLMs are a small part of AI.
- In machine learning, the behavior comes from examples.
- We test a model on examples that it has never seen.
- An LLM is not the best choice for every task.
- Data and computing power made old ideas useful.

<!--
Next lesson: what is an LLM? It explains how a large language model works.
-->
