---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: Every slide layout
---

<!-- _class: title -->

# What is a token?

How does a model read your text?

---

<!-- _class: section -->

# Tokens and words

---

<!-- _class: statement -->

# A model never sees your words.

It sees tokens.

---

<!-- _class: definition -->

## Token

The unit of text that a model reads and writes.

It can be a word, a part of a word or a symbol.

---

## A model reads tokens, not words

- A token is a piece of text
- A common word is often one token
- A rare word is often several tokens

> [!NOTE]
> Each family of models cuts text in its own way.

---

<!-- _class: section -->

# Words are not tokens

---

<!-- _class: compare -->

## Do not confuse them

### Words

- What people count
- Separated by spaces

### Tokens

- What models count
- Can include a space

---

<!-- _class: steps -->

## Text goes through three steps

1. The text is cut into tokens
2. Each token becomes a number
3. The model reads the numbers

---

<!-- _class: picture plant -->

## A model learns from examples

- It reads a very large amount of text
- It learns which token often comes next
- It keeps patterns, not a copy of each page
- After training, it does not learn from your chats by itself

---

<!-- _class: diagram-slide -->

## A model writes one token at a time

![The text becomes tokens, the model reads them and adds the next token, then starts again](../images/token-loop.svg)

---

<!-- _class: picture planet -->

## The context window is its whole world

- The model only sees the text you give it
- Everything in the window is made of tokens
- When the window is full, something must go out

---

<!-- _class: quiz -->

## How many tokens are in “What is a token?”

1. 3 tokens
2. 4 tokens
3. 5 tokens
4. 16 tokens

---

<!-- _class: quiz -->

## The question mark is a token too

1. 3 tokens
2. 4 tokens
3. **5 tokens**
4. 16 tokens

Counted with the `o200k_base` encoding.

---

<!-- _class: section -->

# How do you count?

---

<!-- _class: number -->

# 5

tokens in “What is a token?”, for only four words

---

<!-- _class: split -->

## A few lines of code count tokens

```python
import tiktoken as tk

name = "o200k_base"
enc = tk.get_encoding(name)
ids = enc.encode("Hello you")
print(len(ids))
```

> [!WARNING]
> Other models give another count.

---

<!-- _class: terminal -->

## Demo: count your own text

```text
$ python count.py "What is a token?"

What | is | a | token | ?

5 tokens
```

---

<!-- _class: diagram-slide -->

## An agent works in a loop

![You give a goal. The model chooses an action, a tool returns a result, until the goal is reached](../images/agent-loop.svg)

---

<!-- _class: diagram-slide -->

## A harness surrounds the agent

![A harness contains an agent, and the agent contains a model](../images/harness-layers.svg)

---

<!-- _class: picture mountain -->

## Tokens have a cost

| What you send | Effect |
| --- | --- |
| A long document | More tokens to pay |
| A long answer | More tokens, more time |
| The same text again | Counted again |

---

<!-- _class: section -->

# Now you try

---

<!-- _class: activity -->

## Your turn

### 5 minutes, in pairs

1. Choose a sentence from your work
2. Guess its number of tokens
3. Count them, then compare

---

<!-- _class: recap -->

## Remember these points

- Models read tokens, not words
- Each model has its own way to cut text
- Count with the tool of your model
