<h1><img alt="Lab: Loop engineering" src="../../../docs/images/08-loop-engineering/lab-header.svg" width="100%"></h1>

**Do the rounds of a loop by hand: ask, check with a command, and send the error back to the agent.**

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
      A text editor</td>
  </tr>
</table>

## Goal

A team wrote a long note about the filter of a temperature sensor. The note must fit on a small screen of the factory, so it
must have 40 to 50 words, and keep two values. You ask an agent to rewrite it, you count the words with a command, and you send
the error back until the check passes. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: the moving average.** The note describes a **moving average filter**. This filter replaces each value
of a signal with the mean of the last *N* values, which are called **samples**. The noise changes fast, so it becomes smaller in
the mean. The slow part of the signal, here the temperature, stays.

```math
y[n] = \frac{x[n] + x[n-1] + \dots + x[n-N+1]}{N}
```

In the note, *N* is 8 samples, and the sensor measures 100 samples per second: its **sampling rate** is 100 Hz. The filter
therefore uses the last 8 / 100 = 0.08 seconds of the signal.

**Automatic control: the closed loop.** A heating system with a thermostat is a **closed loop**. It has a **setpoint**, the
temperature that we want. A sensor **measures** the real temperature. The **error** is the difference between the two, and
the system uses it to **correct** the heating. Then it measures again.

<div align="center">

![A closed loop. The setpoint and the measurement give an error. The agent uses the error to correct the file, and the check measures the file again](../../../docs/images/08-loop-engineering/lab-closed-loop.svg#gh-light-mode-only)
![A closed loop. The setpoint and the measurement give an error. The agent uses the error to correct the file, and the check measures the file again](../../../docs/images/08-loop-engineering/lab-closed-loop-dark.svg#gh-dark-mode-only)

**Figure 1.** The closed loop of this lab. The error is the difference between the setpoint and the word count.

</div>

The loop of this lab has the same parts:

1. **Setpoint**: 40 to 50 words.
2. **Error**: you compare the count with the setpoint, and you send the difference to the agent.
3. **Agent**: it rewrites the text, to reduce the error.
4. **File**: it contains the new text.
5. **Check**: a command counts the words of the file. This is the measurement.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/08-loop-engineering/lab/starter` to your desktop, and name the copy `loop-lab`.
2. Open a terminal in `loop-lab`, and start OpenCode:

```bash
opencode
```

The folder contains `filter.txt`, the note of 131 words, and `original.txt`, a copy that you keep unchanged.

**Check:** the line under the text field shows `Writer · qwen3.5:2b`. This agent can read and edit the files of the folder
without asking.

> [!WARNING]
> Always start OpenCode from `loop-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: do one round

*In the lesson: [the request and its check](../README.md#the-request-and-its-check).*

Send the request:

```text
Rewrite the file filter.txt with 40 to 50 words. Keep the two values: 8 samples and 100 Hz.
```

When the agent stops, do not trust its message. Measure the file. In OpenCode, a line that starts with `!` is a command for
your computer, and not a message for the model. Type:

```text
!wc -w filter.txt
```

On Windows, type `!(Get-Content filter.txt | Measure-Object -Word).Words` instead.

**Check:** the command prints the number of words of the file. In our first round, the agent answered that it read the file, but
it did not change it: the command still counted 131 words. In another session, the first round gave 46 words.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: send the error back

*In the lesson: [the error goes back to the agent](../README.md#the-error-goes-back-to-the-agent) and
[the stop conditions](../README.md#the-stop-conditions).*

If the count is not between 40 and 50, send the error to the agent, with your own number:

```text
The file has 131 words. The goal is 40 to 50 words. Rewrite the file.
```

Then run the command again. Repeat these two actions until the check passes. Stop after 4 rounds, even if it does not
pass: a loop needs a limit.

<table>
  <tr>
    <th align="left" width="250">Round</th>
    <th align="center" width="375">Our number of words</th>
    <th align="center" width="375">Your number of words</th>
  </tr>
  <tr>
    <td>1</td>
    <td align="center">131</td>
    <td></td>
  </tr>
  <tr>
    <td>2</td>
    <td align="center">42</td>
    <td></td>
  </tr>
  <tr>
    <td>3</td>
    <td align="center">not needed</td>
    <td></td>
  </tr>
</table>

<div align="center">

<img alt="The end of a session in OpenCode. After the first request, the command wc counts 131 words. We send this error to the agent. It rewrites the file, and the command counts 42 words" src="../../../docs/images/08-loop-engineering/lab-opencode-loop.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** the count is between 40 and 50, or you stopped after 4 rounds. In the image, the agent says "exactly 40 words", and
the command counts 42. The check passes, but only the command gives the true number.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: look at what the check does not see

*In the lesson: [what the check does not see](../README.md#what-the-check-does-not-see).*

The command counts words. It does not read them. Open `filter.txt` and `original.txt` in a text editor, and answer three
questions:

1. Is `8 samples` in the new note?
2. Is `100 Hz` in the new note?
3. Does the new note contain a fact that is not in the original?

**Check:** you have an answer to each question. In one of our sessions, the note had 46 words, and the check passed at the
first round. But the note said that the display reacts "about 400 ms" later. This value is not in the original: the model
invented it. In another session, the note had 42 words, and "8 samples" was missing.

A check on the number of words cannot see these errors. A better loop adds a check for each constraint, and a person still
reads the final result.

> [!TIP]
> **Go further**
>
> Put the long note back: type `!cp original.txt filter.txt` (on Windows, `!copy original.txt filter.txt`). Type `/new`, then
> give the task, the check and the limit in one request:
>
> ```text
> Rewrite the file filter.txt with 40 to 50 words. Keep the two values: 8 samples and 100 Hz.
> Then run "wc -w filter.txt" to count the words. If the count is not between 40 and 50, rewrite the file and count again.
> Stop after 4 attempts.
> ```
>
> Watch if the agent runs the command, and if it stops at the right moment. Here the model decides when to check, so the loop
> is less reliable than yours. See [the loop in one request](../README.md#the-loop-in-one-request).

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A loop has a goal, an action, a measurement and an error that goes back to the agent.
- The message of the agent is not a measurement. A command gives the true number.
- A loop needs a limit, because the check may never pass.
- A check sees only what it measures. Here, it counts the words, and it misses a lost value or an invented one.

## Sources

- [OpenCode documentation: the terminal interface](https://opencode.ai/docs/tui/) and
  [permissions](https://opencode.ai/docs/permissions/), checked on 2026-12-30
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
