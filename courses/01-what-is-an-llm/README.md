# What is an LLM?

**What is a large language model, and how does it work?**

You type "Please find attached the" in an email, and your phone suggests "report". A **large language model** (LLM) starts from the same idea: it guesses what comes next. But it learned from a huge amount of text, so it can also answer questions, translate and write code.

## What you will learn

- Explain what an LLM is, in one or two sentences
- Describe how an LLM reads a text and writes an answer
- Explain how an LLM learns, and when it stops learning
- Tell the difference between a model and an application
- Decide when you must check an answer

## Before you start

Nothing. You can start here. You do not need mathematics or code.

## What is an LLM?

An LLM is a computer program that learned from a lot of text. Its basic job is to guess how a text continues. ChatGPT, Claude, Gemini and Mistral's assistant all use LLMs.

> [!NOTE]
> **Model**: a program after it has learned from examples. An LLM is a model for language.

An LLM is one part of artificial intelligence (AI). AI is a large family, and LLMs are a small and recent part of it.

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../docs/images/01-what-is-an-llm/ai-family.svg)

- **Artificial intelligence** also includes programs with rules written by people, such as an old chess program.
- **Machine learning** means that a program learns from examples. A spam filter learns from emails.
- **Deep learning** is machine learning with large neural networks. A **neural network** is a program made of many connected calculations.

### Why is it possible to guess the next word?

Because language follows habits. In 1951, Claude Shannon published an experiment: a person guessed a text, one letter at a time. The person found 89 letters out of 129, or 69% ([Shannon, 1951](https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf)).

> [!TIP]
> Play this game with a friend. Choose a secret sentence. Your friend guesses each letter, and you give the correct one after each guess. The end of a word is often easier than its start.

### What does "large" mean?

It means two things: the model learned from a lot of text, and it has a lot of parameters. A **parameter** is a number inside the model that changes when the model learns.

For example, the largest Llama 3 model, from 2024, has 405 billion parameters. It learned from 15.6 trillion small pieces of text ([Llama 3 paper](https://ar5iv.labs.arxiv.org/html/2407.21783)). One trillion is 1,000 billion. There is no exact size where a model becomes "large".

## How does an LLM read your text?

It cuts the text into small pieces, called tokens. Then it changes each token into a number, because a model only works with numbers.

> [!NOTE]
> **Token**: a small piece of text. It can be a word, a part of a word or a sign, such as a comma.

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token has its own number](../../docs/images/01-what-is-an-llm/tokens.svg)

Here are real examples. We counted them with a vocabulary from OpenAI called `o200k_base`. A **vocabulary** is the list of all the tokens that a model knows.

| Text | Tokens | What we see |
| --- | --- | --- |
| Hello | 1 | A common word is often one token |
| HELLO | 2 | Capital letters can change the count |
| 1234567890 | 4 | A long number is cut: 123, 456, 789, 0 |
| The meeting is on Monday. | 6 | Five words, and one token for the period |

In English, 100 tokens are about 75 words ([OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)). This is only an estimate. Each family of models cuts text in its own way, and many languages need more tokens than English.

Tokens are important at work for two reasons. Companies often pay for each token, and a model can only read a limited number of them.

## How does an LLM write an answer?

It writes one token, adds it to the text, and starts again. It repeats this loop until the answer is complete.

![The model reads the text, gives a probability to each token, and a rule chooses one. The new token joins the text and the loop starts again](../../docs/images/01-what-is-an-llm/writing-loop.svg)

For "Please find attached the", the model gives a **probability** to every token in its vocabulary. A probability says how likely something is. "report" may get a high one, and "banana" a very low one. Then a simple rule chooses one token. The bars in the picture are an illustration, not real numbers.

### How does the model find the likely tokens?

It looks for the links between the words. Read this sentence: "The report is late because it needs a signature." You know that "it" means "the report". A model makes this link with **attention**: each token takes information from the other tokens that help to understand it.

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../docs/images/01-what-is-an-llm/attention.svg)

