<h1><img alt="What is an LLM?" src="../../docs/images/01-what-is-an-llm/header.svg" width="100%"></h1>

**What is a large language model, and how does it work?**

A large language model (LLM) is a `neural network` trained to `predict` the `next token` of a text. 
This lesson explains how an LLM reads a text, computes its answer and learns. 
It then presents the role of the application, the computing power that a model needs, and the types of models.

## What you will learn

1. Define an LLM, and place it within AI and its history
2. Describe the path from a text to the next token
3. Distinguish the training of a model from its use
4. Separate the model from the application around it
5. Explain why an LLM needs a GPU and a lot of memory
6. Compare the types of models

> [!WARNING]
> Although these mechanisms have existed for a "long time", now (28/12/26) they are evolving
> **extremely rapidly**. In this chapter, we will cover the **key concepts**; however, to
> explore further, the "Go further" `notes` at the end of each section point to additional articles.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is an LLM?

An LLM is a program that writes text by predicting what comes next. This section defines it, shows its place within AI, 
looks inside it, then gives the history of AI and of LLMs.

### Definition

An LLM (large language model) is a program that predicts the next piece of a text. It learned to do this from very 
large amounts of text.

This piece of text is called a **token**. A token is a word or a part of a word.

An LLM is a function based on `probabilities`. It takes a sequence of tokens, and returns a probability for every token 
that could come next.

> For example, after "Please find attached the", the token "report" gets a high probability, and the token "banana" 
> gets a very low one.

### From one token to a full answer

An LLM predicts only one token at a time. To write a full answer, it repeats the same three steps:

1. It reads all the text written so far.
2. It chooses the next token from the probabilities.
3. It adds this token to the text, and starts again.

> For example, "Please find attached the" becomes "Please find attached the report". The model then reads this longer 
> text to predict the token after "report".

### Where LLMs fit within AI

LLMs are a part of `deep learning`, which is itself a part of `machine learning`. In the diagram, each field contains 
the next one, with an example on the right.

