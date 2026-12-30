<h1><img alt="Lab: Run and choose an LLM" src="../../../docs/images/01-2-run-and-choose-an-llm/lab-header.svg" width="100%"></h1>

**Run two models of different sizes on your own computer, and choose one for a task.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>25 min, plus one download</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode, Ollama and the first model, installed in the <a href="../../01-0-what-is-ai/lab/README.md#set-up">lab of lesson 1.0</a>.
      2 GB of free disk space for the second model</td>
  </tr>
</table>

## Goal

A laboratory records sounds, and its recordings must stay on its own computers. It wants an assistant that answers questions
about the quality of a recording. You test two [open-weight models](../README.md#closed--and-open-weight-models) of the same family, Qwen3.5 0.8B and
Qwen3.5 2B, and you decide which one fits.

Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: the signal-to-noise ratio.** A recording contains the **signal** that we want and **noise** that we do not
want. The **signal-to-noise ratio** (SNR) compares the power of the two. A high SNR means a clean recording.

The ratio can be very large, so we write it in **decibels** (dB), with a logarithm:

```math
\text{SNR} = 10 \times \log_{10}\left(\frac{P_{\text{signal}}}{P_{\text{noise}}}\right)
```

<table>
  <tr>
    <th align="center" width="500">Power of the signal, compared with the noise</th>
    <th align="center" width="500">SNR</th>
  </tr>
  <tr>
    <td align="center">10 times larger</td>
    <td align="center">10 dB</td>
  </tr>
  <tr>
    <td align="center">100 times larger</td>
    <td align="center">20 dB</td>
  </tr>
  <tr>
    <td align="center">1,000 times larger</td>
    <td align="center">30 dB</td>
  </tr>
</table>

Each time the power is multiplied by 10, the SNR increases by 10 dB.

**Computer science: bits and bytes.** A **bit** is a 0 or a 1. A **byte** is 8 bits, and a gigabyte (GB) is one billion
bytes. A model is a list of numbers, its **parameters**. Its size in memory is the number of parameters multiplied by the
number of bits of each one:

- Qwen3.5 2B: 1.9 billion parameters × 8 bits = 15.2 billion bits = 1.9 GB.
- Qwen3.5 0.8B: 0.75 billion parameters × 8 bits = 6 billion bits = 0.75 GB.

The files that you download are a little larger, 2.7 GB and 1.3 GB, because they also contain the part that reads images.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/01-2-run-and-choose-an-llm/lab/starter` to your desktop, and name the copy `model-lab`.
2. Open a terminal in `model-lab`. Download the second model (1.3 GB), then start OpenCode:

```bash
ollama pull qwen3.5:0.8b
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `model-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: find the model and the application

*In the lesson: [the role of each part](../README.md#the-role-of-each-part) and
[closed- and open-weight models](../README.md#closed--and-open-weight-models).*

OpenCode is the application: it shows the conversation, and it sends your text to a model. Type `/models` to see the models
that it can use here.

<div align="center">

![The list of models in OpenCode. It contains two models, qwen3.5:0.8b and qwen3.5:2b, under the name Ollama](../../../docs/images/01-2-run-and-choose-an-llm/lab-opencode-models.png)

</div>

The image is a screenshot of a real session on our computer.

The two models are under `Ollama`, the program that runs them on your computer. Press Esc to close the list.

Now turn off your internet connection, and ask:

```text
What is noise in a recording? Answer in two sentences.
```

**Check:** the model answers without internet. Its parameters are in a file on your disk, so your text does not leave your
computer. Turn the connection on again.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: test the memory

*In the lesson: [a model without memory](../README.md#a-model-without-memory).*

Type `/new` to start a new conversation. Send these two messages, one after the other:

```text
The signal-to-noise ratio of my recording is 20 dB.
```

```text
What is the signal-to-noise ratio of my recording?
```

After each answer, read the number of tokens at the bottom right of the screen. Then type `/new`, and send only the second
message.

**Check:** the model answers 20 dB in the same conversation, and it does not know the value after `/new`. The number of
tokens grows with each message, because OpenCode sends the whole conversation again. We obtained 251 tokens, then 368. The
memory is in the application, and not in the model.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: compare two sizes

*In the lesson: [the memory that a model needs](../README.md#the-memory-that-a-model-needs) and
[three questions before choosing](../README.md#three-questions-before-choosing).*

Send the three questions of the table to Qwen3.5 2B, with `/new` before each one. Then type `/models`, choose `qwen3.5:0.8b`,
and send them again. The correct answers come from the notions above.

1. `Which recording has less noise: recording A with a signal-to-noise ratio of 12 dB, or recording B with 35 dB? Answer with one letter.`
2. `The signal-to-noise ratio is 20 dB. How many times is the power of the signal larger than the power of the noise? Answer with the number only.`
3. `The power of a signal is 1000 times the power of the noise. What is the signal-to-noise ratio in dB? Answer with the number only.`

<table>
  <tr>
    <th align="left" width="160">Question</th>
    <th align="center" width="180">Correct answer</th>
    <th align="center" width="220">Our Qwen3.5 2B</th>
    <th align="center" width="220">Our Qwen3.5 0.8B</th>
    <th align="center" width="220">Your two models</th>
  </tr>
  <tr>
    <td>1</td>
    <td align="center">B</td>
    <td align="center">B, B, B</td>
    <td align="center">B, B, B</td>
    <td></td>
  </tr>
  <tr>
    <td>2</td>
    <td align="center">100</td>
    <td align="center">100, 100, 100</td>
    <td align="center">50, 16.5, 816,645</td>
    <td></td>
  </tr>
  <tr>
    <td>3</td>
    <td align="center">30</td>
    <td align="center">12, 93, 30</td>
    <td align="center">60, 60, 60</td>
    <td></td>
  </tr>
</table>

We sent each question three times. The image shows question 2 with the small model.

<div align="center">

![A session in OpenCode with the model qwen3.5:0.8b. To question 2, it answers a wrong number](../../../docs/images/01-2-run-and-choose-an-llm/lab-opencode-small.png)

</div>

**Check:** the two models answer the first question. Only the larger model answers the second one. For the third one, the two
models are not reliable.

Now decide for the laboratory:

- To compare two recordings, the small model is enough, and it uses less memory.
- To convert decibels, the laboratory needs the larger model, and a check of each result.
- For the third calculation, no model of this lab is enough. The formula in a spreadsheet is a better tool.

> [!NOTE]
> After each answer, OpenCode shows the speed in tokens per second (`tok/s`). A smaller model is usually faster. On our
> computer, without a graphics card, we measured the opposite: about 24 tokens per second for 2B, and 7 for 0.8B. Measure the
> speed on the computer that will run the model, and do not rely on the size alone.

> [!TIP]
> **Go further**
>
> Ask each model `Explain what the signal-to-noise ratio is, in five sentences.` Count the sentences, and check each one with
> the notions above. In our test, the small model wrote more than five sentences, and one of them was false.
>
> To remove a model from your computer, use `ollama rm`, followed by its name.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- The application and the model are two parts. An open-weight model can run on your computer, without internet.
- The memory of a conversation is in the application, which sends the earlier messages again.
- The size of a model in memory is its number of parameters multiplied by the bits of each one.
- Test the models on your own task. Choose the smallest one that does it well, and keep a check for its results.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
- [OpenCode documentation: models](https://opencode.ai/docs/models/) and [providers](https://opencode.ai/docs/providers/),
  checked on 2026-12-30
