# Lab: count your tokens

**Measure how many tokens your own texts use, and find what makes the number grow.**

<table>
  <tr>
    <th align="left" width="250">Time</th>
    <th align="left" width="250">Level</th>
    <th align="left" width="500">You need</th>
  </tr>
  <tr>
    <td>30 min</td>
    <td>Beginner</td>
    <td>Python 3, a terminal, no account and no cost</td>
  </tr>
</table>

## Goal

Your team wants to send its emails and reports to a model. Before that, you must know how large they are. At the end, you have a small program that counts the tokens in any text.

## Set up

Run these commands in the `starter/` folder:

```bash
python -m venv .venv
source .venv/bin/activate
pip install tiktoken
python count.py
```

The program stops with the message `Step 1 is not done`. Your set-up works.

> [!WARNING]
> Do not use a private or confidential text. Choose one that you could show to the room.

## Step 1: count one sentence

Open `count.py` and complete the function `count_tokens`. It receives a text and returns a number.

```python
def count_tokens(text):
    # YOUR TURN (step 1): encode the text and return its length
    raise NotImplementedError("Step 1 is not done")
```

**Check:** `python count.py "What is a token?"` prints 5.

<details>
<summary>Hint</summary>

`encoding.encode(text)` gives a list. Python has a function that returns the length of a list.

</details>

## Step 2: compare four texts

Count the tokens in each text below. Write your guess first, then the result.

<table>
  <tr>
    <th align="left" width="500">Text</th>
    <th align="center" width="250">Your guess</th>
    <th align="center" width="250">Result</th>
  </tr>
  <tr>
    <td>A sentence from an email</td>
    <td align="center"></td>
    <td align="center"></td>
  </tr>
  <tr>
    <td>The same sentence in another language</td>
    <td align="center"></td>
    <td align="center"></td>
  </tr>
  <tr>
    <td>A line of code</td>
    <td align="center"></td>
    <td align="center"></td>
  </tr>
  <tr>
    <td>A rare technical word</td>
    <td align="center"></td>
    <td align="center"></td>
  </tr>
</table>

**Check:** at least one of your guesses was wrong, and you can say why.

## Step 3: see the pieces

Print each token instead of the total. Look at where the words are cut.

**Check:** `electroencephalogram` appears in five pieces.

<details>
<summary>Hint</summary>

`encoding.decode([token])` turns one token back into text. Use it in a loop.

</details>

## What did you notice?

1. Which text has the most tokens for each word?
2. What would you remove from a long document before you send it to a model?

## Go further

Count the tokens in a whole report. Then remove the parts that the model does not need, and count again.

## Solution

Try each step before you look at the `solution/` folder.