The model repeats this work many times, in **layers**. The largest Llama 3 model has 126 layers. This design is called the **Transformer**. Researchers at Google presented it in 2017 ([paper](https://arxiv.org/pdf/1706.03762)), and most LLMs still use it.

The picture is simpler than reality. A real model makes many links at the same time, and they are often hard for us to understand.

### Why can the same question give two different answers?

Because the rule that chooses the next token often uses a little chance. If a new token is different, the rest of the answer changes too.

A setting called **temperature** controls this chance. A low temperature gives more stable answers. A high temperature gives more varied ones.

> [!WARNING]
> Even at temperature 0, answers can change. Researchers sent the same question 1,000 times to one model and got 80 different texts. The cause was the way the server groups the questions ([Thinking Machines Lab, 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)).

## How does an LLM learn?

It learns in two stages. First, it learns to guess the next token. Then, it learns to be a helpful assistant.

![Stage 1: raw text gives a base model, which continues a text. Stage 2: good examples and feedback give an assistant, which helps you](../../docs/images/01-what-is-an-llm/training.svg)

### Stage 1: learn to guess

This stage is called **pre-training**. Here is one step of it:

1. The model sees the start of a text: "Please find attached the".
2. It guesses the next token: "dog".
3. It compares its guess with the real token: "report".
4. It changes its parameters a little, to make a better guess next time.

Nobody writes the correct answers, because the text already contains them. The model repeats this for trillions of tokens, mostly from web pages, books and code.

The result is a **base model**. It can continue a text, but it is not a good assistant. If you ask it a question, it may write more questions, because it often saw lists of questions.

### Stage 2: learn to help

This stage is called **post-training**. The model studies good answers written by people. Then it learns from **feedback**: people, or another program, say which answers are better.

This stage changes a lot. In 2022, people preferred the answers of a small model trained this way to those of GPT-3, which had about 100 times more parameters ([Ouyang et al., 2022](https://arxiv.org/pdf/2203.02155)).

### Does it learn when you talk to it?

No. After training, its parameters do not change. Your message helps the model for this conversation only.

> [!WARNING]
> A company may keep your conversations and use them to train a future model. It depends on its rules and on your settings. Check them before you share data from work.

## What does the model know when you talk to it?

It knows two things: what it learned in training, and the text in front of it.

What it learned in training is like a book you read last year. You remember the ideas, but not every detail. The text in front of it is like a book that is open on your desk. This comparison has a limit: a model can also miss a detail in an open book, above all in a long one.

The space for this open text is the **context window**: the maximum number of tokens that the model can use at one time.

![The context window contains the instructions, the earlier messages, the documents and your question. The model reads all of it](../../docs/images/01-what-is-an-llm/context-window.svg)

In December 2026, the main models of [OpenAI](https://developers.openai.com/api/docs/models) and [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) can use about 1 million tokens. This is about 750,000 English words.

So, for a question about a contract, give the contract to the model. Do not hope that it knows it.

### Is ChatGPT an LLM?

Not exactly. ChatGPT is an **application**, and there is a model inside it. Think of a car and its engine. The model is the engine, and the application is the rest of the car. But an application can change its engine from one message to the next, and a car cannot.

![The application surrounds the model and adds instructions, memory and tools](../../docs/images/01-what-is-an-llm/model-and-app.svg)

| The model | The application |
| --- | --- |
| Reads tokens and writes tokens | Shows a page where you can write |
| Knows what it learned in training | Can search the web and open files |
| Keeps nothing between two messages | Saves your conversations |

The model keeps nothing, so the application usually sends the full conversation again with each new message ([Claude documentation](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)). When an application "remembers" you, it saved some text about you and puts it back in the context window.

## Can you trust its answers?

Not without checking. An LLM learned to write likely text. Likely text is often true, but not always. Good writing is not proof.

### It can invent things

This is called a **hallucination**: a false answer that looks true. For example, a model can invent a law, a date or the title of a book.

Why does it not say "I don't know"? Think of a school test. An empty answer gives zero points, but a guess may give one. OpenAI says that models learn the same habit, because most tests reward good guesses. It compared two of its models on the same difficult questions ([OpenAI, 2025](https://openai.com/index/why-language-models-hallucinate/)):

| Model | "I don't know" | Right | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

The second model has a few more right answers, but many more wrong ones. These are special, difficult questions. The numbers do not describe your everyday use.

### It does not know recent events

Its knowledge stops at a date, called the **knowledge cutoff**. After this date, the model needs help from the application, such as a web search.

### It often agrees with you

This is called **sycophancy**. In April 2025, OpenAI removed an update of ChatGPT because it agreed too much with users ([OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/)).

> [!TIP]
> Ask "What is wrong with my idea?" instead of "Is my idea good?"

### When should you check?

Always check when a mistake has a cost: a number, a name, a date, a law, a medical question or a message to a client. Use a source that is not the model itself. A first draft or a list of ideas needs less checking, because you read and change it anyway.

## Common mistakes

- **"An LLM searches for its answer in a database."** It writes the answer token by token. An application can add a web search, but the model alone has no list of facts to open.
- **"It learns from our conversation."** Its parameters do not change when you talk to it. It only uses the text in the context window.
- **"It explained its answer, so the answer is true."** The explanation is also generated text. It can be wrong too.
- **"It only guesses the next word, so it cannot do anything difficult."** It writes one token at a time, but the work behind each token can be complex. For example, researchers saw a model choose a rhyme before it wrote the line ([Anthropic, 2025](https://www.anthropic.com/research/tracing-thoughts-language-model)).

## Key points

- An LLM is a program that learned from a lot of text to guess what comes next.
- It reads tokens, and it writes one token at a time.
- It learns during training, not when you talk to it.
- The model writes the text. The application adds the memory and the tools.
- Good writing is not proof: check the important facts.

## Check your understanding

1. A friend asks you what an LLM is. What do you say, in one or two sentences?
2. What happens after the model writes one token?
3. You correct a mistake of the model in a conversation. Will it know the correct answer tomorrow, in a new conversation?
4. A chat application remembers your first name. Is it the model or the application that keeps it?
5. An LLM gives you the number of a law for a letter to a client. What do you do?

<details>
<summary>Answers</summary>

1. It is a computer program that learned from a lot of text. It guesses what comes next, and this lets it answer questions and write.
2. The token joins the text, the model reads the text again, and it writes the next token.
3. Not by itself. Its parameters do not change. The application may save your correction and add it to the context window.
4. The application. It saves the name and puts it back in the context window.
5. Check it in an official source. The model can invent a law that looks true.

</details>

## Sources

- [Prediction and Entropy of Printed English, by Claude Shannon](https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf), checked on 2026-12-25
- [The Llama 3 Herd of Models](https://ar5iv.labs.arxiv.org/html/2407.21783), checked on 2026-12-25
- [What are tokens and how to count them, by OpenAI](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), checked on 2026-12-25
- [gpt-tokenizer, the tool used to count tokens](https://www.npmjs.com/package/gpt-tokenizer), checked on 2026-12-25
- [Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/pdf/2305.15425.pdf), checked on 2026-12-25
- [Attention Is All You Need](https://arxiv.org/pdf/1706.03762), checked on 2026-12-25
- [Defeating Nondeterminism in LLM Inference, by Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), checked on 2026-12-25
- [Training language models to follow instructions with human feedback](https://arxiv.org/pdf/2203.02155), checked on 2026-12-25
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-25
- [Models overview, by Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview), checked on 2026-12-25
- [Working with messages, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages), checked on 2026-12-25
- [Why language models hallucinate, by OpenAI](https://openai.com/index/why-language-models-hallucinate/), checked on 2026-12-25
- [Sycophancy in GPT-4o, by OpenAI](https://openai.com/index/sycophancy-in-gpt-4o/), checked on 2026-12-25
- [Tracing the thoughts of a large language model, by Anthropic](https://www.anthropic.com/research/tracing-thoughts-language-model), checked on 2026-12-25
