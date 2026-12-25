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

![bg left:42%](../images/bookshelf.png)

## A model has a fixed vocabulary

- It is a list of known tokens
- New words are built from smaller tokens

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
