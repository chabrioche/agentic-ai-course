# What is a token?

**How does a model read your text?**

A model does not read words. It reads **tokens**: small pieces of text, often shorter than a word. This is why a model has a size limit, why a long document costs more, and why it can fail to count letters.

## What you will learn

- Explain what a token is, with an example from your work
- Count the tokens in a text
- Predict which texts use more tokens

## Before you start

Read [the first topic](../../courses/01-1-what-is-an-llm/README.md).

## What does a model see?

It sees a list of tokens. The question "What is a token?" has four words, but the model receives five pieces: `What`, ` is`, ` a`, ` token` and `?`.

> [!NOTE]
> **Token**: the unit of text that a model reads and writes. It can be a word, a part of a word or a symbol.

The space belongs to the word that follows it. Punctuation often has its own token. Each token then becomes a number, because a model only works with numbers.

## How do you count tokens?

You use a counter. Each family of models cuts text in its own way, so each one has its own counter. This example uses `tiktoken`, the counter that OpenAI publishes.

```python
import tiktoken

# Load one way of cutting text
encoding = tiktoken.get_encoding("o200k_base")
print(len(encoding.encode("What is a token?")))  # 5
```

> [!TIP]
> Paste one of your own emails in the counter. Compare the number of words with the number of tokens.

A count is exact for one model only. For another model, treat it as an estimate and count again.

## How does a model use tokens?

It writes one token, adds it to the text, and starts again. The answer that appears on your screen was written this way, one piece after the other.

<div align="center">

![The text becomes tokens, the model reads them and adds the next token, then starts again](images/token-loop.svg#gh-light-mode-only)
![The text becomes tokens, the model reads them and adds the next token, then starts again](images/token-loop-dark.svg#gh-dark-mode-only)

</div>

The model never goes back to correct a token. If it starts a sentence badly, it can only continue from there.

## What changes the count?

A common word is often one token. Rare words, code and numbers are cut into more pieces.

<table>
  <tr>
    <th align="left" width="500">Text</th>
    <th align="center" width="250">Words</th>
    <th align="center" width="250">Tokens</th>
  </tr>
  <tr>
    <td>What is a token?</td>
    <td align="center">4</td>
    <td align="center">5</td>
  </tr>
  <tr>
    <td>The meeting is on Monday.</td>
    <td align="center">5</td>
    <td align="center">6</td>
  </tr>
  <tr>
    <td>electroencephalogram</td>
    <td align="center">1</td>
    <td align="center">5</td>
  </tr>
  <tr>
    <td>invoice_total = 1250.75</td>
    <td align="center">3</td>
    <td align="center">8</td>
  </tr>
</table>

> [!WARNING]
> These counts come from `o200k_base`. Another model can give other numbers for the same text.

## Common mistakes

- **"One word is one token."** Often true for common English words, but not for rare words, names or code.
- **"All models count the same way."** Each family has its own list of tokens.
- **"Short text is always cheap."** The answer is made of tokens too, and it also counts.

## Key points

- A model reads tokens, not words.
- Each family of models cuts text in its own way.
- Rare words, code and numbers use more tokens.

## Check your understanding

1. Why does "What is a token?" have more tokens than words?
2. You change model. Can you keep your old token count?
3. Which uses more tokens: a common word or a rare word of the same length?

<details>
<summary>Answers</summary>

1. The question mark is a token of its own.
2. Only as an estimate. Count again with the tool of the new model.
3. The rare word, because it is often cut into more pieces.

</details>

## Sources

- [tiktoken, by OpenAI](https://github.com/openai/tiktoken), checked on 2026-12-25
