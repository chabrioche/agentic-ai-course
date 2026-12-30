<h1><img alt="Lab: Recommendations" src="../../../docs/images/09-recommendations/lab-header.svg" width="100%"></h1>

**Write a clear request in OpenCode, then check the answer in the source file.**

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

You work for a team that records the vibrations of a bridge with sensors. Your manager asks what went wrong in November, and you have a list of 12 incidents. You ask a small LLM
on your computer, and you apply two habits of the [lesson](../README.md): write a clear request, and check the result.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: gain and saturation.** A sensor gives a very small voltage. An **amplifier** multiplies it by a number,
the **gain**, so that the recorder can measure it. The recorder accepts only a limited range, here from -5 V to +5 V. If the
amplified signal goes outside this range, its top or its bottom is cut. This is called **saturation**, and the cut part of
the signal is lost.

<div align="center">

![Two versions of the same sine wave. With a correct gain, the wave stays between -5 V and +5 V. With a gain that is too high, the top of the wave is cut flat at +5 V and its bottom at -5 V](../../../docs/images/09-recommendations/lab-saturation.svg#gh-light-mode-only)
![Two versions of the same sine wave. With a correct gain, the wave stays between -5 V and +5 V. With a gain that is too high, the top of the wave is cut flat at +5 V and its bottom at -5 V](../../../docs/images/09-recommendations/lab-saturation-dark.svg#gh-dark-mode-only)

**Figure 1.** The same sine wave with a correct gain and with a gain that is too high. On the right, the tops are flat, because the recorder cannot go above 5 V.

</div>

For example, a signal of 0.2 V with a gain of 10 becomes 2 V, and it is recorded correctly. With a gain of 50, it would be
10 V, so it is cut at 5 V.

**Statistics: count before you conclude.** To find the main cause in a list of incidents, we count the incidents of each
cause. The cause with the highest count is the most **frequent**. It is not always the most serious one: another cause
can have fewer incidents and a longer total duration. In this lab, you do these counts by hand, then you compare them with the
answer of the model.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/09-recommendations/lab/starter` to your desktop, and name the copy `check-lab`.
2. Open a terminal in `check-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `check-lab`. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: send a vague request

*In lesson 3: [from a vague request to a clear one](../../03-prompt-engineering/README.md#from-a-vague-request-to-a-clear-one).*

Type `@incidents`, and press Enter to attach the file `incidents.txt`. In the same message, add:

```text
Summarize this file.
```

**Look at** the length of the answer. Could you send it to your manager?

**Check:** the answer is long. The model does not know who will read it, so it chooses the content and the format alone.
Without a graphics card, it took about one minute on our computer.

> [!NOTE]
> If the model says that it cannot see the file, attach it again. The line `file incidents.txt` must appear under your message.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: send a clear request

*In lesson 3: [the four parts of a request](../../03-prompt-engineering/README.md#the-four-parts-of-a-request).*

Type `/new` to start a new conversation. Attach the file with `@incidents` again, and add:

```text
I must tell my manager what went wrong in November. Write three short sentences: the most frequent cause, the longest incident, and one action to take. Use only the file.
```

**Look at** the format. The request now contains the context, the task, the format and a constraint.

**Check:** the answer has about three sentences, and you can read it in a few seconds. Keep it on the screen.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: check the answer in the file

*In the lesson: [a check for each type of result](../README.md#a-check-for-each-type-of-result).*

The answer is short and well written, but is it correct? Open `incidents.txt` in a text editor. Find the longest incident, and count
the incidents for each cause. Then compare with the answer of the model.

**Check:** the longest incident is on 12 November: 90 minutes, because of a damaged sensor cable. The most frequent cause is the gain of the
amplifier, with 4 incidents. In our 5 tests, the model gave the right date twice, and never gave the gain alone as the most
frequent cause.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 4: let the model say "unknown"

*In the lesson: [why we miss the errors](../README.md#why-we-miss-the-errors).*

Type `/new`, attach the file, and ask:

```text
What caused the incident of 9 November? Answer in one sentence.
```

The image shows an example of an answer: the model takes the cause of another incident, the power supply failure of 24 November. In
other tests, it said that the weak signal was the cause, but this is the problem itself.

<div align="center">

<img alt="A session in OpenCode. The model answers that the signal was very weak on 9 November because the power supply failed" src="../../../docs/images/09-recommendations/lab-opencode-incident.png" width="720">

</div>

Now read incident 4 in the file. Its cause is not written: the power supply failure belongs to incident 10. Type `/new`, attach the
file, and ask again with a rule:

```text
What caused the incident of 9 November? Use only the file. If the cause is not written, answer: unknown.
```

**Check:** with the rule, the model usually answers `unknown`. In our tests, it did so 5 times out of 7. The rule reduces the
errors, but it does not replace the check.

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Key points

- A clear request gives the context, the task, the constraints and the format.
- A well-written answer can be wrong. We check its facts and its numbers in the source.
- We allow the model to answer "unknown", and we still check.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
