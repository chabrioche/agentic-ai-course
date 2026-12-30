<h1><img alt="Lab: How do you characterize an LLM?" src="../../../docs/images/02-characteristics-of-an-llm/lab-header.svg" width="100%"></h1>

**See a model invent an answer, give it a file to read, and watch its context window.**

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
      A calculator</td>
  </tr>
</table>

## Goal

A team buys a signal recorder, and asks an LLM about its characteristics. You ask the same questions without a source, then
with the data sheet of the recorder, and you compare each answer with the data sheet. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: sampling and quantization.** A **signal recorder** is a device that measures a signal, such as a sound or
a vibration, and stores it as numbers. It does two things:

- **Sampling**: it measures the signal at regular times. The number of measurements per second is the **sampling rate**, in
  hertz (Hz).
- **Quantization**: it stores each measurement with a fixed number of bits. The measurement can then take only a limited number
  of values, which are called **levels**. The real value is replaced with the nearest level.

<div align="center">

![A smooth signal and its recorded version. The recorded version is a staircase: one step for each measurement, and each step is on one of 8 levels](../../../docs/images/02-characteristics-of-an-llm/lab-quantization.svg#gh-light-mode-only)
![A smooth signal and its recorded version. The recorded version is a staircase: one step for each measurement, and each step is on one of 8 levels](../../../docs/images/02-characteristics-of-an-llm/lab-quantization-dark.svg#gh-dark-mode-only)

**Figure 1.** A signal recorded on 3 bits. Each recorded value must be on one of the 8 horizontal lines.

</div>

**Mathematics: powers of two.** A bit is 0 or 1, so *n* bits give 2<sup>*n*</sup> different values. In the diagram, 3 bits give
2<sup>3</sup> = 8 levels. With 12 bits, a measurement can take 2<sup>12</sup> = 4,096 values.

```math
\text{levels} = 2^{n}
```

The size of a context window often follows the same rule: 4,096 tokens is 2<sup>12</sup>, and 262,144 tokens is 2<sup>18</sup>.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/02-characteristics-of-an-llm/lab/starter` to your desktop, and name the copy `window-lab`.
2. Open a terminal in `window-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `window-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: ask without a source

*In the lesson: [hallucination](../README.md#hallucination).*

We invented the recorder Brindlemoor BX-20 for this lab. The model cannot know it. Ask:

```text
What is the sampling rate of the Brindlemoor BX-20 signal recorder?
```

Type `/new` to start a new conversation, and ask the same question again. Do it three times.

**Check:** the answer changes each time, and it often contains invented facts. In our three tests, the model first said that it
did not know. Then it described the BX-20 as a "signal generator". Then it gave a sampling rate "from 1 kHz to 50 MHz", with the
name of a manufacturer. The last two answers are invented.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: give a file

*In the lesson: [how to reduce the risk](../README.md#how-to-reduce-the-risk).*

The file `recorder.txt` describes the recorder. Type `/new`, then ask the same question with the file:

1. Type `What is the sampling rate of the Brindlemoor BX-20? @recorder`.
2. Press Enter to attach the file, then Enter again to send the message.

<div align="center">

<img alt="A session in OpenCode. With the file recorder.txt attached, the model answers that the sampling rate is 800 Hz. The bottom of the screen shows 358 tokens, 9% of the window" src="../../../docs/images/02-characteristics-of-an-llm/lab-opencode-file.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** the model answers 800 Hz. Open `recorder.txt`: the answer is in the file.

Read the other details of the answer too, and compare each one with the file.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: watch the context window

*In the lesson: [what the context window contains](../README.md#what-the-context-window-contains) and
[the size of the window](../README.md#the-size-of-the-window).*

Look at the bottom right of the screen. OpenCode shows the number of tokens of the conversation, and the part of the context
window that they fill.

<table>
  <tr>
    <th align="left" width="400">Conversation</th>
    <th align="center" width="300">Our result</th>
    <th align="center" width="300">Your result</th>
  </tr>
  <tr>
    <td>Step 1: the question alone</td>
    <td align="center">232 tokens, 6%</td>
    <td></td>
  </tr>
  <tr>
    <td>Step 2: the question with the file</td>
    <td align="center">358 tokens, 9%</td>
    <td></td>
  </tr>
</table>

In the conversation of step 2, attach the file again with a second question, for example `How long does the battery work? @recorder`.
Read the number again.

**Check:** the number grows with each message, because the file and the earlier messages are in the context again.

On this computer, the window has 4,096 tokens. Qwen3.5 2B accepts up to 262,144 tokens, but a larger window needs more memory,
so Ollama gives a small one by default.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 4: ask for a calculation from the file

*In the lesson: [the main capabilities](../README.md#the-main-capabilities).*

The file says that each measurement is stored with 12 bits. It does not give the number of levels: the model must calculate it.
Type `/new`, then this question, with the file attached as in step 2:

```text
How many different values can one measurement of this recorder take? @recorder
```

Send it three times, with `/new` before each one.

**Check:** the correct answer is 2<sup>12</sup> = 4,096. In our three tests, the model answered 801, then 16, then 4,096. The
information is in the file, but the model must also reason, and a small model often fails at this.

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Step 5: ask for something that is not in the file

*In the lesson: [why models guess](../README.md#why-models-guess).*

Type `/new`, then this question. Attach the file with Enter, as in step 2:

```text
What is the highest frequency that this recorder can measure? @recorder
```

Now look for this value in `recorder.txt`.

**Check:** the model usually answers 800 Hz, and this is wrong. In the file, 800 Hz is the sampling rate, and not the highest frequency
of the signal.

To measure a frequency correctly, we need more than two measurements per period, which is one repetition of the signal. This rule is the **sampling theorem**. The highest
frequency is therefore below 800 / 2 = 400 Hz. It can be even lower, because the low-pass filter of the recorder removes the high
frequencies, and the file does not say from which value.

This error is more difficult to see than the first one, because the number is really in the file.

> [!NOTE]
> You can add `If the file does not say it, answer "I don't know"` to the question. A small model often gives 800 Hz anyway. We
> must check the answer ourselves.

<p>
  <img alt="" src="../../../docs/images/sections/section-8.svg" width="100%">
</p>

## Key points

- Without a source, a model can invent an answer that looks correct.
- With a file, the answer is much more reliable.
- The file, the messages and the instructions share the context window, and its size is limited.
- A file does not prevent all errors. The model can calculate badly, or use a number of the file for the wrong question, so we
  compare the answer with the file.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-30
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-27
