<h1><img alt="Lab: What is an LLM?" src="../../../docs/images/01-1-what-is-an-llm/lab-header.svg" width="100%"></h1>

**Count the tokens of a message, then watch the model draw its answer with two temperatures.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>25 min</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode, Ollama and the model, installed in the <a href="../../01-0-what-is-ai/lab/README.md#set-up">lab of lesson 1.0</a>.
      A text editor and a calculator</td>
  </tr>
</table>

## Goal

A laboratory measures the same voltage several times, and each measurement contains noise. You use short sentences about
these measurements to observe three facts of the [lesson](../README.md): a model reads tokens, it draws each token of its
answer, and a stable answer is not always a correct answer.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: noise and the mean.** **Noise** is the part of a measurement that we do not want. It is random: it changes
at each measurement, and we cannot predict its value. To reduce it, we measure several times and we compute the **mean**, which
is the sum of the values divided by their number. The noise is sometimes positive and sometimes negative, so a part of it
disappears in the mean.

```math
\text{mean} = \frac{x_1 + x_2 + \dots + x_n}{n}
```

For example, five measurements of the same voltage give 12.4, 11.8, 12.1, 12.9 and 11.3 V. Their sum is 60.5, and their mean is
60.5 / 5 = 12.1 V.

<div align="center">

![Five measurements of the same voltage. The points are above and below a horizontal line, which is their mean, 12.1 volts](../../../docs/images/01-1-what-is-an-llm/lab-noise-and-mean.svg#gh-light-mode-only)
![Five measurements of the same voltage. The points are above and below a horizontal line, which is their mean, 12.1 volts](../../../docs/images/01-1-what-is-an-llm/lab-noise-and-mean-dark.svg#gh-dark-mode-only)

**Figure 1.** Five measurements of one voltage. The horizontal line is their mean, and each vertical line is the noise of one measurement.

</div>

**Mathematics: probability.** A **probability** is a number between 0 and 1 that says how likely a result is. The
probabilities of all the possible results add up to 1. To **draw** a result is to choose it at random, in a way that follows
these probabilities: a result with a probability of 0.9 is chosen about 9 times out of 10.

An LLM computes a probability for each possible next token, then draws one. The **temperature** is a setting of this draw. At 0,
the model always takes the most probable token. With a higher temperature, less probable tokens are chosen more often.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/01-1-what-is-an-llm/lab/starter` to your desktop, and name the copy `llm-lab`.
2. Open a terminal in `llm-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `llm-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: count the tokens

*In the lesson: [tokenization](../README.md#tokenization).*

Press Shift+Tab: the line under the text field now shows `Count`. This agent always answers `OK`, so the number of tokens
depends only on your message. OpenCode shows this number at the bottom right of the screen, after each answer.

Send each message of the table. Type `/new` before each one, to start a new conversation.

<table>
  <tr>
    <th align="left" width="560">Message</th>
    <th align="center" width="220">Our number</th>
    <th align="center" width="220">Your number</th>
  </tr>
  <tr>
    <td><code>noise</code></td>
    <td align="center">170</td>
    <td></td>
  </tr>
  <tr>
    <td><code>The signal is noisy, so we compute the mean of ten measurements.</code></td>
    <td align="center">183</td>
    <td></td>
  </tr>
  <tr>
    <td><code>Le signal est bruité, donc nous calculons la moyenne de dix mesures.</code></td>
    <td align="center">185</td>
    <td></td>
  </tr>
  <tr>
    <td><code>x = (12.4 + 11.8 + 12.1 + 12.9 + 11.3) / 5</code></td>
    <td align="center">204</td>
    <td></td>
  </tr>
</table>

<div align="center">

<img alt="A session in OpenCode with the agent Count. The message is the English sentence, the answer is OK, and the bottom of the screen shows 183 tokens" src="../../../docs/images/01-1-what-is-an-llm/lab-opencode-tokens.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

The word `noise` is one token. The other 169 tokens are not in your message: OpenCode adds instructions for the model, and marks
that separate the messages. Subtract 169 from each number to obtain the tokens of the message.

**Check:** the English sentence has 13 words and 14 tokens. The French sentence has 12 words and 16 tokens. The formula is the
shortest line, and it has 35 tokens, because each digit and each sign is a token.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: change the temperature

*In the lesson: [from scores to probabilities](../README.md#from-scores-to-probabilities) and [generation](../README.md#generation).*

Press Shift+Tab to go back to `Chat`. In this folder, the temperature is 0. Send this request three times, with `/new` before
each one:

```text
Suggest a name for a noise filter. Answer with the name only.
```

Now change the temperature:

1. Press Ctrl+C to leave OpenCode.
2. Open `opencode.json` in a text editor. Replace `"temperature": 0` with `"temperature": 1.5`, and save the file.
3. Start `opencode` again, and send the same request three times.

**Check:** at temperature 0, the three answers are the same. At 1.5, they vary. We obtained "SilenceGuard" three times, then
"QuietWhisper", "NoisyWave" and "SilenceGuard".

<details>
<summary>Hint</summary>

If the answers do not vary at 1.5, check that you typed `/new` before each request, and that you started OpenCode again after you
saved the file.

</details>

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: compare stable and correct

*In the lesson: [what this changes in practice](../README.md#what-this-changes-in-practice).*

Keep the temperature at 1.5. Send this question three times, with `/new` before each one:

```text
What is the mean of 12.4, 11.8, 12.1, 12.9 and 11.3? Answer with the number only.
```

Then set the temperature back to 0, as in step 2, and send the question three times again.

<table>
  <tr>
    <th align="left" width="300">Temperature</th>
    <th align="center" width="350">Our answers</th>
    <th align="center" width="350">Your answers</th>
  </tr>
  <tr>
    <td>1.5</td>
    <td align="center">12.3, 11.8, 12</td>
    <td></td>
  </tr>
  <tr>
    <td>0</td>
    <td align="center">12.0, 12.0, 12.0</td>
    <td></td>
  </tr>
  <tr>
    <td>The calculator</td>
    <td align="center">12.1</td>
    <td align="center">12.1</td>
  </tr>
</table>

<div align="center">

<img alt="A session in OpenCode. At temperature 0, the model answers 12.0 to the question about the mean. The correct value is 12.1" src="../../../docs/images/01-1-what-is-an-llm/lab-opencode-mean.png" width="720">

</div>

**Check:** at temperature 0, the model gives the same number each time. In our test, this number was 12.0, and the correct
mean is 12.1.

A temperature of 0 makes the answer stable, and not correct. The model does not compute the mean: it writes the most probable
tokens after your question. We must check a number with a calculator, at any temperature.

> [!TIP]
> **Go further**
>
> With the agent `Count`, compare the number of tokens of a sentence in your own language and of its English translation. Then
> try one long technical word, such as `electroencephalography`.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A model reads tokens, and not words. Numbers, signs and languages other than English often need more tokens.
- The application adds tokens that you do not see, such as its instructions for the model.
- The model draws each token. At temperature 0, the answer is stable. With a higher temperature, it varies.
- A stable answer can be wrong. The model writes probable text, and does not calculate.

## Sources

- [OpenCode documentation: agents](https://opencode.ai/docs/agents/) and [models](https://opencode.ai/docs/models/), checked on
  2026-12-30
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