<div align="center">

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family.svg#gh-light-mode-only)
![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family-dark.svg#gh-dark-mode-only)

</div>

- **Artificial intelligence**: any program that performs a task associated with `human intelligence`.
- **Machine learning**: the program learns from `data`, instead of following `rules written by hand`.
- **Deep learning**: machine learning with `neural networks` that have many layers.
- **LLM**: a `deep network` trained on very `large amounts of text`.

### How a program learns from data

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
    <td>Emails marked “spam” or “normal”</td>
  </tr>
  <tr>
    <td>Unsupervised</td>
    <td>Data without labels. It looks for groups or patterns</td>
    <td>Groups of customers with similar purchases</td>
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
Then come examples of good answers, which is supervised learning, and often reinforcement learning. The part 
[How is an LLM trained?](#how-is-an-llm-trained) explains these stages.

### LLMs and generative AI

**Generative AI** is the part of AI that creates content, such as text, images, sound or video. LLMs are the type of 
generative AI dedicated to `text`.

> For example, a program that detects spam sorts emails, but it creates nothing: it is not generative AI. An LLM that 
> writes the answer to an email is generative AI.

An LLM is also a **foundation model**: a large model trained on general data, which can be the base of many different 
applications.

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

### Inside a neural network

An LLM is a neural network. A **neural network** is made of small calculation units, called **neurons**. The neurons are 
organized in layers, and `connections` link each layer to the next one. 

The diagram shows a very small network that predicts the token after "Please find attached the".

<div align="center">

![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../docs/images/01-what-is-an-llm/neural-network.svg#gh-light-mode-only)
![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../docs/images/01-what-is-an-llm/neural-network-dark.svg#gh-dark-mode-only)

</div>

1. **Text**: the tokens enter the network as numbers.
2. **Connections**: each line sends a number to the next layer, and multiplies it by a `weight`.
3. **Neurons**: each neuron adds the numbers that it receives, and sends a result to the next layer.
4. **Next token**: the last layer gives a `probability` to each possible token. Here, "report" is the most likely.

The thick lines show the paths that contribute the most to "report". However, the model does not choose one path. It 
computes `all the connections`, and some of them count more than others.

> [!NOTE]
> The diagram is simplified, and its values are invented. The real structure of an LLM is explained in
> [How does the model compute the next token?](#how-does-the-model-compute-the-next-token)
>
> The diagrams that show a process use the same colors in the whole lesson: yellow for what enters the model, blue for 
> the model, and gray for what the model or the application produces.

### Why "Large" Language Models

"Large" describes two things: the `number of parameters` and the `amount of training data`.

A **parameter** is a number that the model adjusts during training. The weights of the connections are parameters, so 
the small network above has 60 of them. An LLM has billions. However, there is no official threshold.

> For example, Llama 3 405B, published in 2024, has 405 billion parameters. It was trained on 15.6 trillion tokens
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

### What LLMs do at work

In engineering professions, an LLM can write `technical content` from what it learned during training. With the right 
application, it can also use `tools` to check its own work and correct it.

> For example, an LLM writes a small program and its tests. The application runs the tests and sends the errors back to 
> the model, which corrects the program.

The role of the application is explained in 
[What is the difference between a model and an application?](#what-is-the-difference-between-a-model-and-an-application)

### When another type of AI is better

An LLM is not the best solution for every problem. Many uses of AI in companies existed before LLMs, and do not need one 
([IBM](https://www.ibm.com/fr-fr/think/topics/artificial-intelligence)). The table gives four tasks in a factory.

<table>
  <tr>
    <th align="left" width="330">Task</th>
    <th align="left" width="330">Type of AI often used</th>
    <th align="left" width="340">Why</th>
  </tr>
  <tr>
    <td>Find an unusual payment</td>
    <td>Machine learning, on past payments</td>
    <td>The data is a table of numbers, not a text</td>
  </tr>
  <tr>
    <td>Predict when a machine will fail</td>
    <td>Machine learning, on the data of sensors</td>
    <td>The program looks for a change in the measurements</td>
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

For numbers in a table, a small machine learning model is often faster and cheaper than an LLM, and easier to test. We can also combine 
them: one model detects the problem, and an LLM writes the message to the technician.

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
(see [Why does an LLM need so much computing power?](#why-does-an-llm-need-so-much-computing-power)).

### A short history of LLMs

LLMs in the modern sense have existed since `2017-2018`, with the **Transformer** architecture and the first large 
pre-trained models. However, their roots in language processing go back to the `1950s`.

The timeline shows the main steps. The years between 1997 and 2013 are cut, and the dashed box is still to come.

<div align="center">

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed outline: expected](../../docs/images/01-what-is-an-llm/history.svg#gh-light-mode-only)
![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed outline: expected](../../docs/images/01-what-is-an-llm/history-dark.svg#gh-dark-mode-only)

</div>

- **1950 to 1997, foundations**: first attempts at automatic translation (1954), and `ELIZA`, a chatbot that follows 
  written rules (1960s). Then come statistical models and `LSTM` (1997), a network that reads a text word after word.
- **2013, words as vectors**: `Word2Vec` shows that a list of numbers, called a vector, can represent the meaning of a 
  word.
- **2017, new architecture**: the article "Attention Is All You Need" presents the `Transformer`, which processes all the 
  words of a text in parallel. It can therefore learn from much more text.
- **2018 to 2020, first LLMs**: `GPT-1` and `BERT` (2018), then `GPT-3` (2020), with 175 billion parameters.
  BERT is a special case: it predicts hidden words inside a text, so it analyzes texts but does not write answers.
- **End of 2022, general public**: `ChatGPT` makes LLMs easy to use in a conversation, thanks to `alignment`. This 
  training teaches the model to answer like an assistant (see [How is an LLM trained?](#how-is-an-llm-trained)).
- **2024 to 2026, generalization**: `multimodal models` also read images or sound, and `reasoning` models write 
  intermediate steps before they answer. `Open-weight` models, which anyone can download, come from many companies, 
  including Mistral AI in Europe.
- **2027, expected**: models that work alone on `longer tasks`, and more `small models` made for one task.

### What is expected in 2027

Nobody knows exactly what 2027 will bring. The table gives five expectations, from the least certain to the most certain.

<table>
  <tr>
    <th align="left" width="640">Expected in 2027</th>
    <th align="left" width="160">Certainty</th>
    <th align="left" width="200">Source</th>
  </tr>
  <tr>
    <td>Models complete <code>longer tasks</code> alone. If the trend continues, in July 2027 they succeed half of the time on tasks that take a skilled person 200 hours.</td>
    <td>Trend, very uncertain</td>
    <td><a href="https://metr.org/blog/2026-11-20-q4-2026-capability-update/">METR, 2026</a></td>
  </tr>
  <tr>
    <td>Organizations use <code>small models</code>, made for one task, at least three times more than general-purpose LLMs.</td>
    <td>Forecast</td>
    <td><a href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">Gartner, 2025</a></td>
  </tr>
  <tr>
    <td>More than 40% of the projects with AI <code>agents</code>, where a model uses tools to reach a goal, are canceled by the end of 2027, because of their cost, unclear value or poor control of risks.</td>
    <td>Forecast</td>
    <td><a href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027">Gartner, 2025</a></td>
  </tr>
  <tr>
    <td>New <code>data centers</code> start to run, to train and run the models. For example, Anthropic expects several gigawatts of new computing power from 2027.</td>
    <td>Announced by a company</td>
    <td><a href="https://www.anthropic.com/news/google-broadcom-partnership-compute">Anthropic, 2026</a></td>
  </tr>
  <tr>
    <td>In the European Union, the rules for <code>high-risk</code> uses of AI, such as employment or education, apply from 2 December 2027.</td>
    <td>Law</td>
    <td><a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai">European Commission</a></td>
  </tr>
</table>

> [!NOTE]
> This part was written in December 2026. A trend or a forecast can be wrong: only the law gives a fixed date, and it was 
> already moved once.

> [!TIP]
> **Go further**
>
> - [Large Language Models explained briefly, by 3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm/): a short lesson with animations, which gives an
>   overview of this whole course.
> - [Introduction to Large Language Models, by Google](https://developers.google.com/machine-learning/resources/intro-llms): a 45-minute module on tokens,
>   Transformers and fine-tuning.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## How is text represented?

A neural network computes with numbers, so it cannot read text directly. The text is cut into tokens, and each token 
becomes a list of numbers.

### From text to numbers

The diagram shows the four steps for one word.

<div align="center">

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../docs/images/01-what-is-an-llm/tokens.svg#gh-light-mode-only)
![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../docs/images/01-what-is-an-llm/tokens-dark.svg#gh-dark-mode-only)

</div>

1. **Text**: the input, here the word "unbelievable".
2. **Tokens**: the text is cut into `pieces`. This word gives three tokens.
3. **Numbers**: each token is replaced by its `position` in a fixed list. This number has no meaning in itself.
4. **Vectors**: each number is replaced by a **vector**, which is a `list of numbers`. The model computes with these 
   vectors.

> [!NOTE]
> The tokens and their numbers are real, and come from the `o200k_base` vocabulary of OpenAI. The values of the vectors
> are invented.

### Tokenization

**Tokenization** is the step that cuts the text into tokens. The model uses a fixed list of tokens, called the 
**vocabulary**. This list contains whole words, but also `parts of words`. The model can therefore represent any word, 
even a word that it has never seen.

In English, 100 tokens are about 75 words 
([OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)). However, this ratio 
changes with the vocabulary and with the `language`.

> For example, a 2023 study measured the tokens used by ChatGPT and GPT-4 for the same text. Italian needed about 1.6
> times more tokens than English, and Arabic 3 times more ([Petrov et al., 2023](https://arxiv.org/pdf/2305.15425.pdf)).

> [!IMPORTANT]
> The `maximum length` of a request is counted in tokens, and so is its `price` through an API. The same text can therefore
> cost more in one language than in another.

### Embeddings

The vector that represents a token is called an **embedding**. The model learns its values during training. As a 
result, tokens used in similar contexts get `similar vectors`.

We can see each vector as a point on a map. The diagram shows nine words on this map.

<div align="center">

![Map of nine words. The documents report, file and invoice are in one area, the actions send, write and read in another, and the fruits banana, apple and orange in a third. A short line links report and file, and a long dashed line links report and banana](../../docs/images/01-what-is-an-llm/embeddings.svg#gh-light-mode-only)
![Map of nine words. The documents report, file and invoice are in one area, the actions send, write and read in another, and the fruits banana, apple and orange in a third. A short line links report and file, and a long dashed line links report and banana](../../docs/images/01-what-is-an-llm/embeddings-dark.svg#gh-dark-mode-only)

</div>

1. **Close points**: "report" and "file" are used in similar sentences, so their vectors are similar.
2. **Distant points**: "report" and "banana" are rarely used in the same way, so their vectors are different.

> [!NOTE]
> The positions are invented, and the map has only two dimensions. A real vector has thousands of values.

> For example, in Llama 3, this vector has 4,096 values in the 8B model and 16,384 in the 405B model
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

The model also receives the `position` of each token, because the order of the words changes the meaning of a sentence.

> [!TIP]
> **Go further**
>
> - [Tokenizers, by Hugging Face](https://huggingface.co/learn/llm-course/en/chapter2/4): the three ways to cut a text into tokens, with code in Python.
> - [The Illustrated Word2vec, by Jay Alammar](https://jalammar.github.io/illustrated-word2vec/): how a model learns the vectors of words, explained
>   with drawings.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## How does the model compute the next token?

The vectors pass through many layers, which combine the information of the text. The last layer gives a probability to 
each possible token, and the model adds one token to the text.

### The Transformer architecture

Most LLMs use the same architecture, called the **Transformer**. Researchers at Google introduced it in 2017 
([Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762)). The diagram shows the path of the vectors through the model.

<div align="center">

![The vectors pass through many layers, made of attention and a feed-forward network. Softmax then gives the probabilities](../../docs/images/01-what-is-an-llm/transformer.svg#gh-light-mode-only)
![The vectors pass through many layers, made of attention and a feed-forward network. Softmax then gives the probabilities](../../docs/images/01-what-is-an-llm/transformer-dark.svg#gh-dark-mode-only)

</div>

1. **Vectors**: the model receives one vector for each token of the text.
2. **Attention**: each vector receives information from the `previous tokens`.
3. **Feed-forward network**: a small neural network transforms each vector `separately`.
4. **Repetition**: steps 2 and 3 form one layer. The model repeats this layer many times, with different parameters each 
   time.
5. **Softmax**: the last vector is converted into `one probability` for each token of the vocabulary.

The next parts explain attention, then softmax.

### Attention

The meaning of a word often depends on the words before it. **Attention** computes, for each token, `how much` the model 
should use each of the previous tokens. The diagram shows this for the token "it", in the sentence "The report is late 
because it needs a signature".

<div align="center">

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention.svg#gh-light-mode-only)
![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention-dark.svg#gh-dark-mode-only)

</div>

1. **The current token**: the model processes "it". Alone, this word does not say what it refers to.
2. **Strong link**: the model uses "report" a lot. The information of "report" is added to the vector of "it".
3. **Weak links**: the model uses the other previous words very little.

The model does not use the words after "it", because it must learn to predict them.

> [!NOTE]
> The diagram is simplified. Each layer computes many sets of links at the same time, called **attention heads**. Llama 3
> 8B has 32 of them per layer. Their role is often difficult to interpret.

### From scores to probabilities

The last layer gives one `score` to each token of the vocabulary. The **softmax** function converts these scores into 
probabilities. A setting called the **temperature** (T) changes the difference between high and low probabilities:

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

Here, *i* is one token, and the sum covers every token *j* of the vocabulary. The table shows the result for three 
tokens, with invented scores of 3, 2 and 1. The percentages are rounded.

<table>
  <tr>
    <th align="left" width="340">Temperature</th>
    <th align="center" width="220">“report” (3)</th>
    <th align="center" width="220">“file” (2)</th>
    <th align="center" width="220">“invoice” (1)</th>
  </tr>
  <tr>
    <td>0.5</td>
    <td align="center">87%</td>
    <td align="center">12%</td>
    <td align="center">2%</td>
  </tr>
  <tr>
    <td>1</td>
    <td align="center">67%</td>
    <td align="center">24%</td>
    <td align="center">9%</td>
  </tr>
  <tr>
    <td>2</td>
    <td align="center">51%</td>
    <td align="center">31%</td>
    <td align="center">19%</td>
  </tr>
</table>

- A `low temperature` favors the most likely token, so the answers are more stable.
- A `high temperature` gives more chances to the other tokens, so the answers are more varied.

### Generation

The model writes its answer `one token at a time`. Each new token is added to the text, and the model reads this longer 
text to predict the next token. This process is called **autoregressive** generation.

<div align="center">

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop.svg#gh-light-mode-only)
![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop-dark.svg#gh-dark-mode-only)

</div>

1. **Text**: the model receives all the text written so far.
2. **Model**: the layers compute one score for each token of the vocabulary.
3. **Probabilities**: softmax converts the scores. Here, "report" is the most likely token.
4. **Addition**: the model draws one token from the probabilities. This step is called **sampling**. The token is added 
   to the text, and the loop starts again.

The loop stops when the model produces a `special end token`, or when the text reaches a `maximum length`.

### What this changes in practice

This way of writing has two consequences for the user.

**The output varies.** The model draws each token, so the same question can receive different answers. A temperature of 0 
always takes the most likely token, but it does not guarantee identical answers.

> For example, in one experiment at temperature 0, 1,000 identical requests gave 80 different texts. The server grouped
> the requests in different ways, and this changed the calculations slightly
> ([Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)).

**Intermediate steps help.** The model reads everything that it writes. A **reasoning model** is trained to write 
intermediate steps before its answer, and it can use these steps to find a better answer.

> For example, on the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against
> 12% by GPT-4o ([OpenAI, 2024](https://openai.com/index/learning-to-reason-with-llms/)).

> [!NOTE]
> The model writes one token at a time, but it can prepare the next words. Anthropic observed one of its models choosing a
> rhyme before it wrote the line that ends with this rhyme
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

> [!TIP]
> **Go further**
>
> - [Transformer Explainer, by Georgia Tech](https://poloclub.github.io/transformer-explainer/): a small model that runs in the browser. We can type
>   a text, change the temperature, and see the probabilities change.
> - [The Illustrated Transformer, by Jay Alammar](https://jalammar.github.io/illustrated-transformer/): every step of the architecture, with drawings.
>   It describes the first Transformer, made for translation.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How is an LLM trained?

Training has two stages. Pre-training teaches the model to predict text, and post-training turns this model into an 
assistant.

### The two stages of training

The diagram shows the two stages, and what each one produces.

<div align="center">

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-what-is-an-llm/training.svg#gh-light-mode-only)
![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-what-is-an-llm/training-dark.svg#gh-dark-mode-only)

</div>

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: the result of pre-training. It can continue any text.
3. **Feedback**: examples of good answers, and rankings of several answers to the same question.
4. **Assistant**: the result of post-training. It can follow instructions.

### Pre-training

During pre-training, the model reads real text and predicts each next token. The diagram shows the four steps, which are 
repeated on very large amounts of text. Here, the real text is "Please find attached the report".

<div align="center">

![Loop of pre-training. The text Please find attached the enters the model. The model gives only 5% to the token report. The loss compares this answer with the real next token, report. An arrow goes back to the model and adjusts its parameters, so that report gets more than 5% next time](../../docs/images/01-what-is-an-llm/pre-training-loop.svg#gh-light-mode-only)
![Loop of pre-training. The text Please find attached the enters the model. The model gives only 5% to the token report. The loss compares this answer with the real next token, report. An arrow goes back to the model and adjusts its parameters, so that report gets more than 5% next time](../../docs/images/01-what-is-an-llm/pre-training-loop-dark.svg#gh-dark-mode-only)

</div>

1. **Text**: the model receives the beginning of a real text.
2. **Prediction**: the model gives a probability to each possible token. Here, "report" gets only 5%, an invented value.
3. **Error**: the **loss** measures the error. It is high when the real token had a low probability.
4. **Adjustment**: an algorithm called **gradient descent** adjusts the parameters to `reduce the loss`.

`Nobody has to label the data`, because the correct answer is already in the text: it is the next token. This is 
**self-supervised** learning. To predict well, the model must learn grammar, facts and patterns of reasoning.

The result is a **base model**. It continues a text, but it does not reliably follow an instruction.

> For example, a base model that receives a question may continue with other questions, instead of an answer.

### Post-training

Post-training teaches the model to behave like an assistant. The model learns from `examples of good answers`, and from 
`feedback` that shows which answers are better.

A well-known method is **RLHF** (reinforcement learning from human feedback):

1. People rank several answers to the same question.
2. A second model learns to predict these rankings.
3. The LLM is trained to write answers that this second model ranks highly.

> For example, in 2022, people preferred the answers of InstructGPT, with 1.3 billion parameters, to those of GPT-3, with
> 175 billion ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)). The smaller model was better because of its
> post-training.

### After training

After training, the parameters are `fixed`. Using the model is called **inference**, and it does not change the 
parameters. A conversation therefore teaches `nothing` to the model.

> [!WARNING]
> A provider may still store conversations, and use them to train a later model. This depends on its terms and on our
> settings.

> [!TIP]
> **Go further**
>
> - [Deep Dive into LLMs like ChatGPT, by Andrej Karpathy](https://www.youtube.com/watch?v=7xTGNNLPyMI): a video of more than three hours on
>   the whole training, for a general audience.
> - [Illustrating RLHF, by Hugging Face](https://huggingface.co/blog/rlhf): the three steps of RLHF, with diagrams. The article is from 2022, and newer
>   methods exist.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## What is the difference between a model and an application?

A model only reads and writes tokens. An application calls the model, and adds the functions that we use every day.

### The role of each part

For example, ChatGPT is not a model. It is an application that calls a model, and adds instructions, memory and tools. 
The diagram shows the role of each part.

<div align="center">

![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg#gh-light-mode-only)
![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app-dark.svg#gh-dark-mode-only)

</div>

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens. It does nothing else.
3. **Memory**: text saved by the application. The application adds it to the text sent to the model when it is useful.
4. **Tools**: functions run by the application, such as a web search. The model asks for a tool, the application runs it, 
   and the result is added to the text that the model reads.

### A model without memory

The model is **stateless**: it keeps nothing between two requests. This is why the application usually sends the 
`whole conversation` again each time 
([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)). The diagram shows 
two requests of the same conversation.

<div align="center">

![Two requests of one conversation. In the first request, the model receives: the meeting is on Monday, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: when is the meeting? It answers: on Monday](../../docs/images/01-what-is-an-llm/no-memory.svg#gh-light-mode-only)
![Two requests of one conversation. In the first request, the model receives: the meeting is on Monday, and answers: noted. The model then keeps nothing. In the second request, it receives the first message, its own answer and the new question: when is the meeting? It answers: on Monday](../../docs/images/01-what-is-an-llm/no-memory-dark.svg#gh-dark-mode-only)

</div>

1. **First request**: the model receives the first message, and answers.
2. **Between the requests**: the model keeps nothing, not even its own answer.
3. **Second request**: the application sends the old messages again, with the new question at the end. The model finds 
   the answer in this text.

> [!NOTE]
> An application can change its model without changing its interface. The user does not always know which model answers.

> [!TIP]
> **Go further**
>
> - [Building A Generative AI Platform, by Chip Huyen](https://huyenchip.com/2024/07/25/genai-platform.html): the parts that a company adds around
>   a model, one after another: data, security, choice of the model, and actions.
> - [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents): how to give tools and memory to a model.
>   This article prepares the lesson on agents.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Why does an LLM need so much computing power?

An LLM does billions of calculations for each token, with billions of parameters. It therefore needs a processor that does many
calculations at the same time, and a memory that is large and fast. This is why everyone talks about GPUs.

### CPU and GPU

A computer calculates with processors. A processor contains **cores**, which are units that calculate at the same time. There
are two main types of processors:

- The **CPU** (central processing unit) is the main processor of every computer. It runs the system and the applications, so
  it must do many `different tasks`, one after another, very fast.
- The **GPU** (graphics processing unit) was first made to draw images. The color of each pixel is a small calculation, and
  the GPU does a very large number of them `at the same time`. It is often on a separate **graphics card**.

<div align="center">

![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../docs/images/01-what-is-an-llm/cpu-and-gpu.svg#gh-light-mode-only)
![A CPU and a GPU side by side. The CPU has a few large squares: a few powerful cores, for different tasks, very fast. The GPU has many small squares: thousands of small cores, for the same calculation, many times](../../docs/images/01-what-is-an-llm/cpu-and-gpu-dark.svg#gh-dark-mode-only)

</div>

> For example, the Intel Core Ultra 7 270K Plus, a CPU for desktop computers, has 24 cores
> ([Intel](https://newsroom.intel.com/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors)).
> The GeForce RTX 5090, a graphics card for the general public, has 21,760
> ([NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/)).

However, we cannot compare these two numbers directly, because a core of a GPU is much simpler than a core of a CPU. A GPU
also does not replace the CPU: the CPU runs the program, and gives the large calculations to the GPU.

### Why LLMs use GPUs

A neural network repeats the same small calculation: `multiply` a number by a weight, then `add` the results. In one layer,
most of these calculations do not depend on each other, so a GPU can do thousands of them at the same time.

This is useful twice:

- **For training**, the model reads trillions of tokens, and adjusts its parameters many times. One GPU is not enough.
- **For inference**, the model must answer quickly, and a provider answers many users at the same time.

> For example, Meta trained Llama 3 405B with up to 16,000 GPUs
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

> [!NOTE]
> GPUs are not the only solution. Some companies design chips only for AI, such as the TPU (tensor processing unit) of
> Google. The principle is the same: many calculations at the same time, and a fast memory.

### The calculations behind one answer

For each new token, the model does about `two operations per parameter`: one multiplication and one addition
([How to Scale Your Model](https://jax-ml.github.io/scaling-book/inference)).

> For example, a model with 8 billion parameters needs about 16 billion operations for one token. An answer of 500 tokens
> needs about 8,000 billion operations, and the model must also read the question.

### The memory that a model needs

Before the first token, all the parameters must be loaded in memory. The size depends on the number of parameters, and on the
precision of each one:

```math
\text{memory} = \text{number of parameters} \times \text{size of one parameter}
```

A parameter often takes 16 bits, which is 2 bytes. We can also store it with fewer bits, for example 4 bits, or 0.5 byte. This
is called **quantization**. The model becomes `smaller and faster`, but it can lose some quality.

The table gives the memory for the parameters of four models
([Hugging Face](https://huggingface.co/blog/llama31), [Ollama](https://ollama.com/library/qwen2.5/tags)). A gigabyte (GB) is
one billion bytes.

<table>
  <tr>
    <th align="left" width="260">Model</th>
    <th align="center" width="170">Parameters</th>
    <th align="center" width="150">In 16 bits</th>
    <th align="center" width="150">In 4 bits</th>
    <th align="left" width="270">On a PC with 16 GB of memory</th>
  </tr>
  <tr>
    <td>Qwen2.5 1.5B</td>
    <td align="center">1.5 billion</td>
    <td align="center">3 GB</td>
    <td align="center">1 GB</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td>Llama 3.1 8B</td>
    <td align="center">8 billion</td>
    <td align="center">16 GB</td>
    <td align="center">4 GB</td>
    <td>Only in 4 bits</td>
  </tr>
  <tr>
    <td>Llama 3.1 70B</td>
    <td align="center">70 billion</td>
    <td align="center">140 GB</td>
    <td align="center">35 GB</td>
    <td>No</td>
  </tr>
  <tr>
    <td>Llama 3.1 405B</td>
    <td align="center">405 billion</td>
    <td align="center">810 GB</td>
    <td align="center">203 GB</td>
    <td>No</td>
  </tr>
</table>

The real need is higher, because the model also stores calculations about the text of the conversation. The system and the other
applications of the PC use memory too.

### Why it is difficult on a PC

The first limit is the `size` of the memory, as the table shows. The second limit is its `speed`. For each token, the processor
must read the parameters from the memory. On a PC, the processor often waits for the memory. The diagram compares a PC with the RTX 5090, which has its own memory of 32 GB.

<div align="center">

![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../docs/images/01-what-is-an-llm/memory-speed.svg#gh-light-mode-only)
![The path of the parameters for each token. On a PC, a thin arrow goes from the memory to the CPU, at 50 to 90 GB per second. On a graphics card, a thick arrow goes from the memory to the GPU, at 1,792 GB per second](../../docs/images/01-what-is-an-llm/memory-speed-dark.svg#gh-dark-mode-only)

</div>

1. **Memory**: it contains all the parameters of the model.
2. **Transfer**: the parameters go to the processor again for each token. The speed is in gigabytes per second (GB/s)
   ([Corsair](https://www.corsair.com/explorer/diy-builder/how-tos/cpu-vs-gpu-for-local-ai-what-actually-makes-it-faster/),
   [Vast.ai](https://vast.ai/article/nvidia-geforce-rtx-5090-specs-everything-you-need-to-know)).
3. **Processor**: it calculates the next token with these parameters.

The maximum speed of an answer is the speed of the memory, divided by the size of the model.

> For example, Llama 3.1 8B in 4 bits takes 4 GB. The PC writes at most 12 to 22 tokens per second, and the graphics card at
> most 448. The 70B version takes 35 GB, so it is too large for this graphics card. A PC with enough memory writes at most 1
> to 3 tokens per second.

The largest models therefore run on servers with several GPUs. For example, the files of DeepSeek-V4-Pro take 865 GB
([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)). One DGX B300 server from NVIDIA has 8 GPUs and 2,300 GB
of GPU memory ([NVIDIA](https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html)).

> [!NOTE]
> These calculations are simplified. Some models, called **mixture of experts**, use only a part of their parameters for each
> token. DeepSeek-V4-Pro uses 49 billion of its 1.6 trillion parameters. The model is then faster, but all the parameters must
> still be in memory.

A small model can run on a PC, without a graphics card. In the [lab](lab/README.md), we run Qwen2.5 1.5B, the first model of the
table. It is much less capable than the models of ChatGPT or Claude, but it works in the same way.

> [!TIP]
> **Go further**
>
> - [Parallelization, by John Hewitt, Columbia University](https://www.cs.columbia.edu/~johnhew/coms4705/lecs-html/lec_5_parallelization.html): lecture notes on
>   GPUs and neural networks, for students who know matrices.
> - [Mastering LLM Techniques: Inference Optimization, by NVIDIA](https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization): why memory limits the
>   speed of an LLM. This article is technical.

<p>
  <img alt="" src="../../docs/images/sections/section-7.svg" width="100%">
</p>

## Which types of models exist?

We can compare models in two ways: by access to their parameters, and by their level of capability.

### Closed- and open-weight models

There are roughly `two categories` of models:

- `Closed-weight` models: the parameters stay with the provider. We can only use the model through an application or an 
  API (a service that our programs can call), on the provider's hardware.
- `Open-weight` models: we can download the parameters, and run the model on our own hardware. We can also continue the 
  training on our own data, which is called **fine-tuning**. The original training data is not always provided.

The best-known models are closed-weight, such as GPT from `OpenAI` and Claude from `Anthropic`. Other models are less 
well-known to the general public, but increasingly used in development and automation. Examples include DeepSeek and Qwen 
(China), and Mistral (Europe).

The diagram classifies examples of providers by their main language models, in December 2026. One provider can offer both 
categories: OpenAI, for example, published the open-weight model gpt-oss 
([OpenAI, 2025](https://openai.com/index/introducing-gpt-oss/)).

<div align="center">

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../docs/images/01-what-is-an-llm/open-and-closed.svg#gh-light-mode-only)
![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../docs/images/01-what-is-an-llm/open-and-closed-dark.svg#gh-dark-mode-only)

</div>

> [!NOTE]
> This classification can change with each new model. Each open-weight model also has its own `license`, and some licenses
> limit commercial use. We must read the license before we use a model in a company.

> [!IMPORTANT]
> Open-weight does not mean small. Gemma 4 E2B can run on a laptop
> ([Google](https://developers.google.com/edge/litert-lm/models/gemma-4)). DeepSeek-V4-Pro has 1.6 trillion parameters
> ([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)), and needs very expensive hardware. However, models, CPUs
> and GPUs are `increasingly optimized`, so running a model ourselves becomes easier.

### Low-tier, mid-tier and frontier models

We can also classify models into three levels, called tiers. The main differences are the **autonomy**, which is 
the ability to complete a task in many steps without help, and the `computing power` that the model needs.

<div align="center">

![Comparison of three tiers. Low-tier: sorts an email, in one step, with low computing power. Mid-tier: fixes a bug in a program, in several steps, with medium computing power. Frontier: builds a whole application, in many steps, with high computing power](../../docs/images/01-what-is-an-llm/model-tiers.svg#gh-light-mode-only)
![Comparison of three tiers. Low-tier: sorts an email, in one step, with low computing power. Mid-tier: fixes a bug in a program, in several steps, with medium computing power. Frontier: builds a whole application, in many steps, with high computing power](../../docs/images/01-what-is-an-llm/model-tiers-dark.svg#gh-dark-mode-only)

</div>

Each dot is one step that the model completes without help. The number of dots and the length of the bars are only an 
illustration.

#### How we pay for computing power

The way we pay depends on where the model runs:

- **Through an API**: the provider runs the model, and we pay a `price per token`. Closed-weight models always 
  run on the hardware of a provider.
- **On our own servers**: we run an open-weight model, so there is no price per token. We pay for the `hardware`, the 
  electricity and the people who maintain it, even when nobody uses the model.

An open-weight model can also be used through the API of a provider. We then pay a price per token.

#### Low-tier models

These models are `fast`, and need little computing power. They are effective for simple tasks that do 
not require much autonomy. Many open-weight ones can run on small-scale hardware.

#### Mid-tier models

These models offer `greater autonomy`, but they are not always at the top of benchmarks, which are standard tests used to 
compare models.

- They are useful for the daily tasks of a developer.
- Through an API, they cost much more than low-tier models, but remain affordable.
- On our own servers, the open-weight ones need very expensive hardware.

#### Frontier models

These models are the `flagship` models of the providers.

- They are the most capable and the most autonomous.
- They also need the most computing power, so they are the most expensive, through an API or on our own servers.

Some providers offer several frontier models. We can then call the most powerful ones `Frontier+`: they are made for the
hardest and longest tasks, and they cost more than the other frontier models.

#### Examples of prices through an API

The tokens that the model writes (output) cost more than the tokens that it reads (input). The table compares the 
closed-weight models of two providers in December 2026, in dollars per million tokens ($/Mtk) 
([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).

In the same tier, prices can be different from one provider to another. Some models also cost more for very long requests.

> [!NOTE]
> These prices are only an indication, and they change often. They are here to give an idea of how much AI costs.

<table>
  <tr>
    <th align="left" width="120">Tier</th>
    <th align="left" width="180">OpenAI</th>
    <th align="center" width="240">Input / output ($/Mtk)</th>
    <th align="left" width="220">Anthropic</th>
    <th align="center" width="240">Input / output ($/Mtk)</th>
  </tr>
  <tr>
    <td>Low</td>
    <td>GPT-6 Luna</td>
    <td align="center">0.10$ / 0.50$</td>
    <td>Claude Haiku 5.5</td>
    <td align="center">0.10$ / 0.50$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>GPT-6.1 Terra</td>
    <td align="center">1$ / 5$</td>
    <td>Claude Sonnet 5.6</td>
    <td align="center">2$ / 10$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>GPT-6.2 Sol</td>
    <td align="center">2$ / 10$</td>
    <td>Claude Opus 5.6</td>
    <td align="center">4$ / 20$</td>
  </tr>
  <tr>
    <td>Frontier+</td>
    <td>GPT-6.3 Astra</td>
    <td align="center">8$ / 40$</td>
    <td>Claude Fable 5.2</td>
    <td align="center">8$ / 40$</td>
  </tr>
</table>

Many open-weight models are also available through an API. This table gives the tier of four of them, and their price on the 
API of the provider that created each model ([Mistral AI](https://docs.mistral.ai/inference/pricing), 
[DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [Z.ai](https://docs.z.ai/guides/overview/pricing), 
[Moonshot AI](https://platform.kimi.ai/)).

<table>
  <tr>
    <th align="left" width="140">Tier</th>
    <th align="left" width="260">Open-weight model</th>
    <th align="left" width="240">Provider</th>
    <th align="center" width="180">Input ($/Mtk)</th>
    <th align="center" width="180">Output ($/Mtk)</th>
  </tr>
  <tr>
    <td>Low</td>
    <td>Mistral 5 Flash</td>
    <td>Mistral AI (France)</td>
    <td align="center">0.21$</td>
    <td align="center">0.60$</td>
  </tr>
  <tr>
    <td>Low</td>
    <td>DeepSeek-V4.1-Flash</td>
    <td>DeepSeek (China)</td>
    <td align="center">0.30$</td>
    <td align="center">1.20$</td>
  </tr>
  <tr>
    <td>Low</td>
    <td>GLM-5.4</td>
    <td>Z.ai (China)</td>
    <td align="center">1.40$</td>
    <td align="center">4.40$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>Kimi K3.1 Pro</td>
    <td>Moonshot AI (China)</td>
    <td align="center">2$</td>
    <td align="center">10$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>None in December 2026</td>
    <td>–</td>
    <td align="center">–</td>
    <td align="center">–</td>
  </tr>
</table>

Another company can also run these models, at a different price. DeepSeek costs half as much outside peak hours. On our own 
servers, there is no price per token.

To choose the tier, we used an independent index of capability, in December 2026 
([Artificial Analysis](https://artificialanalysis.ai/leaderboards/models)). Each open-weight model has the tier of the 
closed-weight model with the `closest score`:

- **Low**: Mistral 5 Flash and GLM-5.4 score 37, and DeepSeek-V4.1-Flash 40. The closest model is Claude Haiku 5.5, with 34.
- **Mid**: Kimi K3.1 Pro scores 43. The closest model is GPT-6.1 Terra, with 47.
- **Frontier**: the closed-weight models score from 54 to 65. No open-weight model reaches this level.

> [!NOTE]
> These tiers are not an official standard, and they depend on the point of view. For example, we can place Claude Opus and
> Claude Fable in the same frontier tier, or in two different tiers, as in this table. A frontier model of today can
> also be a mid-tier model next year.

> [!TIP]
> **Go further**
>
> - [Open-weight models are not enough, by Stanford HAI](https://hai.stanford.edu/news/open-weight-models-arent-enough-we-need-truly-open-source-ai-models-for-science-and-society): the difference between
>   a model that we can download and a model that is really open source. It defends one point of view.
> - [The Open Source AI Definition, by the Open Source Initiative](https://opensource.org/ai): the four freedoms that an open source AI
>   system must give.

<p>
  <img alt="" src="../../docs/images/sections/section-8.svg" width="100%">
</p>

## Key points

- An LLM gives a probability to each possible next token, and writes its answer one token at a time.
- The text becomes tokens, then vectors. The layers of the Transformer combine these vectors with attention.
- Pre-training teaches the model to predict text. Post-training teaches it to behave like an assistant.
- After training, the parameters are fixed. Memory and tools come from the application, not from the model.
- An LLM repeats billions of simple calculations for each token. A GPU does many of them at the same time, and needs a large 
  and fast memory.
- Open-weight models can be downloaded, and closed-weight models cannot. A higher tier brings more autonomy, but needs 
  more computing power.

The next lesson, [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md), explains the context 
window and the limits of LLMs.

## Sources

The links of the "Go further" notes were checked on 2026-12-28.

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [Gemma 4 on LiteRT-LM, by Google](https://developers.google.com/edge/litert-lm/models/gemma-4), checked on 2026-12-25
- [Introducing gpt-oss, by OpenAI](https://openai.com/index/introducing-gpt-oss/), checked on 2026-12-25
- [DeepSeek-V4-Pro model card and files](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), checked on 2026-12-28
- [Mistral Large 4 is now open weight, by Mistral AI](https://mistral.ai/news/mistral-large-4-oss/), checked on 2026-12-25
- [Kimi K3.1 Pro model card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), checked on 2026-12-25
- [GLM-5.3 model card](https://huggingface.co/zai-org/GLM-5.3), checked on 2026-12-25
- [Gemma models overview, by Google](https://ai.google.dev/gemma/docs/core), checked on 2026-12-25
- [Qwen models and their licenses, by innFactory](https://innfactory.ai/en/ai-models/qwen/), checked on 2026-12-25
- [Amazon Nova model guide, by Beam](https://beam.ai/llm/amazon-nova/), checked on 2026-12-25
- [What Anthropic publishes and what it holds back, by Sulat](https://news.sulat.com/2026/12/25/anthropic-open-research/), checked on 2026-12-25
- [What are tokens and how to count them, by OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), checked on 2026-12-25
- [gpt-tokenizer, used for the tokens in the diagram, with the o200k_base vocabulary](https://www.npmjs.com/package/gpt-tokenizer), checked on 2026-12-25
- [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/pdf/2305.15425.pdf), checked on 2026-12-25
- [Attention Is All You Need](https://arxiv.org/pdf/1706.03762), checked on 2026-12-25
- [Defeating Nondeterminism in LLM Inference, by Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), checked on 2026-12-25
- [Learning to reason with LLMs, by OpenAI](https://openai.com/index/learning-to-reason-with-llms/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
- [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155), checked on 2026-12-25
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-28
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-28
- [Pricing, by Mistral AI](https://docs.mistral.ai/inference/pricing), checked on 2026-12-28
- [Models and pricing, by DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), checked on 2026-12-28
- [Pricing, by Z.ai](https://docs.z.ai/guides/overview/pricing), checked on 2026-12-28
- [Kimi API platform, by Moonshot AI](https://platform.kimi.ai/), checked on 2026-12-28
- [Model leaderboard, by Artificial Analysis](https://artificialanalysis.ai/leaderboards/models), checked on 2026-12-28
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Small, task-specific AI models by 2027, by Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models), checked on 2026-12-28
- [AI Act, by the European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), checked on 2026-12-28
- [Capability update, fourth quarter of 2026, by METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), checked on 2026-12-28
- [Canceled agentic AI projects by 2027, by Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), checked on 2026-12-28
- [New computing power with Google and Broadcom, by Anthropic](https://www.anthropic.com/news/google-broadcom-partnership-compute), checked on 2026-12-28
- [Intel Core Ultra 200S Plus processors, by Intel](https://newsroom.intel.com/client-computing/intel-announces-new-intel-core-ultra-200s-plus-series-desktop-processors), checked on 2026-12-28
- [GeForce RTX 5090, by NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/), checked on 2026-12-28
- [Memory speed of the RTX 5090, by Vast.ai](https://vast.ai/article/nvidia-geforce-rtx-5090-specs-everything-you-need-to-know), checked on 2026-12-28
- [The difference between a CPU and a GPU, by NVIDIA](https://blogs.nvidia.com/blog/2009/12/16/whats-the-difference-between-a-cpu-and-a-gpu), checked on 2026-12-28
- [The difference between GPUs and CPUs, by AWS](https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/), checked on 2026-12-28
- [CPU and GPU for local AI, by Corsair](https://www.corsair.com/explorer/diy-builder/how-tos/cpu-vs-gpu-for-local-ai-what-actually-makes-it-faster/), checked on 2026-12-28
- [How to Scale Your Model, chapter on inference](https://jax-ml.github.io/scaling-book/inference), checked on 2026-12-28
- [Memory for Llama 3.1, by Hugging Face](https://huggingface.co/blog/llama31), checked on 2026-12-28
- [Sizes of Qwen2.5, by Ollama](https://ollama.com/library/qwen2.5/tags), checked on 2026-12-28
- [DGX B300 user guide, by NVIDIA](https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html), checked on 2026-12-28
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
