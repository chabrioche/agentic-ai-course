# What is an LLM?

**What is a large language model, and how does it work?**

A large language model (LLM) is a neural network trained to predict the next token of a text. 
This lesson explains how it represents text, how it computes a prediction, how it is trained, 
and which limits follow from this design.

## What you will learn

1. Define an LLM, place it within AI, and compare the types of models
2. Describe the path from a text to the next token
3. Distinguish pre-training, post-training and use
4. Separate the model from the application around it
5. Relate the main limits of LLMs to their design
  
## What is an LLM?

### Definition

An LLM is a function based on probabilities. A **token** is a unit of text, such as a word or 
a part of a word. The LLM takes a sequence of tokens and returns a probability for every token 
that could come next. To write a full answer, the model applies this function again and again.

### Where LLMs fit within AI

LLMs are a part of `deep learning`, which is itself a part of `machine learning`.

<div align="center">
  
![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family.svg)

</div>

- **Artificial intelligence**: any program that performs a task associated with `human intelligence`.
- **Machine learning**: the program derives its behavior from `data`, not from `rules written by hand`.
- **Deep learning**: machine learning with `neural networks` that have many layers.
- **LLM**: a `deep network` trained on very `large amounts of text`.

### Why "Large" Language Models

"Large" describes the `number of parameters` and the `amount of training data`. 
A **parameter** is a number that training adjusts. 

A **neural network** is made of small calculation units, called **neurons**, organized in layers and linked by 
`connections`. The diagram shows a very small network that predicts the token after "Please find attached the".

<div align="center">

![A small neural network. The words "Please find attached the" enter on the left, cross two layers of neurons through many connections, and give a probability to three tokens: report 67%, file 24%, invoice 9%. Thick lines show the strongest connections](../../docs/images/01-what-is-an-llm/neural-network.svg)

</div>

1. **Text**: the tokens enter the network as numbers.
2. **Connections**: each line carries a number to the next layer, and multiplies it by a `weight`. Each weight is 
   one parameter, so this small network has 60 of them.
3. **Neurons**: each neuron adds the numbers that it receives, and sends a result to the next layer.
4. **Next token**: the last layer gives a `probability` to each possible token. Here, "report" is the most likely.

The thick lines show the paths that contribute the most to "report". However, the model does not choose one path: 
it computes `all the connections`, and the weights learned during training make some of them count more than others.

> [!NOTE]
> The diagram is simplified, and its values are invented. In a real LLM, each token enters as a long list of numbers,
> and the layers have a more specific structure, explained in
> [How does the model compute the next token?](#how-does-the-model-compute-the-next-token)

> For example, Llama 3 405B, published in 2024, has 405 billion parameters and
> was trained on 15.6 trillion tokens ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).
> There is no official threshold.

<!-- page break -->

### Closed- and open-weight models

There are roughly `two categories` of models:

- `Closed-weight` models, whose parameters stay with the provider. We can only use them through an application or 
  an API, on the provider's hardware.
- `Open-weight` models, whose parameters can be downloaded. The training data is not always provided, but we have 
  the option to continue the training on our own data, which is called **fine-tuning**, or only use the model on our 
  own hardware.

