# What is a token?

**How does a model read your text?**

A model does not read words. It reads **tokens**: small pieces of text, often shorter than a word.


> [!NOTE]
> A token is the unit of text that a model reads and writes.

## How do you count tokens?

Each family of models cuts text in its own way, so you use its own counter. This example uses
`tiktoken`, the counter that OpenAI publishes.

```python
import tiktoken

# Load one way of cutting text
encoding = tiktoken.get_encoding("o200k_base")
print(len(encoding.encode("What is a token?")))  # 5
```

> [!TIP]
> Paste one of your own emails in the counter, and compare the number of words and tokens.

## How does a model use tokens?

It writes one token, adds it to the text, and starts again.

![The text becomes tokens, the model reads them and adds the next token, then starts again](images/token-loop.svg)

## What changes the count?

| Text | What to expect |
| --- | --- |
| Common English words | Often one token each |
| Rare words and names | Often several tokens |
| Code and other languages | It depends on the model |

> [!WARNING]
> A count from one model is only an estimate for another model.

1. Choose the model.
2. Count with its own tool, and see [the first topic](../../courses/01-what-is-an-llm/README.md).
