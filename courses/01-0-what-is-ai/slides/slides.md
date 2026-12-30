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

What is artificial intelligence, and what do we use it for?

Pierre Chabriel

<!--
This course is about large language models (LLMs): programs that learned from a very large amount of text, and that can read and write text. The next session explains how they work. This one starts with the field that they belong to. It defines AI and its fields, explains how a program learns from data, presents generative AI, helps to choose a type of AI for a task, and ends with a short history.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Define AI, machine learning and deep learning
2. Explain how a program learns from data
3. Distinguish generative AI from the other types
4. Choose a type of AI adapted to a task
5. Place LLMs in the history of AI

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

![Four boxes, one inside the other: artificial intelligence, with chess and route planning; machine learning, with spam filters and film suggestions; deep learning, with driverless cars and AlphaFold; and large language models, with GPT, Claude, Gemini and Mistral](../../../docs/images/01-0-what-is-ai/ai-family.svg)

- **Machine learning** learns from data, not from written rules.
- **Deep learning** uses neural networks with many layers.

<!--
Artificial intelligence is any program that performs a task associated with human intelligence. An LLM is a deep network trained on very large amounts of text. Go from the outside to the inside. The example of each field is on the right.
-->

---

<!-- _class: picture side -->

## AI in our daily life

| Field | Examples |
| :--- | :--- |
| **AI without learning** | Route planning, chess |
| **Machine learning** | Spam filters, film suggestions |
| **Deep learning** | Biology, medicine, weather |
| **LLM** | Photos described to blind people |

<!--
Most people used AI every day long before ChatGPT. Route planning: the A* algorithm was created for the robot Shakey, and is used today to find driving directions. Gmail blocks more than 99.9% of spam, according to Google. AlphaFold predicts the 3D shape of proteins: more than 200 million are available for free. Medicine: in a Swedish trial with 106,000 women, radiologists had 44% fewer images to read, and slightly fewer cancers were missed. Weather: the European center uses a neural network since 2025, with about 1,000 times less energy per forecast.
-->

---

## AI in our daily life: without learning

| ![h:400 Shakey, a robot on wheels with a camera on top](../../../docs/images/01-0-what-is-ai/photos/shakey.jpg) | ![h:400 A tall black computer cabinet of the Deep Blue type, in a museum](../../../docs/images/01-0-what-is-ai/photos/deep-blue.jpg) |
| :--- | :--- |
| **Route planning**: the robot Shakey, in 1972 | **Chess**: a computer like Deep Blue |

<!--
The A* algorithm was created for Shakey, and now finds driving directions. Deep Blue beat the world champion Garry Kasparov in 1997 by calculation. The credits of the photos are in the lesson: SRI International (CC BY-SA 3.0) and James the photographer (CC BY 2.0).
-->

---

## AI in our daily life: deep learning

| ![A white Waymo car with sensors on its roof, in a street of San Francisco](../../../docs/images/01-0-what-is-ai/photos/waymo.jpg) | ![A radiologist looks at medical images on several screens](../../../docs/images/01-0-what-is-ai/photos/radiologist.jpg) |
| :--- | :--- |
| **Driverless cars**: Waymo, in San Francisco | **Medicine**: a radiologist reads images |

<!--
In December 2026, Waymo gives more than 925,000 rides per week without a driver, in 15 cities of the United States. AI helps radiologists to find breast cancer, and the radiologist still reads the images. The numbers often come from the company that sells the product, and one trial is not a proof for every case. Photos: Dllu (CC BY 4.0) and Zackstarr (CC BY-SA 3.0).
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
Examples: vibrations marked fault or normal; groups of recordings that look similar; a text, where the answer is the next word; a program that learns to win a game. The correct answer of an example is called a label. The training of an LLM combines several of them: self-supervised learning first, then examples of good answers, and often reinforcement learning.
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

# What is generative AI?

It is the part of AI that creates content, such as a text or an image.

---

<!-- _class: diagram-slide -->

## Analyze or create

![Two uses of a model. Analyze: an X-ray image enters a model, which gives a label, cancer: yes or no. Create: the request to write a report enters a generative model, which gives a new report](../../../docs/images/01-0-what-is-ai/analyze-or-create.svg)

- **Analyze**: a label, a number or a decision.
- **Create**: text, images, sound or video.

<!--
The model that finds a fault in a motor analyzes. A generative model learned from many examples of a type of content, and it produces new content of the same type. LLMs are the type of generative AI dedicated to text. Images are often created by a diffusion model, which starts from random noise and removes a part of it at each step.
-->

---

## Examples of created content

| Content | Example |
| :--- | :--- |
| **Text** | The notes of a medical visit |
| **Code** | A function and its tests |
| **Image** | An object added to a photo |
| **Voice** | The copy of a voice lost to a disease |
| **Molecule** | A new medicine for the lungs |

<!--
Medical notes: in a trial with 238 doctors, one tool reduced the writing time by 9.5%, and another one made no clear difference. Medicine: rentosertib gave encouraging results in a first trial with 71 patients, but larger trials are needed. A generative model produces content that is plausible, and not always true. The same tools can also copy a voice or a face without permission.
-->

---

<!-- _class: diagram-slide -->

## The harness and the clients

![Three groups of clients use a model. Chat: ChatGPT, Claude, Gemini. Agents, one provider: Claude Code, Codex, Mistral Vibe. Agents, many models: OpenCode, Hermes Agent, goose. An arrow goes from each group to the model](../../../docs/images/01-0-what-is-ai/clients.svg)

- **Harness**: the software that lets the model act.
- **Client**: the application that we use.

<!--
An LLM alone only receives text and writes text. The harness gives it the right information, runs the actions that it asks for, and can refuse a dangerous one. In a study of 2026 with three models and three harnesses, changing the harness moved the score by 8.5 to 13 points, and changing the model by 2.5 to 5 points. The list of clients changes quickly: in 2026, Antigravity replaced Gemini CLI for individual users, and Cursor became Grok Build. Lesson 7 explains the harness in detail.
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

<!-- _class: diagram-slide -->

## A short history of AI

![Timeline of AI in eight dates. 1950: Turing asks if a machine can think. 1956: Dartmouth, AI becomes a field. 1958: the perceptron, an early neural network. 1969: criticism, interest falls. 1997: Deep Blue wins at chess, without learning. 2012: AlexNet sorts photos. 2016: AlphaGo wins at Go. 2022: ChatGPT, LLMs spread](../../../docs/images/01-0-what-is-ai/history.svg)

Two ideas alternate: write the rules by hand, or learn from data.

<!--
The space between two dates is not proportional to the time. The term "artificial intelligence" comes from the proposal of John McCarthy and three other researchers, in 1955, for the summer project at Dartmouth. The perceptron is by Frank Rosenblatt. In 1969, a book by Minsky and Papert shows the limits of this approach. Deep Blue, by IBM, calculates 200 million positions per second. AlphaGo learned from human games, then by playing against itself. In 2012, two things had changed: more data, and GPUs.
-->

---

<!-- _class: recap -->

## Key points

- LLMs are a small part of AI.
- In machine learning, the behavior comes from examples.
- We test a model on examples that it has never seen.
- An LLM is not the best choice for every task.
- Generative AI creates content, and the other types analyze.

<!--
A harness lets a generative model act. Next lesson: what is an LLM? It explains how a large language model works.
-->