> [!IMPORTANT]
> The smaller open-weight models can be used directly on a computer, such as Gemma 4 E2B
> ([Google](https://developers.google.com/edge/litert-lm/models/gemma-4)). The largest ones need very expensive
> hardware: DeepSeek-V4-Pro has 1.6 trillion parameters ([DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)).
> Open-weight LLMs are becoming `increasingly optimized`, as are CPUs and GPUs, which makes running them more and more
> feasible.

The best-known models in the field are those from major players like `OpenAI` (GPT) or `Anthropic` (Claude). These 
are closed-weight models, and their API is billed based on `token consumption`, with a higher price for the tokens 
that the model writes than for those that it reads. However, there are other players, less well-known to the general 
public but increasingly used in development and automation. Examples include DeepSeek and Qwen (Chinese models), 
as well as models from Mistral (Europe). 

> [!NOTE]
> One provider can also offer both categories: OpenAI, for example, published the open-weight model gpt-oss
> ([OpenAI, 2025](https://openai.com/index/introducing-gpt-oss/)).

The diagram classifies examples of providers by their main language models, in December 2026:

<div align="center">

![Three groups of providers. Closed-weight: Anthropic with Claude, Amazon with Nova. Both: OpenAI with GPT closed and gpt-oss open, Google with Gemini closed and Gemma open, Alibaba with Qwen4-Max closed and Qwen3.8-27B open. Open-weight: Mistral AI with Mistral Large 4, DeepSeek with DeepSeek-V4-Pro, Moonshot AI with Kimi K3.1 Pro, Z.ai with GLM-5.3](../../docs/images/01-what-is-an-llm/open-and-closed.svg)

</div>

> [!NOTE]
> This classification can change with each new model. The `license` also changes from one open-weight model to another,
> and some licenses limit commercial use, so we must read it before we use a model in a company.

### Low-tier, mid-tier and frontier models

We can broadly classify models into three categories. Here, `autonomy` means the ability to complete a task in many 
steps without help.

<div align="center">

![Benchmark score and input price of seven models. Low-tier: GPT-6 Luna, 24 and 0.10$; Claude Haiku 5.5, 34 and 0.10$. Mid-tier: GPT-6.2 Sol, 54 and 2$; Claude Sonnet 5.6, 59 and 2$. Frontier: GPT-6.3 Astra, 61 and 8$; Claude Fable 5.2, 62 and 8$; Claude Opus 5.6, 65 and 4$](../../docs/images/01-what-is-an-llm/model-tiers.svg)

</div>

A **benchmark** is a set of standard tests used to compare models. The score here is the Intelligence Index 5.1 of 
Artificial Analysis, which combines nine tests of knowledge work, coding, science and general knowledge 
([Artificial Analysis](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1), 
[LLM Leaderboard](https://llmleaderboard.com/benchmarks/artificial-analysis-intelligence-index)).

- From low-tier to mid-tier, the score increases a lot, but the price is `20 times higher`.
- From mid-tier to frontier, the score increases less, and the price is `2 to 4 times higher`.

> [!NOTE]
> Each model was tested with its highest reasoning setting, in December 2026. A benchmark does not measure how useful a
> model is for our own task, so we should also test it on real examples.

#### Low-tier models

These are lightweight models designed to be `fast`, `inexpensive`, and `effective` for tasks 
that do not require a high degree of autonomy. Many open-weight ones can be run directly on small-scale hardware.

#### Mid-tier models

These models offer `greater autonomy` than low-tier ones, though they do not necessarily rank 
at the top of benchmarks.
- They are useful for a developer's daily tasks, which require a certain level of autonomy.
- The open-weight ones can be run on in-house hardware, but such setups are very expensive.
- They are clearly more expensive than low-tier models, but remain affordable.
  
#### Frontier models 

These serve as the `flagship` offerings from providers.
- They are the most sophisticated and autonomous models available.
- They are also the most expensive.

#### Examples of models' tier and prices

The table compares the prices of two providers in December 2026, in dollars per million tokens 
([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)). They are the same for both:

| Tier | OpenAI | Anthropic | Input ($/Mtk) | Output ($/Mtk) |
| --- | --- | --- | --- | --- |
| Low | GPT-6 Luna | Claude Haiku 5.5 | 0.10$ | 0.50$ |
| Mid | GPT-6.2 Sol | Claude Sonnet 5.6 | 2$ | 10$ |
| Frontier | GPT-6.3 Astra | Claude Fable 5.2 | 8$ | 40$ |

> [!NOTE]
> These tiers are not an official standard. Some models are between two tiers, and a frontier model of today can be a
> mid-tier model next year.

## How is text represented?

### From text to numbers

A neural network computes with `numbers`, so it cannot read text directly. The text is first cut into 
tokens, and each token is then converted into a **vector**, which is a `list of numbers`. The diagram 
shows these steps for one word.

<div align="center">

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token becomes a number, then a vector](../../docs/images/01-what-is-an-llm/tokens.svg)

</div>

1. **Text**: the input, here the word "unbelievable".
2. **Tokens**: the text is cut into `pieces` taken from a fixed list. This word gives three tokens.
3. **Numbers**: each token is replaced by its `position` in the list. The number itself has no meaning.
4. **Vectors**: each number is replaced by a list of values that represents `how the token is used`. The 
   layers of the model compute with these vectors.

> The tokens and their numbers are real, and come from the `o200k_base` vocabulary of OpenAI.
> The values of the vectors are invented.

<!-- page break -->

### Tokenization

The fixed list of tokens that a model knows is called the **vocabulary**. It contains whole words, but also 
`parts of words`. This keeps the list limited, and still allows the model to represent any word, even one that 
it has never seen.

In English, 100 tokens are about 75 words 
([OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)). However, 
this ratio depends on the vocabulary and on the `language`.

> For example, a 2023 study of the tokenizer of ChatGPT and GPT-4 measured about 1.6 times more tokens for
> Italian than for English, and 3 times more for Arabic ([Petrov et al., 2023](https://arxiv.org/pdf/2305.15425.pdf)).

> [!NOTE]
> This matters in practice, because the `price` and the `maximum length` of a request are both counted in tokens.
> The same text can therefore cost more in one language than in another.

### Embeddings

The vector that replaces a token is called an **embedding**. Its values are not written by hand: they are 
`learned during training`. As a result, tokens used in similar contexts get `similar vectors`.

> For example, in Llama 3, this vector has 4,096 values in the 8B model and 16,384 in the 405B model
> ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)).

The model also receives the `position` of each token, because the order of words changes the meaning of a 
sentence.

## How does the model compute the next token?

### The Transformer architecture

Most LLMs use the same architecture, the **Transformer**, introduced by researchers at Google in 2017 
([Vaswani et al., 2017](https://arxiv.org/pdf/1706.03762)). The vectors of the text pass through a 
`stack of layers`, and the last vector is then converted into probabilities.

<div align="center">

![Tokens become embeddings, pass through many layers made of attention and a feed-forward network, and give probabilities](../../docs/images/01-what-is-an-llm/transformer.svg)

</div>

1. **Vectors**: the input contains one vector for each token of the text.
2. **Attention**: each vector receives information from the vectors of the `previous tokens`.
3. **Feed-forward network**: each vector is then transformed `separately`, by the same calculation.
4. **Repetition**: steps 2 and 3 form one layer, and the output of a layer is the input of the next one. Each 
   layer has the same structure, but its own parameters.
5. **Softmax**: the last vector is converted into `one probability` for each token of the vocabulary.

<!-- page break -->

### Attention

The meaning of a word often depends on the words around it. **Attention** is the mechanism that takes this into 
account: for each token, it computes `how much` the model should use each of the previous tokens. 

The diagram shows this for one token, in the sentence "The report is late because it needs a signature".

<div align="center">

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention.svg)

</div>

1. **The current token**: the model processes "it". Alone, this word does not say what it refers to.
2. **Strong link**: "report" receives a `high weight`. Its information is added to the vector of "it", which now 
   represents "it, the report".
3. **Weak links**: the other previous words receive `low weights` and contribute little.

The words after "it" are not used, because the model must predict them.

> [!NOTE]
> The diagram is simplified. A layer computes many sets of weights in parallel, called **attention heads**.
> There are 32 of them per layer in Llama 3 8B, and their role is often difficult to interpret.

<!-- page break -->

### From scores to probabilities

The last layer gives one `score` to each token of the vocabulary. The **softmax** function then converts these 
scores into probabilities. A setting called the **temperature** (T) changes how concentrated these 
probabilities are:

```math
p_i = \frac{\exp(\text{score}_i / T)}{\sum_j \exp(\text{score}_j / T)}
```

Here, *i* is one token, and the sum covers every token *j* of the vocabulary. The table shows the result for 
three possible tokens, with invented scores of 3, 2 and 1. The percentages are rounded.

| Temperature | "report" (3) | "file" (2) | "invoice" (1) |
| --- | --- | --- | --- |
| 0.5 | 87% | 12% | 2% |
| 1 | 67% | 24% | 9% |
| 2 | 51% | 31% | 19% |

- A `low temperature` favors the most likely token, so the answers are more stable.
- A `high temperature` gives more chances to the other tokens, so the answers are more varied.

<!-- page break -->

### Generation

The model produces an answer `one token at a time`. This process is called **autoregressive** generation, because 
each output becomes a part of the next input.

<div align="center">

![The model reads the text, gives a probability to each token, and one is chosen. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop.svg)

</div>

1. **Text**: the model receives all the text written so far.
2. **Model**: the text passes through all the layers, which produce one score per token of the vocabulary.
3. **Probabilities**: softmax converts the scores. Here, "report" is the most likely token. The lengths of the 
   bars are invented.
4. **Addition**: one token is drawn from the probabilities, a step called **sampling**. It is added to the text, 
   and the loop starts again.

The loop stops when the model produces a `special end token`, or when it reaches a `maximum length`.

### What this changes in practice

Generating one token at a time has two consequences for the user:

- `The output varies`: two runs can choose different tokens, so the same question can receive different answers. 
  A temperature of 0 always takes the most likely token, but it does not guarantee identical results.
- `Intermediate text helps`: each token that the model writes becomes a part of its input. A **reasoning model** 
  uses this, because it is trained to write intermediate steps before its answer.

> For example, in one experiment at temperature 0, 1,000 identical requests gave 80 different texts, because the
> grouping of requests on the server changed the calculations slightly
> ([Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)).
> On the 2024 AIME mathematics exam, OpenAI reported 74% of problems solved by o1, a reasoning model, against 12%
> by GPT-4o ([OpenAI, 2024](https://openai.com/index/learning-to-reason-with-llms/)).

> [!NOTE]
> Predicting one token at a time does not mean that the computation is limited to one word. Anthropic observed one
> of its models selecting a rhyme before writing the line that ends with it
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

## How is an LLM trained?

### The two stages of training

Training has `two stages`. Pre-training teaches the model to predict text, and post-training turns this 
predictor into an assistant.

<div align="center">

![Pre-training turns raw text into a base model, which continues a text. Post-training uses examples and feedback to produce an assistant, which follows instructions](../../docs/images/01-what-is-an-llm/training.svg)

</div>

1. **Raw text**: web pages, books and code, in very large amounts.
2. **Base model**: the result of pre-training. It can continue any text.
3. **Feedback**: examples of good answers, and rankings of several answers to the same question.
4. **Assistant**: the result of post-training. It starts from the base model, and learns to follow instructions.

### Pre-training

During pre-training, the model receives real text and predicts each next token. The **loss** measures its error: it 
is high when the model gave a low probability to the real token. An algorithm called **gradient descent** then 
adjusts the parameters to `reduce the loss`, and the process is repeated on very large amounts of text.

This is **self-supervised** learning: the correct answer is the next token of the text itself, so 
`nobody has to label the data`. To predict well, the model must capture the grammar, the facts and the patterns of reasoning 
present in the data.

The result is a **base model**. It continues a document, but it does not reliably follow an instruction.

> For example, a base model that receives a question may continue with other questions, instead of an answer.

<!-- page break -->

### Post-training

To become an assistant, the model is then trained on `examples of good answers`, and on `feedback` that indicates 
which answers are better.

A well-known method is **RLHF** (reinforcement learning from human feedback):

1. People rank several answers to the same question.
2. A second model learns to predict their preferences.
3. The LLM is trained to obtain high scores from this second model.

> The effect is large. In 2022, human evaluators preferred the answers of InstructGPT, with 1.3 billion parameters,
> to those of GPT-3, with 175 billion ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)).

### After training

Once training is finished, the parameters are `fixed`. Using the model is called **inference**, and it does not 
change them. A conversation therefore teaches `nothing` to the model.

> [!WARNING]
> A provider may still store conversations and use them to train a later model. This depends on its terms and on your settings.

## What information does the model use to answer?

### Parameters and context window

When it answers, a model has only `two sources` of information: the knowledge stored in its parameters, and the 
text in its context window. The **context window** is the maximum number of tokens that the model can process at 
one time, including its own answer.

| | Parameters | Context window |
| --- | --- | --- |
| Content | Patterns learned in training | Text of the current request |
| Updated | Only by new training | At each request |
| Precision | Approximate, without a source | The exact text is available |

### What the context window contains

The question of the user is only one part of what the model reads. The application adds other texts around it:

<div align="center">

![The context window contains the instructions, the earlier messages, the documents and the question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window.svg)

</div>

1. **Instructions**: text written by the developers of the application, often called the **system prompt**. The 
   user usually does not see it.
2. **Earlier messages**: the conversation so far, `sent again` with each request.
3. **Documents**: files added by the user, or results found by a tool.
4. **Question**: the last message of the user.
5. **Model**: it reads all of this text to compute each token of its answer. Each new token also takes space in the 
   window.

<!-- page break -->

### Long contexts

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and 
[Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) accept about `1 million tokens`, or 
about 750,000 English words. However, a long context is not used evenly.

> For example, in a 2023 test with 20 documents, GPT-3.5 answered correctly in 76% of cases when the useful document
> came first, and in 54% when it was in the middle ([Liu et al., 2023](https://arxiv.org/pdf/2307.03172)).

Recent models may behave differently, but the principle remains useful: provide the `relevant text`, not all the 
available text.

### Model and application

We often confuse the model with the application that uses it. ChatGPT, for example, is `not a model`: it is an 
application that calls a model and adds instructions, memory and tools.

<div align="center">

![The application surrounds the model and adds memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg)

</div>

1. **User**: writes a request in the application, not directly to the model.
2. **Model**: receives tokens and produces tokens. It does nothing else.
3. **Memory**: text saved by the application, and inserted into the context window when it is useful.
4. **Tools**: functions run by the application, such as a web search. The model writes a request for a tool, the 
   application runs it, and the result is added to the context.

The model itself is **stateless**: it keeps nothing between two requests. This is why the application usually sends 
the `whole conversation` again each time 
([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)).

> [!NOTE]
> An application can also change its model without changing its interface. The user does not always know which model
> answers.

## What are the limits of LLMs?

The training objective is to produce `likely text`, and nothing in it guarantees that the text is true. The main 
limits follow from this.

### Hallucination

A **hallucination** is a `false statement` presented as a fact, such as a reference that does not exist. It is 
difficult to notice, because the text is as fluent as a correct answer.

OpenAI argues that evaluation makes the problem worse: most tests give no credit for "I don't know", so a model that 
guesses obtains a better score. It compared two of its models on difficult factual questions 
([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

| Model | No answer | Correct | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

By accuracy alone, o4-mini is slightly better. However, it is also wrong almost `three times as often`, because it 
almost never says that it does not know. These questions are chosen to be difficult, so the rates do not describe 
ordinary use.

### Knowledge cutoff

The parameters contain nothing about events that happened after the training data was collected. This date is called 
the **knowledge cutoff**. More recent information must come from the `context`, for example from a document or a web 
search.

<!-- page break -->

### Sycophancy

**Sycophancy** is the tendency to `agree with the user`. Training on human preferences can reinforce it, because 
people often prefer an answer that confirms their opinion.

> For example, OpenAI withdrew a version of GPT-4o in April 2025 for this reason
> ([OpenAI, 2025](https://openai.com/index/sycophancy-in-gpt-4o/)).

### Unreliable explanations

We can ask a model to explain how it found its answer. However, this explanation is also `generated text`, and it 
does not always describe the real computation.

> For example, when asked how it added 36 and 59, Claude described the method taught at school. The analysis of its
> internal computation showed a different process
> ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

### Consequences for professional use

Fluent writing is `not evidence of accuracy`. When we use an LLM at work, two habits reduce the risk:

- `Verify` the figures, the references, the legal points and the recent facts in an independent source.
- `Provide the source` in the context when it exists, rather than relying on the parameters.

## Key points

- An LLM computes a probability for each possible next token, and generates text one token at a time.
- Closed-weight models stay with their provider. Open-weight models can be downloaded.
- The Transformer combines attention, which links tokens, and feed-forward networks, over many layers.
- Pre-training teaches prediction, and post-training teaches the behavior of an assistant.
- Parameters are fixed after training. Only the context window changes between requests.
- The objective is likely text, not true text, so important facts must be verified.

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
- [Intelligence Index 5.1, by Artificial Analysis](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1), checked on 2026-12-25
- [Scores of the Intelligence Index, by LLM Leaderboard](https://llmleaderboard.com/benchmarks/artificial-analysis-intelligence-index), checked on 2026-12-25
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/pdf/2307.03172), checked on 2026-12-25
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
