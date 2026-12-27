# Solution: What is an LLM?

These are the results that we obtained on 2026-12-27, with Ollama 0.40.26 and OpenCode 2.6.7, on 4 processor cores and
without a graphics card. Your texts and numbers will be a little different.

## Step 1: ask your first questions

The model answers without internet, because its parameters are in a file on your computer. This is possible only with an
open-weight model.

`/show info` displays 1.5B parameters, and an embedding length of 1536. Each token therefore becomes a vector of 1,536
numbers.

## Step 2: change the temperature

<table>
  <tr>
    <th align="left" width="190">Temperature</th>
    <th align="left" width="270">Answer 1</th>
    <th align="left" width="270">Answer 2</th>
    <th align="left" width="270">Answer 3</th>
  </tr>
  <tr>
    <td>0</td>
    <td>The Beanista</td>
    <td>The Beanista</td>
    <td>The Beanista</td>
  </tr>
  <tr>
    <td>1.5</td>
    <td>Mocha's Roastery</td>
    <td>Mocha Delight</td>
    <td>Cup of Joy Coffee</td>
  </tr>
</table>

At temperature 0, the most likely token is always chosen. At 1.5, the other tokens get more chances. Even at 0, two
answers can differ a little, because the calculations are not always done in the same order.

## Step 3: count the tokens

<table>
  <tr>
    <th align="left" width="760">Sentence</th>
    <th align="center" width="240">Tokens read</th>
  </tr>
  <tr>
    <td>The report is late because it needs a signature.</td>
    <td align="center">39</td>
  </tr>
  <tr>
    <td>Le rapport est en retard parce qu'il a besoin d'une signature.</td>
    <td align="center">43</td>
  </tr>
</table>

About 30 of these tokens come from the instruction and the marks added by Ollama. The French sentence uses more tokens
than the English one. The difference depends on the language and on the vocabulary of the model.

## Step 4: test the memory

<table>
  <tr>
    <th align="left" width="430">Message</th>
    <th align="center" width="170">Tokens read</th>
    <th align="left" width="400">Answer</th>
  </tr>
  <tr>
    <td>My name is Lina and I work in the finance team.</td>
    <td align="center">42</td>
    <td>The model says hello to Lina</td>
  </tr>
  <tr>
    <td>What is my name, and which team do I work in?</td>
    <td align="center">82</td>
    <td>Lina, in the finance team</td>
  </tr>
  <tr>
    <td>The same question after <code>/clear</code></td>
    <td align="center">42</td>
    <td>The model does not know</td>
  </tr>
</table>

The second request has 82 tokens because it contains the first message, the first answer and the new question. The memory
comes from the `application`, which sends the conversation again. The parameters of the model did not change.

Ollama also displays `prompt eval cached`. These tokens are part of the request, but Ollama reuses its earlier calculations
to save time.

## Step 5: watch the context window

<table>
  <tr>
    <th align="left" width="500">Test</th>
    <th align="center" width="250">Tokens</th>
    <th align="center" width="250">Window used</th>
  </tr>
  <tr>
    <td>Chat, short question</td>
    <td align="center">201</td>
    <td align="center">2%</td>
  </tr>
  <tr>
    <td>Chat, with the report</td>
    <td align="center">about 1,200</td>
    <td align="center">15%</td>
  </tr>
  <tr>
    <td>Build, short question</td>
    <td align="center">about 4,500</td>
    <td align="center">55%</td>
  </tr>
</table>

The question is the same in the first and the last test. The difference is the text that the application adds: the
instructions of the agent and the description of its tools. This is why Ollama recommends a window of at least 64,000
tokens for coding agents.

In our session, the answer about the ticket tool contradicts itself. It first says that the team prefers the shared
mailbox, then that it prefers the first tool. Only the second sentence is correct. The report was in the window, but the
model still made a mistake, so we must check its answers.

## Step 6: fill the context window

With `course-llm-small`, the window of 2,048 tokens overflows:

<table>
  <tr>
    <th align="left" width="700">Message</th>
    <th align="center" width="300">Window used</th>
  </tr>
  <tr>
    <td>My name is Lina.</td>
    <td align="center">9%</td>
  </tr>
  <tr>
    <td>First question, with the report</td>
    <td align="center">55%</td>
  </tr>
  <tr>
    <td>Second question, with the report</td>
    <td align="center">101%</td>
  </tr>
  <tr>
    <td>What is my name?</td>
    <td align="center">51%</td>
  </tr>
</table>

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
