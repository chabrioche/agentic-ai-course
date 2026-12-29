<h1><img alt="What is AI?" src="../../docs/images/01-0-what-is-ai/header.svg" width="100%"></h1>

**What is artificial intelligence, and where do LLMs fit within it?**

Artificial intelligence (AI) is much `older` and much `larger` than LLMs.
This lesson defines AI and its main fields, then explains how a program learns from data.
It ends with the choice of a type of AI for a task, and a short history.

## What you will learn

1. Define AI, machine learning and deep learning
2. Explain how a program learns from data
3. Choose a type of AI adapted to a task
4. Place LLMs in the history of AI

## Before you start

Nothing. You can start here.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is AI?

AI is the field that makes programs able to do tasks that we associate with human intelligence. It contains several fields, one inside 
the other, and LLMs are one of the smallest.

### Definition

**Artificial intelligence** (AI) is any program that performs a task associated with `human intelligence`, such as playing chess, 
recognizing a voice or translating a text.

This definition describes the `task`, and not the method. A program that follows rules written by a person can be AI, even if it learns 
nothing.

### The fields of AI

In the diagram, each field contains the next one, with an example on the right.

<div align="center">

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-0-what-is-ai/ai-family.svg#gh-light-mode-only)
![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-0-what-is-ai/ai-family-dark.svg#gh-dark-mode-only)

</div>

- **Artificial intelligence**: any program that performs a task associated with human intelligence.
- **Machine learning**: the program learns from `data`, instead of following `rules written by hand`.
- **Deep learning**: machine learning with **neural networks** that have many layers. A neural network is made of many small connected 
  calculations.
- **Large language models** (LLMs): deep networks trained on very `large amounts of text`.

An LLM is therefore AI, but most types of AI are not LLMs.

### Generative AI

**Generative AI** is the part of AI that creates content, such as text, images, sound or video. LLMs are the type of generative AI dedicated 
to `text`.

> For example, a program that detects a fault in the sound of a motor creates nothing: it is not generative AI. An LLM that 
> writes the report about this fault is generative AI.

Images are often created by another type of network, called a **diffusion model**. It starts from random noise, and removes 
a part of the noise at each step, until an image appears ([Ho et al., 2020](https://arxiv.org/abs/2006.11239)).

### Narrow AI and general AI

**Narrow AI** does one type of task, such as playing chess. **Artificial general intelligence** (AGI) is the idea of a system 
that can do most intellectual tasks as well as a person.

An LLM is between the two. It works on many subjects, but it still fails on tasks that are simple for a person. Researchers do not 
agree on one definition of AGI, so they do not agree on how close we are 
([Morris et al., 2023](https://arxiv.org/html/2311.02462v3)).

> [!NOTE]
> When a company announces AGI, we first look at its definition. The same model can be "general" with one definition, and
> not with another.

> [!TIP]
> **Go further**
>
> - [Artificial intelligence, by IBM](https://www.ibm.com/fr-fr/think/topics/artificial-intelligence): an overview of the fields, the uses and the risks of AI, in French.
> - [Artificial Intelligence, by the Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/artificial-intelligence/): why it is difficult to define AI. The article is long, and
>   more theoretical.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## How does a program learn from data?

A person gives examples to the program, and an algorithm adjusts a model until its answers are close to the expected ones. We then test the 
model on examples that it has never seen.

### Rules or learning

There are two ways to make a program do a task. The diagram compares them for a program that detects a fault in a motor. The 
program receives the **signal** of a sensor: a quantity that changes over time, here the vibration of the motor.

<div align="center">

![Two ways to detect a fault in a motor. Rules: a person writes the rules, the program applies them, and a recording shows a fault or is normal. Learning: examples of recordings with their label enter the training, which produces a model, and the model sorts a new recording](../../docs/images/01-0-what-is-ai/rules-or-learning.svg#gh-light-mode-only)
![Two ways to detect a fault in a motor. Rules: a person writes the rules, the program applies them, and a recording shows a fault or is normal. Learning: examples of recordings with their label enter the training, which produces a model, and the model sorts a new recording](../../docs/images/01-0-what-is-ai/rules-or-learning-dark.svg#gh-dark-mode-only)

</div>

- **Rules**: a person writes them, for example "if the vibration is above 7 mm/s, there is a fault". We can read each rule, but some faults do not 
  follow it.
- **Learning**: we give many recordings that are already sorted. The program finds by itself what a fault looks like in the signal. The result is a 
  **model**: a program whose behavior comes from the data.

Learning is useful when nobody can write all the rules. However, the model `depends on its examples`: if they contain errors, the model learns the errors.

### Four ways to learn

In machine learning, there are four main ways to learn. The difference is the information that the program receives.

<table>
  <tr>
    <th align="left" width="190">Method</th>
    <th align="left" width="430">What the program receives</th>
    <th align="left" width="380">Example</th>
  </tr>
  <tr>
    <td>Supervised</td>
    <td>Examples with the correct answer, called a <b>label</b></td>
    <td>Vibrations marked “fault” or “normal”</td>
  </tr>
  <tr>
    <td>Unsupervised</td>
    <td>Data without labels. It looks for groups or patterns</td>
    <td>Groups of recordings that look similar</td>
  </tr>
  <tr>
    <td>Self-supervised</td>
    <td>Data without labels. The data itself contains the answer</td>
    <td>A text, where the answer is the next token</td>
  </tr>
  <tr>
    <td>Reinforcement</td>
    <td>A reward or a penalty after its actions</td>
    <td>A program that learns to win a game</td>
  </tr>
</table>

The training of an LLM combines several of them. It starts with self-supervised learning on a very large amount of text. 
Then come examples of good answers, which is supervised learning, and often reinforcement learning. The next lesson explains these stages in
[How is an LLM trained?](../01-1-what-is-an-llm/README.md#how-is-an-llm-trained)

### Training, test and use

A good result on known examples proves nothing. We must know if the model works on `new examples`, so we keep some of them for a test.

<div align="center">

![The examples are divided in two. Most of them are used for training, which produces a model. The others are kept for the test. The test gives a score on examples that the model has never seen. If the score is good enough, the model is used](../../docs/images/01-0-what-is-ai/training-and-test.svg#gh-light-mode-only)
![The examples are divided in two. Most of them are used for training, which produces a model. The others are kept for the test. The test gives a score on examples that the model has never seen. If the score is good enough, the model is used](../../docs/images/01-0-what-is-ai/training-and-test-dark.svg#gh-dark-mode-only)

</div>

1. **Examples**: we divide them into two groups before we start.
2. **Training**: the model adjusts itself with the first group.
3. **Test**: the model answers on the second group, which it has never seen. We compare its answers with the correct ones.
4. **Use**: if the score is good enough, we use the model on real cases. This step is called **inference**.

When a model learns its examples by heart, it succeeds in training and fails on new cases. This is called **overfitting** 
([Google](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting?hl=en)).

> For example, all the faults of the training were recorded with the same sensor, which adds a constant hum. The model learns the hum, and 
> then finds a fault in every recording of this sensor.

> [!TIP]
> **Go further**
>
> - [What is Machine Learning?, by Google](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml): a short introduction to the ways to learn, with examples.
> - [Machine learning, by IBM](https://www.ibm.com/fr-fr/think/topics/machine-learning): the main methods and their names, in French.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Which type of AI fits a task?

The type depends on the data and on the result that we need. An LLM is a good choice for text, but not for every problem.

### When another type of AI is better

An LLM is not the best solution for every problem. Many uses of AI in companies existed before LLMs, and do not need one 
([IBM](https://www.ibm.com/fr-fr/think/topics/artificial-intelligence)). The table gives four tasks in a factory. 
The **frequency** of a hum is its number of vibrations per second, and a **filter** can reduce one frequency.

<table>
  <tr>
    <th align="left" width="330">Task</th>
    <th align="left" width="330">Type of AI often used</th>
    <th align="left" width="340">Why</th>
  </tr>
  <tr>
    <td>Remove a constant hum from a recording</td>
    <td>None: a classic filter is enough</td>
    <td>We know the frequency of the hum, so an exact method exists</td>
  </tr>
  <tr>
    <td>Predict when a machine will fail</td>
    <td>Machine learning, on the data of sensors</td>
    <td>The data is a signal: a series of numbers, not a text</td>
  </tr>
  <tr>
    <td>Recognize a defect on a photo</td>
    <td>A neural network trained on images</td>
    <td>The task is always the same</td>
  </tr>
  <tr>
    <td>Summarize the reports of the technicians</td>
    <td>LLM</td>
    <td>The input and the output are texts</td>
  </tr>
</table>

For numbers, a small machine learning model is often faster and cheaper than an LLM, and easier to test. We can also combine 
them: one model detects the problem, and an LLM writes the message to the technician.

### Three questions to choose

The diagram gives three questions to ask, in this order.

<div align="center">

![Three questions in order. Does an exact rule exist? If yes, a program with rules. If no: is the data numbers or images? If yes, a specialized model. If no: is the data a text? If yes, an LLM](../../docs/images/01-0-what-is-ai/choose-type.svg#gh-light-mode-only)
![Three questions in order. Does an exact rule exist? If yes, a program with rules. If no: is the data numbers or images? If yes, a specialized model. If no: is the data a text? If yes, an LLM](../../docs/images/01-0-what-is-ai/choose-type-dark.svg#gh-dark-mode-only)

</div>

1. **An exact rule**: a normal program is cheaper, faster and always gives the same result. For example, it can give an alarm 
   when the temperature of a motor is above 80 degrees.
2. **Numbers or images**: a specialized model, for example for a table or a signal, learns from our own data. Without examples to train it, we can try an LLM that reads images.
3. **Text**: an LLM can read it and write an answer, without special training for each task.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How did AI develop?

AI started in the 1950s. Learning from data became the main method much later, when enough data and computing power were available.

### A short history of AI

AI is much older than LLMs. Its history alternates between two ideas: write the rules by hand, or learn from data. The table gives 
seven dates.

<table>
  <tr>
    <th align="left" width="130">Date</th>
    <th align="left" width="870">What happened</th>
  </tr>
  <tr>
    <td>1950</td>
    <td>Alan Turing asks if a machine can think. He proposes a test: can a person distinguish the answers of a machine from those of a human?</td>
  </tr>
  <tr>
    <td>1955</td>
    <td>John McCarthy and three other researchers use the term <code>artificial intelligence</code>, in the proposal for a summer project at Dartmouth College. The project of 1956 opens the field.</td>
  </tr>
  <tr>
    <td>1958</td>
    <td>Frank Rosenblatt presents the <code>perceptron</code>, an early neural network. It learns to tell if a card is marked on the left or on the right.</td>
  </tr>
  <tr>
    <td>1969</td>
    <td>The book <i>Perceptrons</i>, by Marvin Minsky and Seymour Papert, criticizes this approach. Interest in neural networks falls.</td>
  </tr>
  <tr>
    <td>1997</td>
    <td><code>Deep Blue</code>, by IBM, beats the chess champion Garry Kasparov. It does not learn from data: it calculates 200 million positions per second.</td>
  </tr>
  <tr>
    <td>2012</td>
    <td>A deep neural network, later called <code>AlexNet</code>, classifies photos into 1,000 categories, with far fewer errors than the earlier methods.</td>
  </tr>
  <tr>
    <td>2016</td>
    <td><code>AlphaGo</code>, by Google DeepMind, beats the Go champion Lee Sedol. It learned from human games, then by playing against itself.</td>
  </tr>
</table>

The networks of 2012 used old ideas. Two things had changed: much more data, and GPUs to calculate faster 
(see [CPU and GPU](../01-2-run-and-choose-an-llm/README.md#cpu-and-gpu)).

The next step is the LLM. The next lesson gives [its history](../01-1-what-is-an-llm/README.md#a-short-history-of-llms), from 2017 to today.

> [!TIP]
> **Go further**
>
> - [Deep Blue, by IBM](https://ibm.com/history/deep-blue): how a computer beat the chess champion in 1997, by calculation.
> - [AlphaGo, by Google DeepMind](https://deepmind.google/research/breakthroughs/alphago/): how a program learned to play Go in 2016, by playing against itself.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## Key points

- AI is any program that performs a task associated with human intelligence. LLMs are a small part of it.
- In machine learning, the behavior of the program comes from examples, and not from rules written by hand.
- We test a model on examples that it has never seen.
- For an exact rule, numbers or images, another solution is often better than an LLM.
- The main ideas are old. Data and computing power made them useful.

The next lesson, [What is an LLM?](../01-1-what-is-an-llm/README.md), explains how a large language model works.

## Sources

- [Artificial intelligence, by IBM](https://www.ibm.com/fr-fr/think/topics/artificial-intelligence), checked on 2026-12-29
- [Machine learning, by IBM](https://www.ibm.com/fr-fr/think/topics/machine-learning), checked on 2026-12-29
- [Generative AI, by IBM](https://www.ibm.com/fr-fr/think/topics/generative-ai), checked on 2026-12-29
- [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239), checked on 2026-12-29
- [Levels of AGI, by Google DeepMind](https://arxiv.org/html/2311.02462v3), checked on 2026-12-29
- [Origin of the term "artificial intelligence", by Language Log](https://languagelog.ldc.upenn.edu/nll/?p=61238), checked on 2026-12-29
- [The 1956 project, by Dartmouth College](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth), checked on 2026-12-29
- [The perceptron, by Cornell University](https://psychology.cornell.edu/news/professors-perceptron-paved-way-ai-60-years-too-soon), checked on 2026-12-29
- [Deep Blue, by IBM](https://ibm.com/history/deep-blue), checked on 2026-12-29
- [ImageNet Classification with Deep Convolutional Neural Networks](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks), checked on 2026-12-29
- [AlphaGo, by Google DeepMind](https://deepmind.google/research/breakthroughs/alphago/), checked on 2026-12-29
- [Overfitting, by Google](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting?hl=en), checked on 2026-12-29
- [What is Machine Learning?, by Google](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml), checked on 2026-12-29
- [Artificial Intelligence, by the Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/artificial-intelligence/), checked on 2026-12-29
