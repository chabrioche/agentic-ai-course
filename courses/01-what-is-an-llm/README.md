# What is an LLM?

**What is a large language model, and how does it work?**

A large language model (LLM) is a neural network trained to predict the next token of a text. 
This lesson explains how an LLM reads a text, computes its answer and learns. 
It then presents the types of models and their limits.

## What you will learn

1. Define an LLM and place it within AI
2. Describe the path from a text to the next token
3. Distinguish the training of a model from its use
4. Separate the model from the application around it
5. Compare the types of models, and recognize their limits

<p>
  <img alt="" src="../../docs/images/sections/section-1-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-1-dark.png#gh-dark-mode-only" width="100%">
</p>

## What is an LLM?

An LLM is a program that predicts the next piece of a text. It learned to do this from very large amounts of text.

### Definition

A **token** is a unit of text, such as a word or a part of a word. An LLM is a function based on `probabilities`: it 
takes a sequence of tokens, and returns a probability for every token that could come next.

> For example, after "Please find attached the", the token "report" gets a high probability, and the token "banana" 
> gets a very low one.

To write a full answer, the model applies this function again and again.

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

<!-- page break -->

### Inside a neural network

A **neural network** is made of small calculation units, called **neurons**. The neurons are organized in layers, and 
`connections` link each layer to the next one. The diagram shows a very small network that predicts the token after 
"Please find attached the".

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

The diagrams that show a process use the same colors in the whole lesson: blue for what enters the model, yellow for the 
model, and green for what the model or the application produces.

> [!NOTE]
> The diagram is simplified, and its values are invented. The real structure of an LLM is explained in
> [How does the model compute the next token?](#how-does-the-model-compute-the-next-token)

<!-- page break -->

### Why "Large" Language Models

A **parameter** is a number that the model adjusts during training. The weights of the connections are parameters, so 
the small network above has 60 of them. An LLM has billions.

"Large" describes this `number of parameters`, and also the `amount of training data`. There is no official threshold.

> For example, Llama 3 405B, published in 2024, has 405 billion parameters. It was trained on 15.6 trillion tokens
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

<p>
  <img alt="" src="../../docs/images/sections/section-2-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-2-dark.png#gh-dark-mode-only" width="100%">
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

<!-- page break -->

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
> The `price` and the `maximum length` of a request are both counted in tokens. The same text can therefore cost more in
> one language than in another.

### Embeddings

The vector that represents a token is called an **embedding**. The model learns its values during training. As a 
result, tokens used in similar contexts get `similar vectors`.

> For example, in Llama 3, this vector has 4,096 values in the 8B model and 16,384 in the 405B model
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

The model also receives the `position` of each token, because the order of the words changes the meaning of a sentence.

<p>
  <img alt="" src="../../docs/images/sections/section-3-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-3-dark.png#gh-dark-mode-only" width="100%">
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

<!-- page break -->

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

<!-- page break -->

### From scores to probabilities

The last layer gives one `score` to each token of the vocabulary. The **softmax** function converts these scores into 
probabilities. A setting called the **temperature** (T) changes the difference between high and low probabilities:

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

Here, *i* is one token, and the sum covers every token *j* of the vocabulary. The table shows the result for three 
tokens, with invented scores of 3, 2 and 1. The percentages are rounded.

<div align="center">

| Temperature | "report" (3) | "file" (2) | "invoice" (1) |
| :--- | :---: | :---: | :---: |
| 0.5 | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2 | 51% | 31% | 19% |

</div>

- A `low temperature` favors the most likely token, so the answers are more stable.
- A `high temperature` gives more chances to the other tokens, so the answers are more varied.

<!-- page break -->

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

<!-- page break -->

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

<p>
  <img alt="" src="../../docs/images/sections/section-4-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-4-dark.png#gh-dark-mode-only" width="100%">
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

During pre-training, the model reads real text and predicts each next token. Three steps are repeated on very large 
amounts of text:

1. The model gives a probability to each possible token.
2. The **loss** measures the error. It is high when the real token had a low probability.
3. An algorithm called **gradient descent** adjusts the parameters to `reduce the loss`.

`Nobody has to label the data`, because the correct answer is already in the text: it is the next token. This is called 
**self-supervised** learning. To predict well, the model must learn grammar, facts and patterns of reasoning.

The result is a **base model**. It continues a text, but it does not reliably follow an instruction.

> For example, a base model that receives a question may continue with other questions, instead of an answer.

<!-- page break -->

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

<p>
  <img alt="" src="../../docs/images/sections/section-5-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-5-dark.png#gh-dark-mode-only" width="100%">
</p>

## What information does the model use to answer?

The model uses two sources of information: the knowledge stored in its parameters, and the text that it receives with 
the request.

### Parameters and context window

The **context window** is the text that the model can read at one time. Its size is limited, and counted in tokens. The 
answer of the model also takes space in it.

<div align="center">

| | Parameters | Context window |
| :--- | :--- | :--- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

</div>

### What the context window contains

The question of the user is only one part of what the model reads. The diagram shows the other parts.

<div align="center">

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window.svg#gh-light-mode-only)
![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window-dark.svg#gh-dark-mode-only)

</div>

1. **Instructions**: text written by the developers of the application, often called the **system prompt**. The user 
   usually does not see it.
2. **Earlier messages**: the conversation so far, `sent again` with each request.
3. **Documents**: files added by the user, or results found by a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this text to compute each token of its answer.

<!-- page break -->

### Long contexts

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and 
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) accept about `1 million tokens`, or about 
750,000 English words. However, a model does not use all the parts of a long text equally well.

> For example, in a 2023 test with 20 documents, GPT-3.5 answered correctly in 76% of cases when the useful document
> came first, and in 54% when it was in the middle ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)).

