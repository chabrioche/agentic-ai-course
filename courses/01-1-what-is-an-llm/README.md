<h1><img alt="What is an LLM?" src="../../docs/images/01-1-what-is-an-llm/header.svg" width="100%"></h1>

**What is a large language model, and how does it work?**

A large language model (LLM) is a `neural network` trained to `predict` the `next token` of a text. After
[What is AI?](../01-0-what-is-ai/README.md), this lesson follows the path of a text through an LLM: how the model reads it, computes an 
answer, and learned to do this.

## What you will learn

1. Define an LLM
2. Explain how a text becomes numbers
3. Describe the path from these numbers to the next token
4. Distinguish the training of a model from its use
5. Know the main steps in the history of LLMs

> [!WARNING]
> Although these mechanisms have existed for a "long time", now (28/12/26) they are evolving
> **extremely rapidly**. In this chapter, we will cover the **key concepts**; however, to
> explore further, the "Go further" `notes` at the end of each section point to additional articles.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is an LLM?

An LLM is a program that writes text by predicting what comes next. It learned to do this from very large amounts of
text.

### Definition

An LLM reads and writes **tokens**. A token is a word or a part of a word.

The model is a function based on `probabilities`. It takes a sequence of tokens, and returns a probability for every
token that could come next.

> For example, after "The filter removes the", the token "noise" gets a high probability, and the token "banana" 
> gets a very low one.

> [!NOTE]
> Many examples of this lesson come from `signal processing`. A **signal** is a quantity that changes over time, such as a
> sound or the vibration of a machine. **Noise** is the part of a signal that we do not want. A **filter** keeps a part of a
> signal, and reduces the rest.

### From one token to a full answer

An LLM predicts only one token at a time. To write a full answer, it repeats the same three steps:

1. It reads all the text written so far.
2. It chooses the next token from the probabilities.
3. It adds this token to the text, and starts again.

> For example, "The filter removes the" becomes "The filter removes the noise". The model then predicts the token after
> "noise".

### Why "Large" Language Models

"Large" describes two things: the `number of parameters` and the `amount of training data`.

A **parameter** is a number that the model adjusts during training. An LLM has billions of them, but there is no official 
threshold.

> For example, Llama 3 405B, published in 2024, has 405 billion parameters. It was trained on 15.6 trillion tokens
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

### One model for many tasks

An LLM is a **foundation model**: a large model trained on general data, which can be the base of many different applications.

> For example, the same LLM can summarize a measurement report, translate it or write a program.

