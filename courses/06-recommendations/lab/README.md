<h1><img alt="Lab: Recommendations" src="../../../docs/images/06-recommendations/lab-header.svg" width="100%"></h1>

**Write a clear request in OpenCode, then check the answer in the source file.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min, plus the download</td>
    <td>Beginner, no code</td>
    <td>A computer with 8 GB of memory and about 4 GB of free disk space. No account, no cost, no graphics card</td>
  </tr>
</table>

## Goal

You work for an online store. Your manager asks what went wrong in November, and you have a list of 12 incidents. You ask a small LLM
on your computer, and you apply two habits of the [lesson](../README.md): write a clear request, and check the result.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Install Ollama and OpenCode, as in the [first lab](../../01-what-is-an-llm/lab/README.md#set-up).
2. Download this repository, and open a terminal in the folder `courses/06-recommendations/lab/starter`.
3. Download the model (2.7 GB), then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the model of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: send a vague request

*In the lesson: [from a vague request to a clear one](../README.md#from-a-vague-request-to-a-clear-one).*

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
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: send a clear request

*In the lesson: [the four parts of a request](../README.md#the-four-parts-of-a-request).*

Type `/new` to start a new conversation. Attach the file with `@incidents` again, and add:

```text
I must tell my manager what went wrong in November. Write three short sentences: the most frequent cause, the longest incident, and one action to take. Use only the file.
```

**Look at** the format. The request now contains the context, the task, the format and a constraint.

**Check:** the answer has about three sentences, and you can read it in a few seconds. Keep it on the screen.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: check the answer in the file

*In the lesson: [a check for each type of result](../README.md#a-check-for-each-type-of-result).*

The answer is short and well written, but is it correct? Open `incidents.txt` in a text editor. Find the longest incident, and count
the incidents for each cause. Then compare with the answer of the model.

**Check:** the longest incident is on 12 November: 90 minutes, because of a damaged network cable. The most frequent cause is a bug in a
software update, with 4 incidents. In our tests, the model often found the first fact, but it was wrong about the second: it
counted 3 incidents, or it named the network.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 4: let the model say "unknown"

*In the lesson: [why we miss the errors](../README.md#why-we-miss-the-errors).*

Type `/new`, attach the file, and ask:

```text
What caused the incident of 9 November? Answer in one sentence.
```

The image shows one of our answers. In other tests, the model said that the restart was the cause.

<div align="center">

![A session in OpenCode. The model answers that a damaged network cable caused the incident of 9 November](../../../docs/images/06-recommendations/lab-incident.svg#gh-light-mode-only)
![A session in OpenCode. The model answers that a damaged network cable caused the incident of 9 November](../../../docs/images/06-recommendations/lab-incident-dark.svg#gh-dark-mode-only)

</div>

Now read incident 4 in the file. Its cause is not written: the damaged cable belongs to other incidents. Type `/new`, attach the
file, and ask again with a rule:

```text
What caused the incident of 9 November? Use only the file. If the cause is not written, answer: unknown.
```

**Check:** with the rule, the model usually answers `unknown`. In our tests, it did so 4 times
out of 5. The rule reduces the
errors, but it does not replace the check.

> [!TIP]
> **Go further**
>
> Do the same with a document that you know well. Copy a text file into the `starter/` folder, attach it, and write your own clear
> request. Which facts do you check first?

## Key points

- A clear request gives the context, the task, the constraints and the format.
- A well-written answer can be wrong. We check its facts and its numbers in the source.
- We allow the model to answer "unknown", and we still check.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-28