Recent models may behave differently. However, one principle remains useful: provide the `relevant text`, not all the 
available text.

### Model and application

A model is not an application. For example, ChatGPT is an application: it calls a model, and adds instructions, memory 
and tools. The diagram shows the role of each part.

<div align="center">

![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg#gh-light-mode-only)
![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app-dark.svg#gh-dark-mode-only)

</div>

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens. It does nothing else.
3. **Memory**: text saved by the application. The application adds it to the context window when it is useful.
4. **Tools**: functions run by the application, such as a web search. The model asks for a tool, the application runs it, 
   and the result is added to the context window.

The model is **stateless**: it keeps nothing between two requests. This is why the application usually sends the 
`whole conversation` again each time 
([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)).

> [!NOTE]
> An application can change its model without changing its interface. The user does not always know which model answers.

<p>
  <img alt="" src="../../docs/images/sections/section-6-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-6-dark.png#gh-dark-mode-only" width="100%">
</p>

## Which types of models exist?

We can compare models in two ways: by access to their parameters, and by their level of capability and price.

### Closed- and open-weight models

There are roughly `two categories` of models:

- `Closed-weight` models: the parameters stay with the provider. We can only use the model through an application or an 
  API (a service that our programs can call), on the provider's hardware.
- `Open-weight` models: we can download the parameters, and run the model on our own hardware. We can also continue the 
  training on our own data, which is called **fine-tuning**. The original training data is not always provided.

The best-known models are closed-weight, such as GPT from `OpenAI` and Claude from `Anthropic`. Other models are less 
well-known to the general public, but increasingly used in development and automation. Examples include DeepSeek and Qwen 
(China), and Mistral (Europe).

<!-- page break -->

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

<!-- page break -->

### Low-tier, mid-tier and frontier models

We can also classify models into three levels, called tiers. The main differences are the price and the **autonomy**, 
which is the ability to complete a task in many steps without help.

<div align="center">

![Comparison of three tiers. Low-tier: sorts an email, in one step, for 0.10$. Mid-tier: fixes a bug in a program, in several steps, for 2$. Frontier: builds a whole application, in many steps, for 8$](../../docs/images/01-what-is-an-llm/model-tiers.svg#gh-light-mode-only)
![Comparison of three tiers. Low-tier: sorts an email, in one step, for 0.10$. Mid-tier: fixes a bug in a program, in several steps, for 2$. Frontier: builds a whole application, in many steps, for 8$](../../docs/images/01-what-is-an-llm/model-tiers-dark.svg#gh-dark-mode-only)

</div>

Each dot is one step that the model completes without help. The number of dots is only an illustration. The prices are 
in dollars per million input tokens ($/Mtk).

#### Low-tier models

These models are `fast` and `inexpensive`. They are effective for simple tasks that do not require much autonomy. Many 
open-weight ones can run on small-scale hardware.

#### Mid-tier models

These models offer `greater autonomy`, but they are not always at the top of benchmarks, which are standard tests used to 
compare models.

- They are useful for the daily tasks of a developer.
- They cost much more than low-tier models, but remain affordable.
- We can run the open-weight ones on our own hardware, but this hardware is very expensive.

#### Frontier models

These models are the `flagship` models of the providers.

- They are the most capable and the most autonomous.
- They are also the most expensive.

<!-- page break -->

#### Examples of models and prices

API use is billed by the number of tokens. The tokens that the model writes (output) cost more than the tokens that it 
reads (input). The table compares two providers in December 2026, and their prices are the same 
([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).

<div align="center">

| Tier | OpenAI | Anthropic | Input ($/Mtk) | Output ($/Mtk) |
| :--- | :--- | :--- | :---: | :---: |
| Low | GPT-6 Luna | Claude Haiku 5.5 | 0.10$ | 0.50$ |
| Mid | GPT-6.2 Sol | Claude Sonnet 5.6 | 2$ | 10$ |
| Frontier | GPT-6.3 Astra | Claude Fable 5.2 | 8$ | 40$ |

</div>

> [!NOTE]
> These tiers are not an official standard. Some models are between two tiers, and a frontier model of today can be a
> mid-tier model next year.

<p>
  <img alt="" src="../../docs/images/sections/section-7-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-7-dark.png#gh-dark-mode-only" width="100%">
</p>

## What are the limits of LLMs?

An LLM is trained to produce `likely text`. Nothing in this training guarantees that the text is true, and the main 
limits come from this.

### Hallucination

A **hallucination** is a `false statement` presented as a fact, such as a reference that does not exist. It is difficult 
to notice, because the text is as fluent as a correct answer.

OpenAI argues that the usual tests make this problem worse. Most of them give no credit for "I don't know", so a model 
that guesses gets a better score. The table compares two of its models on difficult factual questions 
([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

<div align="center">

| Model | No answer | Correct | Wrong |
| :--- | :---: | :---: | :---: |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

</div>

The two models give almost the same number of correct answers. However, o4-mini is wrong almost `three times as often`, 
because it almost never says that it does not know. These questions were chosen to be difficult, so these 
rates do not describe ordinary use.

### Knowledge cutoff

The parameters contain nothing about events that happened after the end of the training data. This date is called the 
**knowledge cutoff**. More recent information must come from the `context window`, for example from a document or a web 
search.

<!-- page break -->

### Sycophancy

**Sycophancy** is the tendency to `agree with the user`. People often prefer an answer that confirms their opinion, so 
training on human feedback can reinforce this tendency.

> For example, OpenAI withdrew a version of GPT-4o in April 2025 for this reason
> ([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

### Unreliable explanations

We can ask a model to explain how it found its answer. However, this explanation is also `generated text`. It does not 
always describe the real computation.

> For example, researchers asked Claude how it added 36 and 59. Claude described the method taught at school, but the
> analysis of its internal computation showed a different process
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Consequences for professional use

A well-written answer is `not always a correct answer`. When we use an LLM at work, two habits reduce the risk:

- `Verify` the figures, the references, the legal points and the recent facts in an independent source.
- `Provide the source` in the context window when it exists. Do not rely only on the parameters.

<p>
  <img alt="" src="../../docs/images/sections/section-8-light.png#gh-light-mode-only" width="100%">
  <img alt="" src="../../docs/images/sections/section-8-dark.png#gh-dark-mode-only" width="100%">
</p>

## Key points

- An LLM gives a probability to each possible next token, and writes its answer one token at a time.
- The text becomes tokens, then vectors. The layers of the Transformer combine these vectors with attention.
- Pre-training teaches the model to predict text. Post-training teaches it to behave like an assistant.
- After training, the parameters are fixed. Only the context window changes between two requests.
- Open-weight models can be downloaded, and closed-weight models cannot. A higher tier brings more autonomy at a higher 
  price.
- An LLM produces likely text, not verified text, so we must check the important facts.

## Sources

- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [Gemma 4 on LiteRT-LM, by Google](https://developers.google.com/edge/litert-lm/models/gemma-4), checked on 2026-12-25
- [Introducing gpt-oss, by OpenAI](https://openai.com/index/introducing-gpt-oss/), checked on 2026-12-25
- [DeepSeek-V4-Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), checked on 2026-12-25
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
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-25
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-25
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
