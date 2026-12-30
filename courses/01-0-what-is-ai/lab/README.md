<h1><img alt="Lab: What is AI?" src="../../../docs/images/01-0-what-is-ai/lab-header.svg" width="100%"></h1>

**Ask a generative AI on your own computer to explain and to calculate, and compare it with a rule.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min, plus the installation</td>
    <td>Beginner, no code to write</td>
    <td>A computer with 8 GB of memory, 4 GB of free disk space, and a calculator. No account, no cost, no graphics
      card</td>
  </tr>
</table>

## Goal

A student prepares an exercise about sine waves. The student wants to know which parts of the work a generative AI can do.
You ask a small model to explain a notion, then to calculate. For the calculation, you compare its answer with a formula.

The model runs on your computer, and you talk to it in OpenCode. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: the sine wave.** A **signal** is a quantity that changes over time, such as a sound or a voltage. The
simplest signal is the **sine wave**: it repeats the same smooth curve again and again.

- The **period** *T* is the duration of one repetition, in seconds.
- The **frequency** *f* is the number of repetitions per second. Its unit is the hertz (Hz).

<div align="center">

![A sine wave over time. One repetition of the curve lasts one period, T. In this example, the period is 20 milliseconds, so the frequency is 50 hertz](../../../docs/images/01-0-what-is-ai/lab-sine-wave.svg#gh-light-mode-only)
![A sine wave over time. One repetition of the curve lasts one period, T. In this example, the period is 20 milliseconds, so the frequency is 50 hertz](../../../docs/images/01-0-what-is-ai/lab-sine-wave-dark.svg#gh-dark-mode-only)

**Figure 1.** A sine wave. The period T is the time between two peaks, and the frequency f is the number of periods in one second.

</div>

**Mathematics: the inverse.** The period and the frequency are the inverse of each other:

```math
T = \frac{1}{f}
```

For example, the electric network in Europe has a frequency of 50 Hz. Its period is 1 / 50 = 0.02 s, which is 20 milliseconds (ms).
In a duration *t*, a sine wave completes *f* × *t* periods: at 50 Hz, there are 50 × 2 = 100 periods in 2 seconds.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

All the labs of this course use the same two applications. You install them only once.

1. Install [Ollama](https://ollama.com/download), then open it. Ollama runs the model on your computer.
2. Install OpenCode with the instructions for your system on [opencode.ai/docs](https://opencode.ai/docs/). If you
   already have Node.js, this command works too: `npm install -g @opencode/cli`. OpenCode is the application in which you
   talk to the model.
3. Download this repository. Copy the folder `courses/01-0-what-is-ai/lab/starter` to your desktop, and name the copy `ai-lab`.
4. Open a terminal in `ai-lab`. Download the model (2.7 GB), then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

The model is Qwen3.5 2B, a small [generative AI](../README.md#what-is-generative-ai) for text. After the download, it works without
internet.

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `ai-lab`. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: ask for an explanation

*In the lesson: [analyze or create](../README.md#analyze-or-create).*

Type this question, and press Enter:

```text
What is the frequency of a signal? Answer in two sentences.
```

Then ask for the same content in another form. For example:

```text
Explain it again for a child of 10 years.
```

```text
Translate your first answer into French.
```

**Check:** the model writes a new text for each request. Nobody wrote these sentences before: the model creates them. Compare the
first answer with the definition above. In our test, it was correct: "the number of oscillations or cycles per second".

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: ask for a common calculation

*In the lesson: [rules or learning](../README.md#rules-or-learning).*

Type `/new` to start a new conversation. Then ask:

```text
A sine wave has a frequency of 50 Hz. What is its period in milliseconds?
```

<div align="center">

<img alt="A session in OpenCode. The model answers that the period is 20 milliseconds, and it gives the formula T = 1/f" src="../../../docs/images/01-0-what-is-ai/lab-opencode-period.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** the model answers 20 ms, and it often gives the formula *T* = 1 / *f*. Check the value with your calculator.

The model did not receive this formula as a rule. It learned from a very large amount of text, and many texts contain this
calculation with 50 Hz.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: ask for an unusual calculation

*In the lesson: [when another type of AI is better](../README.md#when-another-type-of-ai-is-better).*

Now use numbers that the model has probably never seen together. Type `/new`, then ask:

```text
A sine wave has a frequency of 1234 Hz. How many periods does it complete in 3.7 seconds? Answer with the number only.
```

Type `/new`, and send the same question again. Do it three times, and write each answer in the table. Then calculate
1234 × 3.7 with your calculator.

<table>
  <tr>
    <th align="left" width="400">Who answers</th>
    <th align="center" width="300">Our result</th>
    <th align="center" width="300">Your result</th>
  </tr>
  <tr>
    <td>The model, first time</td>
    <td align="center">53386</td>
    <td></td>
  </tr>
  <tr>
    <td>The model, second time</td>
    <td align="center">46850</td>
    <td></td>
  </tr>
  <tr>
    <td>The model, third time</td>
    <td align="center">840</td>
    <td></td>
  </tr>
  <tr>
    <td>The calculator</td>
    <td align="center">4565.8</td>
    <td align="center">4565.8</td>
  </tr>
</table>

<div align="center">

<img alt="A session in OpenCode. To the question about 1234 hertz and 3.7 seconds, the model answers a wrong number" src="../../../docs/images/01-0-what-is-ai/lab-opencode-wrong.png" width="720">

</div>

**Check:** the answers of the model are wrong, and they change. In the example of the image, the model answers 518. The calculator gives 4565.8 each time.

The calculator applies a rule, so its result is exact and always the same. The model writes the most probable text, and a
number that looks correct is not always correct. For a task with an exact rule, a simple program is the better tool. A
generative AI is useful for the explanation of step 1, which has no exact rule.

> [!TIP]
> **Go further**
>
> Type `/new`, and send the question of step 3 without its last sentence, "Answer with the number only". The model now writes
> its calculation. Find the first line where it makes a mistake, if there is one.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A generative AI creates new content. The same model explains, simplifies and translates.
- It learned from examples, and nobody gave it rules. It answers common questions well.
- For an exact calculation, it can be wrong, and its answer can change. A calculator applies a rule, and does not change.
- Choose the tool for the task: a rule when the task has one, a generative AI to create or to explain.

## Sources

- [Ollama: download](https://ollama.com/download), checked on 2026-12-30
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-30
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
