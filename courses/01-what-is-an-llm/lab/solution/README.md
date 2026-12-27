# Solution: What is an LLM?

These are the results that we obtained on 2026-12-27, with Ollama 0.40.26 and OpenCode 2.6.7, on 4 processor cores and
without a graphics card. Your texts and numbers will be a little different.

## Step 1: ask your first questions

The model answers without internet, because its parameters are in a file on your computer. This is possible only with an
open-weight model.

`/show info` displays 1.5B parameters, and an embedding length of 1536. Each token therefore becomes a vector of 1,536
numbers.

## Step 2: change the temperature

| Temperature | Answer 1 | Answer 2 | Answer 3 |
| --- | --- | --- | --- |
| 0 | The Beanista | The Beanista | The Beanista |
| 1.5 | Mocha's Roastery | Mocha Delight | Cup of Joy Coffee |

At temperature 0, the most likely token is always chosen. At 1.5, the other tokens get more chances. Even at 0, two
answers can differ a little, because the calculations are not always done in the same order.

## Step 3: count the tokens

| Sentence | Tokens read |
| --- | :---: |
| The report is late because it needs a signature. | 39 |
| Le rapport est en retard parce qu'il a besoin d'une signature. | 43 |

About 30 of these tokens come from the instruction and the marks added by Ollama. The French sentence uses more tokens
than the English one. The difference depends on the language and on the vocabulary of the model.

## Step 4: test the memory

| Message | Tokens read | Answer |
| --- | :---: | --- |
| My name is Lina and I work in the finance team. | 42 | The model says hello to Lina |
| What is my name, and which team do I work in? | 82 | Lina, in the finance team |
| The same question after `/clear` | 42 | The model does not know |

The second request has 82 tokens because it contains the first message, the first answer and the new question. The memory
comes from the `application`, which sends the conversation again. The parameters of the model did not change.

Ollama also displays `prompt eval cached`. These tokens are part of the request, but Ollama reuses its earlier calculations
to save time.

## Step 5: watch the context window

| Test | Tokens | Window used |
| --- | :---: | :---: |
| Chat, short question | 201 | 2% |
| Chat, with the report | about 1,200 | 15% |
| Build, short question | about 4,500 | 55% |

The question is the same in the first and the last test. The difference is the text that the application adds: the
instructions of the agent and the description of its tools. This is why Ollama recommends a window of at least 64,000
tokens for coding agents.

In our recording, the answer about the ticket tool contradicts itself. It first says that the team prefers the shared
mailbox, then that it prefers the first tool. Only the second sentence is correct. The report was in the window, but the
model still made a mistake, so we must check its answers.

## Step 6: fill the context window

With `course-llm-small`, the window of 2,048 tokens overflows:

| Message | Window used |
| --- | :---: |
| My name is Lina. | 9% |
| First question, with the report | 55% |
| Second question, with the report | 101% |
| What is my name? | 51% |

The model answers that the text does not give the name. With `course-llm`, the same conversation uses 26% of the window,
and the model answers "Your name is Lina."

Each copy of the report uses about 900 tokens. In the small window, Ollama leaves out the oldest messages, so the name and
the first report disappear. The model does not say that something is missing: it answers with the text that remains.

The percentage falls at the end, because Ollama removes whole messages, and not only the tokens that do not fit.

## What did you notice?

1. The model gives a probability to each token, and one token is drawn. Another draw gives another text.
2. The application. It stores the messages, and sends them again with each request.
3. Check the size of the conversation and of the context window. The instruction may no longer be in the text that the
   model reads. If it is still there, the model can also ignore it: this is another limit of LLMs.
