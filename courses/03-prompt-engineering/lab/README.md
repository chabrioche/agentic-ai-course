<h1><img alt="Lab: What is prompt engineering?" src="../../../docs/images/03-prompt-engineering/lab-header.svg" width="100%"></h1>

**Improve a request step by step, to sort the noises of voice recordings.**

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

A team records voices, and each recording can contain a noise. The team wants to know which noise it must remove. You write the
requests in OpenCode, and you compare the answers.

Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: frequency and noise.** A sound is a vibration of the air. Its **frequency** is the number of vibrations
per second. The unit is the hertz (Hz), and 1 kHz is 1,000 Hz. A deep sound has a low frequency, and a sharp sound has a high
frequency. A **noise** is a signal that we do not want. In this lab, the voice is between 100 Hz and 8 kHz, and the noises are
below or above it.

<div align="center">

![The frequencies, from low to high. A rumble at 30 Hz and a hum at 50 Hz are below the voice. The voice goes from 100 Hz to 8 kHz. A hiss at 12 kHz and a whistle at 15 kHz are above it](../../../docs/images/03-prompt-engineering/noise-and-voice.svg#gh-light-mode-only)
![The frequencies, from low to high. A rumble at 30 Hz and a hum at 50 Hz are below the voice. The voice goes from 100 Hz to 8 kHz. A hiss at 12 kHz and a whistle at 15 kHz are above it](../../../docs/images/03-prompt-engineering/noise-and-voice-dark.svg#gh-dark-mode-only)

**Figure 1.** The frequencies of the voice and of the noises around it, from low to high. A filter keeps the middle, and removes the two sides.

</div>

A noise outside the frequencies of the voice is easy to remove: a **filter** reduces the frequencies below or above a limit,
and keeps the voice.

**Physics: where the noises come from.** Each noise of the lab has a physical cause:

- A **hum** at 50 Hz comes from the electric network. In Europe, its voltage changes direction 50 times per second, and
  badly protected cables add this frequency to the recording. In North America, the network works at 60 Hz.
- A **rumble** is a very deep noise, for example from the wind on the microphone.
- A **hiss** and a **whistle** are sharp noises from electronic devices, such as an amplifier or an old screen.

The human ear hears from about 20 Hz to 20 kHz, so all these noises are audible.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/03-prompt-engineering/lab/starter` to your desktop, and name the copy `prompt-lab`.
2. Open a terminal in `prompt-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `prompt-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: make a vague request clear

*In the lesson: [the four parts of a request](../README.md#the-four-parts-of-a-request).*

The file `recordings.txt` describes six recordings. First, send a vague request:

1. Type `Summarize this file. @recordings`.
2. Press Enter to attach the file, then Enter again to send the message.

The answer is long, and the model chooses its form. Now type `/new` to start a new conversation, and paste this request:

```text
We meet tomorrow, to decide which noise to remove first.
Make a table of the 6 recordings of this file.
Use only the file. If a value is not written, answer "unknown".
Use 3 columns: number, noise, frequency.
```

OpenCode shows a short label, such as `[Pasted ~4 lines]`, instead of the text. After it, type a space and `@recordings`, then press Enter two times, as
before. If you paste `@recordings` with the request, OpenCode does not attach the file.

**Check:** you obtain a table with 6 lines. The hum is at 50 Hz, the whistle at 15 kHz, the rumble at 30 Hz and the hiss at 12 kHz.

Compare lines 3 and 5 with the file. Recording 5 has a noise without a frequency, so "unknown" is correct. Recording 3 has no noise, but the
model often writes "unknown" there too. Our request did not say what to write in this case.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: add examples

*In the lesson: [when do you add examples?](../README.md#when-do-you-add-examples)*

The team now wants a short label for each note. Type `/new`, then send a request without an example:

```text
Classify this note about a voice recording: "A hiss at 12 kHz covers the voice."
```

The model invents its own categories. Type `/new` again, and send the same note with four examples:

```text
Classify the last note, in the same format.
"There is a hum at 50 Hz under the voice." = hum, low frequency
"A whistle at 15 kHz is louder than the voice." = whistle, high frequency
"The wind makes a rumble at 30 Hz." = rumble, low frequency
"The voice is clear from start to end." = no noise
"A hiss at 12 kHz covers the voice." =
```

<div align="center">

<img alt="A session in OpenCode. After four examples, the model answers: hiss, high frequency" src="../../../docs/images/03-prompt-engineering/lab-opencode-examples.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** the answer is `hiss, high frequency`. You did not explain the format: the model found it in the examples.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: test the prompt, and change one thing

*In the lesson: [testing on real cases](../README.md#testing-on-real-cases).*

One good answer does not prove that the prompt is good. Send the request of step 2 again with each note of the table. Change its last line in a
text editor, then paste the request. Type `/new` before each one.

<table>
  <tr>
    <th align="left" width="440">Last line of the request</th>
    <th align="left" width="280">Right answer</th>
    <th align="left" width="280">Your answer</th>
  </tr>
  <tr>
    <td><code>"The fan makes a deep noise at 40 Hz." =</code></td>
    <td>A noise, low frequency</td>
    <td></td>
  </tr>
  <tr>
    <td><code>"We hear only the speaker, without any problem." =</code></td>
    <td>no noise</td>
    <td></td>
  </tr>
</table>

The first note works in most cases. The second one is more difficult, because it does not contain the word "voice" or the name of a noise. In our 8 tests, the model gave the right
label 6 times, often with other words around it. It also invented `loud, high volume` and `voice, normal frequency`.

Now change one thing. Add this line after the first line of the request, then test the two notes again:

```text
If the voice has no problem, answer: no noise
```

**Check:** the second note now gives `no noise`, without other words. The first note still gives a low frequency, so
the change did not create a new error.

> [!TIP]
> **Go further**
>
> Type `/new`, then press Shift+Tab to choose the agent `Tutor`. Its [system prompt](../README.md#what-is-a-system-prompt) says "Never give the final value". Ask
> `The highest frequency of my signal is 4 kHz. Which sampling frequency do I need?` The model often gives the value, 8 kHz: a
> system prompt is not a protection.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A clear request gives the context, the task, the constraints and the format.
- Examples show a format without explaining it.
- We test a prompt on several cases, and we change one thing at a time.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-30
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-27
