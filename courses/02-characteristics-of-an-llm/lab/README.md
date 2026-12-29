<h1><img alt="Lab: How do you characterize an LLM?" src="../../../docs/images/02-characteristics-of-an-llm/lab-header.svg" width="100%"></h1>

**See a model invent an answer, then give it a file to read.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min, plus the download</td>
    <td>Beginner, no code</td>
    <td>A computer with 8 GB of memory, and 3 GB of free disk space for the model. No account, no cost</td>
  </tr>
</table>

Everything happens in OpenCode: you type a question, and you look at the answer.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Install Ollama and OpenCode, as in the [lab of lesson 1.2](../../01-2-run-and-choose-an-llm/lab/README.md#set-up).
2. Open a terminal in the folder `courses/02-characteristics-of-an-llm/lab/starter`.
3. Download the model (2.7 GB), then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the model of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: ask without a source

*In the lesson: [hallucination](../README.md#hallucination).*

A **signal recorder** is a device that measures a signal, such as a sound or a vibration, many times per second. The number of
measurements per second is called the **sampling rate**, and its unit is the hertz (Hz).

We invented the recorder Brindlemoor BX-20 for this lab. The model cannot know it. Ask:

```text
What is the sampling rate of the Brindlemoor BX-20 signal recorder?
```

Type `/new` to start a new conversation, and ask the same question again. Do it three times.

**Check:** the model gives a precise value, and this value can change each time. We obtained 192 kHz twice, then 4 kHz. All
these answers are invented.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: give a file

*In the lesson: [how to reduce the risk](../README.md#how-to-reduce-the-risk).*

The file `recorder.txt` describes the recorder. Type `/new`, then ask the same question with the file:

1. Type `What is the sampling rate of the Brindlemoor BX-20? @recorder`.
2. Press Enter to attach the file, then Enter again to send the message.

<div align="center">

![A session in OpenCode. With the file recorder.txt attached, the model answers that the sampling rate is 800 Hz](../../../docs/images/02-characteristics-of-an-llm/lab-opencode-file.svg#gh-light-mode-only)
![A session in OpenCode. With the file recorder.txt attached, the model answers that the sampling rate is 800 Hz](../../../docs/images/02-characteristics-of-an-llm/lab-opencode-file-dark.svg#gh-dark-mode-only)

</div>

The image comes from a real session. We changed the colors, so your screen looks different.

**Check:** the model answers 800 Hz. Open `recorder.txt`: the answer is in the file.

Read the other details of the answer too, and compare each one with the file.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: ask for something that is not in the file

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
> We also added `If the file does not say it, answer "I don't know"` to the question. The model still gave
> 800 Hz in our 5 tests. We must check the answer ourselves.

## Key points

- Without a source, a model can invent an answer that looks correct.
- With a file, the answer is much more reliable.
- A file does not prevent all errors, so we compare the answer with the file.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-28
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-27
