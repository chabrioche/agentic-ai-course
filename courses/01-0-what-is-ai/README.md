<h1><img alt="What is AI?" src="../../docs/images/01-0-what-is-ai/header.svg" width="100%"></h1>

**What is artificial intelligence, and what do we use it for?**

This course is about **large language models** (LLMs): programs that learned from a very large amount of text, and that can read 
and write text. The next lesson explains how they work. This lesson starts with the field that they belong to, 
**artificial intelligence** (AI).

## What you will learn

1. Define AI, machine learning and deep learning
2. Explain how a program learns from data
3. Distinguish generative AI from the other types
4. Choose a type of AI adapted to a task
5. Place LLMs in the history of AI

## Before you start

Nothing. You can start here.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is AI?

AI contains several fields, one inside the other. LLMs are one of the smallest, and many other types of AI are already part of our 
daily life.

### Definition

**Artificial intelligence** is any program that performs a task associated with `human intelligence`, such as playing chess, 
recognizing a voice or translating a text.

This definition describes the `task`, and not the method. A program that follows rules written by a person can be AI, even if it learns 
nothing.

### The fields of AI

In the diagram, each field contains the next one, with examples on the right.

<div align="center">

![Four boxes, one inside the other: artificial intelligence, with chess and route planning; machine learning, with spam filters and film suggestions; deep learning, with driverless cars and AlphaFold; and large language models, with GPT, Claude, Gemini and Mistral](../../docs/images/01-0-what-is-ai/ai-family.svg#gh-light-mode-only)
![Four boxes, one inside the other: artificial intelligence, with chess and route planning; machine learning, with spam filters and film suggestions; deep learning, with driverless cars and AlphaFold; and large language models, with GPT, Claude, Gemini and Mistral](../../docs/images/01-0-what-is-ai/ai-family-dark.svg#gh-dark-mode-only)

**Figure 1.** Large language models are one part of deep learning, itself one part of machine learning and of AI. A box inside another is a part of it. Examples are on the right.

</div>

- **Machine learning**: the program learns from `data`, instead of following `rules written by hand`.
- **Deep learning**: machine learning with **neural networks** that have many layers. A neural network is made of many small connected 
  calculations.
- **Large language models**: deep networks trained on text.

### AI in our daily life

Most people used AI every day long before ChatGPT. The table gives examples from each field.

<table>
  <tr>
    <th align="left" width="170">Field</th>
    <th align="left" width="250">Example</th>
    <th align="left" width="580">What it changed</th>
  </tr>
  <tr>
    <td>AI without learning</td>
    <td>Route planning</td>
    <td>The <b>A*</b> algorithm was created for Shakey, a robot that had to avoid obstacles. The same algorithm is used today to find driving directions.</td>
  </tr>
  <tr>
    <td>AI without learning</td>
    <td>Chess</td>
    <td>In 1997, <code>Deep Blue</code> beat the world champion by calculation.</td>
  </tr>
  <tr>
    <td>Machine learning</td>
    <td>Spam filter</td>
    <td>Gmail blocks more than 99.9% of spam and dangerous messages, according to Google.</td>
  </tr>
  <tr>
    <td>Machine learning</td>
    <td>Film suggestions</td>
    <td>Netflix chooses what to show to each person. With a simple list of popular titles, people would watch about 12% less, according to a study.</td>
  </tr>
  <tr>
    <td>Deep learning</td>
    <td>Reading checks</td>
    <td>In the 1990s, banks started to use neural networks to read handwritten amounts. One of these systems read about 10% of the checks in the United States.</td>
  </tr>
  <tr>
    <td>Deep learning</td>
    <td>Biology</td>
    <td><code>AlphaFold</code> predicts the 3D shape of proteins, the molecules that do most of the work in our cells. Finding one shape used to take months or years. More than 200 million are now available for free.</td>
  </tr>
  <tr>
    <td>Deep learning</td>
    <td>Medicine</td>
    <td>In a Swedish trial with 106,000 women, AI helped radiologists to find breast cancer. They had 44% fewer images to read, and fewer cancers were missed.</td>
  </tr>
  <tr>
    <td>Deep learning</td>
    <td>Weather</td>
    <td>Since 2025, the European weather center also makes forecasts with a neural network. A forecast needs about 1,000 times less energy than with the equations of physics.</td>
  </tr>
  <tr>
    <td>Deep learning</td>
    <td>Driverless cars</td>
    <td>In December 2026, Waymo gives more than 925,000 rides per week without a driver, in 15 cities of the United States.</td>
  </tr>
  <tr>
    <td>LLM</td>
    <td>Help for blind people</td>
    <td>The application Be My Eyes describes a photo, reads a menu or the number of a bus, and answers questions.</td>
  </tr>
</table>

The first two photos show AI without learning, and the last two show deep learning.

<table>
  <tr>
    <td align="center" width="500"><img alt="Shakey, a robot on wheels with a camera on top. Labels show its antenna, camera, range finder and bump detector" src="../../docs/images/01-0-what-is-ai/photos/shakey.jpg" width="260"><br><b>Route planning</b>: the robot Shakey, in 1972</td>
    <td align="center" width="500"><img alt="A tall black computer cabinet of the Deep Blue type, in a museum" src="../../docs/images/01-0-what-is-ai/photos/deep-blue.jpg" width="260"><br><b>Chess</b>: a computer of the Deep Blue type</td>
  </tr>
  <tr>
    <td align="center" width="500"><img alt="A white Waymo car with sensors on its roof, in a street of San Francisco" src="../../docs/images/01-0-what-is-ai/photos/waymo.jpg" width="440"><br><b>Driverless cars</b>: a Waymo car in San Francisco</td>
    <td align="center" width="500"><img alt="A radiologist looks at medical images on several screens" src="../../docs/images/01-0-what-is-ai/photos/radiologist.jpg" width="440"><br><b>Medicine</b>: a radiologist reads images on a screen</td>
  </tr>
</table>

Photos, resized or cropped: [Shakey](https://commons.wikimedia.org/wiki/File:SRI_Shakey_with_callouts.jpg) by SRI International, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/);
[Deep Blue](https://commons.wikimedia.org/wiki/File:Deep_Blue.jpg) by James the photographer, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/);
[Waymo](https://commons.wikimedia.org/wiki/File:Waymo_Jaguar_I-Pace_in_San_Francisco_2023_dllu.jpg) by Dllu, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
[radiologist](https://commons.wikimedia.org/wiki/File:Radiologist_in_San_Diego_CA_2010.jpg) by Zackstarr, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

> [!NOTE]
> These numbers often come from the company that sells the product. A result in one trial or in one city is also not a proof for every case.

### Narrow AI and general AI

**Narrow AI** does one type of task, such as playing chess. **Artificial general intelligence** (AGI) is the idea of a system 
that can do most intellectual tasks as well as a person.

An LLM is between the two. It works on many subjects, but it still fails on tasks that are simple for a person. Researchers do not 
agree on one definition of AGI ([Morris et al., 2023](https://arxiv.org/html/2311.02462v3)). When a company announces AGI, we first look 
at its definition.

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

An algorithm adjusts a model with examples, until its answers are close to the expected ones. We then test the model on new examples.

### Rules or learning

There are two ways to make a program do a task. The diagram compares them for a program that detects a fault in a motor. The 
program receives the **signal** of a sensor: a quantity that changes over time, here the vibration of the motor.

<div align="center">

![Two ways to detect a fault in a motor. Rules: a person writes the rules, the program applies them, and a recording shows a fault or is normal. Learning: examples of recordings with their label enter the training, which produces a model, and the model sorts a new recording](../../docs/images/01-0-what-is-ai/rules-or-learning.svg#gh-light-mode-only)
![Two ways to detect a fault in a motor. Rules: a person writes the rules, the program applies them, and a recording shows a fault or is normal. Learning: examples of recordings with their label enter the training, which produces a model, and the model sorts a new recording](../../docs/images/01-0-what-is-ai/rules-or-learning-dark.svg#gh-dark-mode-only)

**Figure 2.** Two ways to detect a fault. At the top, a person writes the rules. At the bottom, the model learns from examples.

</div>

- **Rules**: a person writes them, for example "if the vibration is above 7 mm/s, there is a fault". We can read each rule, but some faults do not 
  follow it.
- **Learning**: we give many recordings that are already sorted. The program finds by itself what a fault looks like in the signal. The result is a 
  **model**: a program whose behavior comes from the data.

Learning is useful when nobody can write all the rules. However, the model `depends on its examples`: if they contain errors, the model learns the errors.

### Four ways to learn

The four main ways to learn differ by the information that the program receives.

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
    <td>A text, where the answer is the next word</td>
  </tr>
  <tr>
    <td>Reinforcement</td>
    <td>A reward or a penalty after its actions</td>
    <td>A program that learns to win a game</td>
  </tr>
</table>

The training of an LLM combines several of them. The next lesson explains it in 
[How is an LLM trained?](../01-1-what-is-an-llm/README.md#how-is-an-llm-trained)

### Training, test and use

A good result on known examples proves nothing. We therefore keep some examples for a test.

<div align="center">

![The examples are divided in two. Most of them are used for training, which produces a model. The others are kept for the test. The test gives a score on examples that the model has never seen. If the score is good enough, the model is used](../../docs/images/01-0-what-is-ai/training-and-test.svg#gh-light-mode-only)
![The examples are divided in two. Most of them are used for training, which produces a model. The others are kept for the test. The test gives a score on examples that the model has never seen. If the score is good enough, the model is used](../../docs/images/01-0-what-is-ai/training-and-test-dark.svg#gh-dark-mode-only)

**Figure 3.** Training uses most of the examples. The test uses the examples kept apart, so the model sees them for the first time.

</div>

1. **Examples**: we divide them into two groups before we start.
2. **Training**: the model adjusts itself with the first group.
3. **Test**: the model answers on the second group. We compare its answers with the correct ones.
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

## What is generative AI?

**Generative AI** is the part of AI that creates content, such as a text or an image. LLMs belong to it.

### Analyze or create

Many models **analyze**: they give a label, a number or a decision. The model that finds a fault in a motor is one of them. A generative model 
**creates**: it learned from many examples of a type of content, and it produces new content of the same type.

<div align="center">

![Two uses of a model. Analyze: an X-ray image enters a model, which gives a label, cancer: yes or no. Create: the request to write a report enters a generative model, which gives a new report](../../docs/images/01-0-what-is-ai/analyze-or-create.svg#gh-light-mode-only)
![Two uses of a model. Analyze: an X-ray image enters a model, which gives a label, cancer: yes or no. Create: the request to write a report enters a generative model, which gives a new report](../../docs/images/01-0-what-is-ai/analyze-or-create-dark.svg#gh-dark-mode-only)

**Figure 4.** Two types of model. At the top, the model gives a label. At the bottom, a generative model gives new content.

</div>

### Examples of created content

LLMs are the type of generative AI dedicated to `text`. The table shows that the same idea works for other contents.

<table>
  <tr>
    <th align="left" width="150">Content</th>
    <th align="left" width="850">Example</th>
  </tr>
  <tr>
    <td>Text</td>
    <td>An assistant listens to a medical visit and writes the notes of the doctor. In a trial with 238 doctors, one tool reduced the writing time by 9.5%, and another one made no clear difference. The doctor must still correct the notes.</td>
  </tr>
  <tr>
    <td>Code</td>
    <td>A programmer describes a function in English, and an LLM writes it with its tests.</td>
  </tr>
  <tr>
    <td>Image</td>
    <td>In Photoshop, we select a part of a photo and describe what we want there. The program adds or replaces the object.</td>
  </tr>
  <tr>
    <td>Voice</td>
    <td>A person who loses their voice because of a disease can speak with a copy of it, made from old recordings.</td>
  </tr>
  <tr>
    <td>Molecule</td>
    <td><code>Rentosertib</code>, a medicine for a serious lung disease, was designed with generative AI. A first trial with 71 patients gave encouraging results, but larger trials are needed.</td>
  </tr>
</table>

Images are often created by a **diffusion model**. It starts from random noise, and removes a part of the noise at each step, until an image 
appears ([Ho et al., 2020](https://arxiv.org/abs/2006.11239)).

> [!WARNING]
> A generative model produces content that is `plausible`, and not always true. The same tools can also copy a voice or a face without
> permission.

### The harness and the clients

An LLM alone only receives text and writes text. It cannot open a file, search the web or remember yesterday's conversation. The software 
around the model that does this work is called the **harness**. It gives the right information to the model, runs the actions that the model 
asks for, and can refuse a dangerous one.

> For example, we ask for a report on the vibrations of a motor. The model alone can only explain how to write it. With a harness, it 
> reads the recordings, writes the report in a file, and corrects it after a check.

The harness matters as much as the choice of the model. In a study of 2026, three models solved the same 100 programming tasks with three 
harnesses. Changing the harness moved the score by 8.5 to 13 points, and changing the model by 2.5 to 5 points 
([The Scaffold Effect, 2026](https://arxiv.org/html/2605.23950)).

We usually use a model through a **client**: the application that contains the interface and the harness. There are many of them, and the diagram shows
some examples from December 2026.

<div align="center">

![Three groups of clients use a model. Chat: ChatGPT, Claude, Gemini. Agents, one provider: Claude Code, Codex, Mistral Vibe. Agents, many models: OpenCode, Hermes Agent, goose. An arrow goes from each group to the model](../../docs/images/01-0-what-is-ai/clients.svg#gh-light-mode-only)
![Three groups of clients use a model. Chat: ChatGPT, Claude, Gemini. Agents, one provider: Claude Code, Codex, Mistral Vibe. Agents, many models: OpenCode, Hermes Agent, goose. An arrow goes from each group to the model](../../docs/images/01-0-what-is-ai/clients-dark.svg#gh-dark-mode-only)

**Figure 5.** Three groups of clients, one in each column. Under all of them, a model does the work.

</div>

- **Chat**: we ask a question, and read the answer. LM Studio and Open WebUI do the same with a model on our own computer.
- **Agents, one provider**: they read files and run commands. The provider makes both the model and the client. Google has Antigravity. Mistral Vibe, which 
  replaces Le Chat, also has a chat mode.
- **Agents, many models**: we choose the model. OpenCode, Hermes Agent and goose are open source. GitHub Copilot also offers several
  models. Hermes Agent, by Nous Research, keeps a memory between sessions, and we can talk to it from Telegram or Slack.

This list changes quickly: in 2026, Antigravity replaced Gemini CLI for individual users, and Cursor became Grok Build. 
[Lesson 7](../07-what-is-a-harness/README.md) explains the harness in detail.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## Which type of AI fits a task?

The type depends on the data and on the result that we need. An LLM is a good choice for text, but often not for the rest.

### When another type of AI is better

The table gives four tasks in a factory. 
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

**Figure 6.** Three questions to choose between a program, a specialized model and an LLM. Start at the top, and stop at the first "yes".

</div>

1. **An exact rule**: a normal program is cheaper, faster and always gives the same result. For example, it can give an alarm 
   when the temperature of a motor is above 80 degrees.
2. **Numbers or images**: a specialized model, for example for a table or a signal, learns from our own data. Without examples to train it, we can try an LLM that reads images.
3. **Text**: an LLM can read it and write an answer, without special training for each task.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How did AI develop?

AI started in the 1950s. Learning from data became the main method much later.

### A short history of AI

The history of AI alternates between two ideas: write the rules by hand, or learn from data. The timeline gives eight dates. The space 
between two dates is not proportional to the time.

<div align="center">

![Timeline of AI in eight dates. 1950: Turing asks if a machine can think. 1956: Dartmouth, AI becomes a field. 1958: the perceptron, an early neural network. 1969: criticism, interest falls. 1997: Deep Blue wins at chess, without learning. 2012: AlexNet sorts photos. 2016: AlphaGo wins at Go. 2022: ChatGPT, LLMs spread](../../docs/images/01-0-what-is-ai/history.svg#gh-light-mode-only)
![Timeline of AI in eight dates. 1950: Turing asks if a machine can think. 1956: Dartmouth, AI becomes a field. 1958: the perceptron, an early neural network. 1969: criticism, interest falls. 1997: Deep Blue wins at chess, without learning. 2012: AlexNet sorts photos. 2016: AlphaGo wins at Go. 2022: ChatGPT, LLMs spread](../../docs/images/01-0-what-is-ai/history-dark.svg#gh-dark-mode-only)

**Figure 7.** Eight dates in the history of AI, from left to right. The color of each square shows if the system learns from data.

</div>

- **1950, Turing**: Alan Turing proposes a test. Can a person distinguish the answers of a machine from those of a human?
- **1956, Dartmouth**: a summer project opens the field. John McCarthy and three other researchers wrote the term 
  `artificial intelligence` in its proposal, in 1955.
- **1958, perceptron**: this early neural network, by Frank Rosenblatt, learns to tell if a card is marked on the left or on the right.
- **1969, criticism**: the book *Perceptrons*, by Marvin Minsky and Seymour Papert, shows the limits of this approach.
- **1997, Deep Blue**: the computer of IBM beats the chess champion Garry Kasparov. It calculates 200 million positions per second.
- **2012, AlexNet**: a deep neural network classifies photos into 1,000 categories, with far fewer errors than the earlier methods.
- **2016, AlphaGo**: the program of Google DeepMind beats the Go champion Lee Sedol. It learned from human games, then by playing against 
  itself.
- **2022, ChatGPT**: LLMs reach the general public. The next lesson gives [their history](../01-1-what-is-an-llm/README.md#a-short-history-of-llms).

The photo shows the Mark I Perceptron, a machine built from the idea of 1958. It learned to recognize letters.

<div align="center">

<img alt="A man works on the Mark I Perceptron, a large machine with two lamps that light a card with the letter C" src="../../docs/images/01-0-what-is-ai/photos/perceptron.jpg" width="440">

</div>

Photo: [Mark I Perceptron](https://commons.wikimedia.org/wiki/File:330-PSA-80-60_(USN_710739)_(20897323365).jpg), National Museum of the U.S. Navy, public domain.

The networks of 2012 used old ideas. Two things had changed: much more data, and GPUs, which are processors that do many 
calculations at the same time (see [CPU and GPU](../01-2-run-and-choose-an-llm/README.md#cpu-and-gpu)).

> [!TIP]
> **Go further**
>
> - [Deep Blue, by IBM](https://ibm.com/history/deep-blue): how a computer beat the chess champion in 1997, by calculation.
> - [AlphaGo, by Google DeepMind](https://deepmind.google/research/breakthroughs/alphago/): how a program learned to play Go in 2016, by playing against itself.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- AI is any program that performs a task associated with human intelligence. LLMs are a small part of it.
- In machine learning, the behavior of the program comes from examples, and not from rules written by hand.
- We test a model on examples that it has never seen.
- Generative AI creates content, and the other types analyze. A harness lets a generative model act.
- For an exact rule, numbers or images, another solution is often better than an LLM.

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
- [Shakey and the A* algorithm, by the Computer History Museum](https://www.computerhistory.org/revolution/artificial-intelligence-robotics/13/289), checked on 2026-12-30
- [Gmail's spam filters, by Google](https://workspace.google.com/blog/identity-and-security/an-overview-of-gmails-spam-filters), checked on 2026-12-30
- [Study of the recommendations of Netflix](https://arxiv.org/abs/2511.07280), checked on 2026-12-30
- [Neural networks that read checks, by Yann LeCun](http://yann.lecun.com/), checked on 2026-12-30
- [AlphaFold: 200 million structures, by EMBL-EBI](https://www.ebi.ac.uk/about/news/technology-and-innovation/alphafold-200-million/), checked on 2026-12-30
- [AlphaFold, by Google DeepMind](https://deepmind.google/discover/blog/alphafold-reveals-the-structure-of-the-protein-universe/), checked on 2026-12-30
- [AI in breast cancer screening, by Lund University](https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases), checked on 2026-12-30
- [AI weather forecasts, by ECMWF](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational), checked on 2026-12-30
- [2026 year in review, by Waymo](https://waymo.com/blog/2026/12/2026-year-in-review/), checked on 2026-12-30
- [Be My AI, by Be My Eyes](https://www.bemyeyes.com/?p=6455), checked on 2026-12-30
- [Trial of AI assistants for medical notes](https://pubmed.ncbi.nlm.nih.gov/41497288/), checked on 2026-12-30
- [Generative Fill in Photoshop, by Adobe](https://blog.adobe.com/en/publish/2023/05/23/future-of-photoshop-powered-by-adobe-firefly), checked on 2026-12-30
- [Voices for people with ALS, by ElevenLabs](https://elevenlabs.io/blog/impact-program-announcement), checked on 2026-12-30
- [Trial of rentosertib, by Insilico Medicine](https://www.eurekalert.org/news-releases/1086096), checked on 2026-12-30
- [The Scaffold Effect in Coding Agents](https://arxiv.org/html/2605.23950), checked on 2026-12-30
- [Mistral Vibe, by Mistral AI](https://mistral.ai/products/vibe/code/), checked on 2026-12-30
- [OpenCode](https://opencode.ai/en), checked on 2026-12-30
- [Hermes Agent, by Nous Research](https://hermesagent.com/docs), checked on 2026-12-30
- [goose, by the Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), checked on 2026-12-30
- [Models in GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/supported-models), checked on 2026-12-30
- [Antigravity, by Google](https://cloud.google.com/blog/topics/developers-practitioners/choosing-your-surface-antigravity-20-antigravity-cli-antigravity-ide-or-antigravity-sdk), checked on 2026-12-30
- [From Gemini CLI to Antigravity CLI, by Google](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/), checked on 2026-12-30
- [Cursor becomes Grok Build, by Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/cursor-name-gone-spacex-just-180245367.html), checked on 2026-12-30
- [LM Studio](https://www.lmstudio.ai/docs), checked on 2026-12-30
- [Open WebUI](https://docs.openwebui.com/alternatives/lm-studio.md), checked on 2026-12-30
