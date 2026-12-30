<h1><img alt="Lab: What is context engineering?" src="../../../docs/images/06-context-engineering/lab-header.svg" width="100%"></h1>

**Ask the same question with different files, and see how the context changes the answer.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>25 min</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode, Ollama and the model, installed in the <a href="../../01-0-what-is-ai/lab/README.md#set-up">lab of lesson 1.0</a>. A text editor</td>
  </tr>
</table>

## Goal

A laboratory has four microphones, and a measurement sheet for each one. The microphone Delta has two sheets: an old one of 2023, and the current one of
2026. You look for its sampling frequency, always with the same question.

Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: the sampling frequency.** To store a sound, a computer measures the signal many times per second. Each
measurement is a **sample**, and the number of samples per second is the **sampling frequency**.

<div align="center">

![The same signal, sampled two times. At 8 kHz, there are few points on the curve: 8,000 values per second. At 32 kHz, there are four times more points: 32,000 values per second](../../../docs/images/06-context-engineering/sampling.svg#gh-light-mode-only)
![The same signal, sampled two times. At 8 kHz, there are few points on the curve: 8,000 values per second. At 32 kHz, there are four times more points: 32,000 values per second](../../../docs/images/06-context-engineering/sampling-dark.svg#gh-dark-mode-only)

**Figure 1.** The same signal sampled at 8 kHz and at 32 kHz. With more points, the recording follows the signal more closely.

</div>

The **sampling theorem** gives the limit: the sampling frequency *f*<sub>s</sub> must be more than two times the highest frequency
*f*<sub>max</sub> of the signal.

```math
f_s > 2 \times f_{\text{max}}
```

At 8 kHz, we record the frequencies below 4 kHz. At 32 kHz, we record the frequencies below 16 kHz. A frequency above the limit
is not lost: it appears as a false low frequency in the recording. For this reason, a low-pass filter removes the high
frequencies before the sampling.

If we read a file with the wrong sampling frequency, all the frequencies that we calculate are false. For example, a tone of
1,000 Hz recorded at 32 kHz becomes a tone of 250 Hz if we read the file at 8 kHz.

**Acoustics: the frequencies of sounds.** The human ear hears from about 20 Hz to 20 kHz. The voice on a telephone uses only
300 Hz to 3,400 Hz, so 8 kHz is enough for it. The sound of a machine can contain much higher frequencies, and needs a higher
sampling frequency.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/06-context-engineering/lab/starter` to your desktop, and name the copy `context-lab`.
2. Open a terminal in `context-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `context-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: give all the files

*In the lesson: [an example with too much information](../README.md#an-example-with-too-much-information).*

1. Type `@atlas` and press Enter to attach the first sheet.
2. Attach the four other sheets in the same way: `@delta-2023`, `@delta-2026`, `@nova` and `@orion`.
3. Add this question after the files, then press Enter to send:

```text
What is the sampling frequency of the microphone Delta? Answer in one short sentence.
```

Type `/new`, and do the same thing again. Without a graphics card, the first answer can take one minute.

**Check:** at the bottom of the screen, the context has about 2,000 tokens. Compare the answer with `delta-2026.txt`: the current value is 32 kHz.
In our 8 tests, the model gave only the old value, 8 kHz, 6 times. Twice, it gave several values without choosing.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: give only the useful file

*In the lesson: [selecting the information](../README.md#selecting-the-information).*

Type `/new`. Attach only `@delta-2026`, then ask the same question.

<div align="center">

<img alt="A session in OpenCode with one sheet attached. The model answers that the sampling frequency of the microphone Delta is 32 kHz" src="../../../docs/images/06-context-engineering/lab-opencode-one-file.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** the model answers 32 kHz, and the context has about 540 tokens. The model and the question did not change.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: let the agent choose the file

*In the lesson: [help the agent to find the right file](../README.md#help-the-agent-to-find-the-right-file).*

1. Type `/new`, then press Shift+Tab. The line under the text field shows `Reader`, an agent that can list the files and read them.
2. Ask the same question, without a file.
3. Click on the line above the answer, such as `+ 1 read, 2 tools`, to see the file that the agent opened.

The answer depends on the file that the agent chose. In our 8 tests, the agent gave the current value 5 times, and the old value 3 times. The context has about
1,400 tokens, because the agent does not read the five sheets.

Now give clear names to the two sheets of Delta, in your file manager:

- `delta-2023.txt` becomes `delta-2023-old.txt`.
- `delta-2026.txt` becomes `delta-2026-current.txt`.

Type `/new`, and ask the same question again.

**Check:** the agent answers 32 kHz. In our tests, it was correct 8 times out of 8. We changed only the names of the files.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 4: keep the result for the next session

*In the lesson: [notes for the next session](../README.md#notes-for-the-next-session).*

A new conversation starts with an empty context. Press Shift+Tab to come back to `Chat`, type `/new`, and ask the question without a file. The model
cannot know the answer.

With a text editor, create the file `notes.md` in the folder `context-lab`:

```markdown
# Sampling frequencies

Done
- Delta: 32 kHz (delta-2026-current.txt)

To do
- Atlas, Nova, Orion
```

Type `/new`, attach `@notes`, and ask the question again.

**Check:** the model answers 32 kHz, with about 240 tokens. The note is shorter than the sheet, and it gives its source.

> [!TIP]
> **Go further**
>
> Find the values of the three other microphones with the agent `Reader`, one conversation for each. Compare each value with its sheet, then add it to `notes.md`.

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Key points

- The same model gives a good or a bad answer, depending on the files that it reads.
- An agent that chooses its files needs clear names.
- A short note, with its source, replaces a long document in the next session.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-30
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-27