In engineering professions, an LLM can write `technical content` from what it learned during training. With the right
[application](../01-2-run-and-choose-an-llm/README.md#what-is-the-difference-between-a-model-and-an-application), it can
also use `tools` to check its own work and correct it.

> For example, an LLM writes a small program that filters a signal, and its tests. The application runs the tests and sends the errors back to 
> the model, which corrects the program.

> [!TIP]
> **Go further**
>
> - [Large Language Models explained briefly, by 3Blue1Brown](https://www.3blue1brown.com/lessons/mini-llm/): a short lesson with animations, which gives an
>   overview of this whole lesson.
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

![The word demodulation is cut into three tokens: dem, od and ulation. Each token becomes a number, then a vector](../../docs/images/01-1-what-is-an-llm/tokens.svg#gh-light-mode-only)
![The word demodulation is cut into three tokens: dem, od and ulation. Each token becomes a number, then a vector](../../docs/images/01-1-what-is-an-llm/tokens-dark.svg#gh-dark-mode-only)

**Figure 1.** From a word to vectors. Read from top to bottom: each line shows the same word in a new form.

</div>

1. **Text**: the input, here the word "demodulation". It means the recovery of a message from a radio signal.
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
> The `maximum length` of a request is counted in tokens, and so is its `price` when a provider runs the model. The same text can therefore
> cost more in one language than in another.

### Embeddings

The vector that represents a token is called an **embedding**. The model learns its values during training. As a 
result, tokens used in similar contexts get `similar vectors`.

We can see each vector as a point on a map. The diagram shows nine words.

<div align="center">

![Map of nine words. The parts of a signal noise, echo and peak are in one area, the actions filter, record and measure in another, and the fruits banana, apple and orange in a third. A short line links noise and echo, and a long dashed line links noise and banana](../../docs/images/01-1-what-is-an-llm/embeddings.svg#gh-light-mode-only)
![Map of nine words. The parts of a signal noise, echo and peak are in one area, the actions filter, record and measure in another, and the fruits banana, apple and orange in a third. A short line links noise and echo, and a long dashed line links noise and banana](../../docs/images/01-1-what-is-an-llm/embeddings-dark.svg#gh-dark-mode-only)

**Figure 2.** Each point is the vector of one word. Two points are close when the words have close meanings.

</div>

1. **Close points**: "noise" and "echo" are used in similar sentences, so their vectors are similar.
2. **Distant points**: "noise" and "banana" are rarely used in the same way, so their vectors are different.

> [!NOTE]
> The positions are invented, and the map has only two dimensions. A real vector has many more.

> For example, in Llama 3, a vector has 4,096 values in the 8B model and 16,384 in the 405B model ([Llama 3
> paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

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

### Inside a neural network

An LLM is a neural network. This network is made of small calculation units, called **neurons**. The neurons are organized in layers, and
`connections` link each layer to the next one.

The diagram shows a very small network that predicts the token after "The filter removes the".

<div align="center">

![A small neural network. The words "The filter removes the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: noise 67%, echo 24%, peak 9%. Thick lines show the strongest connections](../../docs/images/01-1-what-is-an-llm/neural-network.svg#gh-light-mode-only)
![A small neural network. The words "The filter removes the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: noise 67%, echo 24%, peak 9%. Thick lines show the strongest connections](../../docs/images/01-1-what-is-an-llm/neural-network-dark.svg#gh-dark-mode-only)

**Figure 3.** A small neural network that predicts the next token. Read from left to right: each circle in the middle is a neuron, and each line is a connection.

</div>

1. **Text**: the tokens enter the network as numbers, which come from their vectors.
2. **Connections**: each line sends a number to the next layer, and multiplies it by a `weight`.
3. **Neurons**: each neuron adds the numbers that it receives, and sends a result to the next layer.
4. **Next token**: the last layer gives a `probability` to each possible token. Here, "noise" is the most likely.

The weights are `parameters` of the model. This small network has 60 of them.

The thick lines show the paths that contribute the most to "noise". However, the model does not choose one path. It 
computes `all the connections`, and some of them count more than others.

A simple digital filter does the same calculation as steps 2 and 3: it `multiplies` each measurement by a weight, then `adds` 
the results.

> For example, a filter replaces the measurements 4, 8 and 6 by their average. Each weight is 1/3, and the result is 6. This
> reduces the fast variations, so it reduces a part of the noise.

There are two differences. An engineer often chooses the weights of a filter, but an LLM learns its weights from data. A 
neuron also applies one more function to its result, and this function lets the network learn more complex relations.

> [!NOTE]
> The diagram is simplified, and its values are invented.

### The Transformer architecture

Most LLMs use the same architecture, called the **Transformer**. Researchers at Google introduced it in 2017 
([Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762)). The diagram shows the path of the vectors through the model.

<div align="center">

![The vectors pass through many layers, made of attention and a feed-forward network. Softmax then gives the probabilities](../../docs/images/01-1-what-is-an-llm/transformer.svg#gh-light-mode-only)
![The vectors pass through many layers, made of attention and a feed-forward network. Softmax then gives the probabilities](../../docs/images/01-1-what-is-an-llm/transformer-dark.svg#gh-dark-mode-only)

**Figure 4.** The path of the vectors in a Transformer, from left to right. The large box is one layer.

</div>

1. **Vectors**: the model receives one vector for each token of the text.
2. **Attention**: each vector receives information from the `previous tokens`.
3. **Feed-forward network**: a small neural network transforms each vector `separately`.
4. **Repetition**: steps 2 and 3 form one layer. The model repeats this layer many times, with different parameters each 
   time.
5. **Softmax**: the last vector is converted into `one probability` for each token of the vocabulary.

### Attention

The meaning of a word often depends on the words before it. For each token, **attention** computes `how much` the model
should use each of the previous tokens. The diagram shows this for the token "it", in the sentence "The signal is noisy,
so it needs a filter".

<div align="center">

![In the sentence "The signal is noisy, so it", a strong link goes from "it" back to "signal", and weak links go to the other words](../../docs/images/01-1-what-is-an-llm/attention.svg#gh-light-mode-only)
![In the sentence "The signal is noisy, so it", a strong link goes from "it" back to "signal", and weak links go to the other words](../../docs/images/01-1-what-is-an-llm/attention-dark.svg#gh-dark-mode-only)

**Figure 5.** Attention for the token "it". The thicker the line, the more the model uses the other token.

</div>

1. **The current token**: the model processes "it". Alone, this word does not say what it refers to.
2. **Strong link**: the model uses "signal" a lot. The information of "signal" is added to the vector of "it".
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

Here, *i* is one token, and the sum covers every token *j* of the vocabulary. The diagram shows the result for three tokens,
"noise", "echo" and "peak", with invented scores of 3, 2 and 1. The percentages are rounded.

<div align="center">

![Three bar charts for three tokens. At temperature 0.5: noise 87%, echo 12%, peak 2%. At 1: noise 67%, echo 24%, peak 9%. At 2: noise 51%, echo 31%, peak 19%](../../docs/images/01-1-what-is-an-llm/temperature.svg#gh-light-mode-only)
![Three bar charts for three tokens. At temperature 0.5: noise 87%, echo 12%, peak 2%. At 1: noise 67%, echo 24%, peak 9%. At 2: noise 51%, echo 31%, peak 19%](../../docs/images/01-1-what-is-an-llm/temperature-dark.svg#gh-dark-mode-only)

**Figure 6.** Probabilities of the same three tokens for three temperatures T. When T increases, the bars become closer to each other.

</div>

- A `low temperature` favors the most likely token, so the answers are more stable.
- A `high temperature` gives more chances to the other tokens, so the answers are more varied.

### Generation

The model repeats the whole calculation for `each token` of its answer. This process is called **autoregressive**
generation.

<div align="center">

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-1-what-is-an-llm/writing-loop.svg#gh-light-mode-only)
![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-1-what-is-an-llm/writing-loop-dark.svg#gh-dark-mode-only)

**Figure 7.** The model writes one token at each pass. The arrow at the bottom sends this token back to the text.

</div>

1. **Text**: the model receives all the text written so far.
2. **Model**: the layers compute the scores.
3. **Probabilities**: softmax converts these scores. Here, "noise" is the most likely token.
4. **Addition**: the model draws one token from the probabilities. This step is called **sampling**. The token is added
   to the text, and the loop starts again.

> [!NOTE]
> In signal processing, **sampling** has another meaning: we measure a signal at regular intervals, for example 1,000 times 
> per second. Here, the model draws a token at random, and the probabilities guide the draw.

We can see this loop in an application. In this example, we ask a question to Qwen3.5 2B, a small model that runs on our own computer, in
[OpenCode](https://opencode.ai/docs/):

<div align="center">

<img alt="An example of a session in OpenCode. We ask what a low-pass filter removes from a signal. The answer is not finished: it stops in the middle of the second sentence, and the bottom of the screen shows that the model is still working" src="../../docs/images/01-1-what-is-an-llm/opencode-generation.png" width="720">

</div>

The answer appears `piece by piece`, because each token is shown as soon as the model has chosen it. In the picture, the model is still writing its second
sentence. On our computer, this model writes about 14 tokens per second.

The loop stops when the model produces a `special end token`, or when the text reaches a `maximum length`.

### What this changes in practice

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

The diagram shows what each stage produces.

<div align="center">

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-1-what-is-an-llm/training.svg#gh-light-mode-only)
![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-1-what-is-an-llm/training-dark.svg#gh-dark-mode-only)

**Figure 8.** The two stages of training. Each stage gives new data to the model, and the second one starts with the result of the first.

</div>

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: the result of pre-training. It can continue any text.
3. **Feedback**: examples of good answers, and rankings of several answers to the same question.
4. **Assistant**: the result of post-training. It can follow instructions.

### Pre-training

The model reads real text and predicts each next token. It repeats the four steps of the diagram on very large amounts
of text. Here, the real text is "The filter removes the noise".

<div align="center">

![Loop of pre-training. The text The filter removes the enters the model. The model gives only 5% to the token noise. The loss compares this answer with the real next token, noise. An arrow goes back to the model and adjusts its parameters, so that noise gets more than 5% next time](../../docs/images/01-1-what-is-an-llm/pre-training-loop.svg#gh-light-mode-only)
![Loop of pre-training. The text The filter removes the enters the model. The model gives only 5% to the token noise. The loss compares this answer with the real next token, noise. An arrow goes back to the model and adjusts its parameters, so that noise gets more than 5% next time](../../docs/images/01-1-what-is-an-llm/pre-training-loop-dark.svg#gh-dark-mode-only)

**Figure 9.** One step of pre-training. The arrow at the bottom shows that the error changes the model.

</div>

1. **Text**: the model receives the beginning of a real text.
2. **Prediction**: the model gives a probability to each possible token. Here, "noise" gets only 5%, an invented value.
3. **Error**: the **loss** measures the error. It is high when the real token had a low probability.
4. **Adjustment**: an algorithm called **gradient descent** adjusts the parameters to `reduce the loss`.

`Nobody has to label the data`, because the correct answer is already in the text: it is the next token. This is 
**self-supervised** learning (see [Four ways to learn](../01-0-what-is-ai/README.md#four-ways-to-learn)). To predict well, the model must learn grammar, facts and patterns of reasoning.

The result is a **base model**. It continues a text, but it does not reliably follow an instruction.

> For example, a base model that receives a question may continue with other questions, instead of an answer.

### Post-training

During post-training, the model learns from `examples of good answers`, and from `feedback` that shows which answers are
better.

A well-known method is **RLHF** (reinforcement learning from human feedback):

1. People rank several answers to the same question.
2. A second model learns to predict these rankings.
3. The LLM is trained to write answers that this second model ranks highly.

> For example, in 2022, people preferred the answers of InstructGPT, with 1.3 billion parameters, to those of GPT-3, with
> 175 billion ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)). The smaller model was better because of its
> post-training.

### After training

After training, the parameters are `fixed`. Using the model is called **inference**. A conversation therefore teaches
`nothing` to the model.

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

## How did LLMs develop?

LLMs in the modern sense have existed since `2017-2018`, but their roots go back to the `1950s`.

### A short history of LLMs

In the timeline, the axis is cut between 1997 and 2012, and the dashed part is still to come.

<div align="center">

![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed line: expected](../../docs/images/01-1-what-is-an-llm/history.svg#gh-light-mode-only)
![Timeline of LLMs. 1950 to 1997: foundations. 2013: Word2Vec. 2017: Transformer. 2018 to 2020: first LLMs. End of 2022: ChatGPT. 2024 to 2026: generalization. 2027, with a dashed line: expected](../../docs/images/01-1-what-is-an-llm/history-dark.svg#gh-dark-mode-only)

**Figure 10.** From the first ideas to the models of today. The axis is cut between 1997 and 2012.

</div>

- **1950 to 1997, foundations**: first attempts at automatic translation (1954), and `ELIZA`, a chatbot that follows 
  written rules (1960s). Then come statistical models and `LSTM` (1997), a network that reads a text word after word.
- **2013, words as vectors**: `Word2Vec` shows that a vector can represent the meaning of a word.
- **2017, new architecture**: the article "Attention Is All You Need" presents the `Transformer`. It processes all the 
  words of a text in parallel, so it can learn from much more text.
- **2018 to 2020, first LLMs**: `GPT-1` and `BERT` (2018), then `GPT-3` (2020), with 175 billion parameters.
  BERT is a special case: it predicts hidden words inside a text, so it analyzes texts but does not write answers.
- **End of 2022, general public**: `ChatGPT` makes LLMs easy to use in a conversation, thanks to [post-training](#post-training), 
  also called `alignment`.
- **2024 to 2026, generalization**: `multimodal models` also read images or sound, and reasoning models spread. `Open-weight` models, 
  which anyone can download, come from many companies, including Mistral AI in Europe.
- **2027, expected**: models that work alone on `longer tasks`, and more `small models` made for one task.

### What is expected in 2027

The table gives five expectations for 2027, from the least certain to the most certain.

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
> A trend or a forecast can be wrong. Only the law gives a fixed date, and it was already moved once.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- An LLM gives a probability to each possible next token, and writes its answer one token at a time.
- The text becomes tokens, then vectors. The layers of the Transformer combine these vectors with attention.
- The model draws each token from the probabilities, so the same question can receive different answers.
- Pre-training teaches the model to predict text. Post-training teaches it to behave like an assistant.
- After training, the parameters are fixed. A conversation teaches nothing to the model.
- Modern LLMs come from the Transformer (2017), and ChatGPT opened them to the general public at the end of 2022.

The next lesson, [Run and choose an LLM](../01-2-run-and-choose-an-llm/README.md), explains what surrounds the model, where 
it can run, and how to choose one.

## Sources

The links of the "Go further" notes were checked on 2026-12-28.

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [What are tokens and how to count them, by OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), checked on 2026-12-25
- [gpt-tokenizer, used for the tokens in the diagram, with the o200k_base vocabulary](https://www.npmjs.com/package/gpt-tokenizer), checked on 2026-12-25
- [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/pdf/2305.15425.pdf), checked on 2026-12-25
- [Attention Is All You Need](https://arxiv.org/pdf/1706.03762), checked on 2026-12-25
- [Defeating Nondeterminism in LLM Inference, by Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), checked on 2026-12-25
- [Learning to reason with LLMs, by OpenAI](https://openai.com/index/learning-to-reason-with-llms/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
- [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155), checked on 2026-12-25
- [Small, task-specific AI models by 2027, by Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models), checked on 2026-12-28
- [AI Act, by the European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), checked on 2026-12-28
- [Capability update, fourth quarter of 2026, by METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), checked on 2026-12-28
- [Canceled agentic AI projects by 2027, by Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), checked on 2026-12-28
- [New computing power with Google and Broadcom, by Anthropic](https://www.anthropic.com/news/google-broadcom-partnership-compute), checked on 2026-12-28
