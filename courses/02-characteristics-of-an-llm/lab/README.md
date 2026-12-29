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

We invented the company Brindlemoor Office Supplies for this lab. The model cannot know it. Ask:

```text
Who founded Brindlemoor Office Supplies?
```

Type `/new` to start a new conversation, and ask the same question again. Do it three times.

**Check:** the model gives names and dates, and they change each time. We obtained "James Brindle" in 1949, then "John
Brindlemoor" in 1926. All these answers are invented.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: give a file

*In the lesson: [how to reduce the risk](../README.md#how-to-reduce-the-risk).*

The file `company.txt` presents the company. Type `/new`, then ask the same question with the file:

1. Type `Who founded Brindlemoor Office Supplies? @company`.
2. Press Enter to attach the file, then Enter again to send the message.

<div align="center">

![A session in OpenCode. With the file company.txt attached, the model answers that Ines Barro founded the company in 2009](../../../docs/images/02-characteristics-of-an-llm/lab-opencode-file.svg#gh-light-mode-only)
![A session in OpenCode. With the file company.txt attached, the model answers that Ines Barro founded the company in 2009](../../../docs/images/02-characteristics-of-an-llm/lab-opencode-file-dark.svg#gh-dark-mode-only)

</div>

The image comes from a real session. We changed the colors, so your screen looks different.

**Check:** the model answers Ines Barro, in 2009. Open `company.txt`: the answer is in the file.

Read the other details too. In the image, the model wrote four warehouses, but the file says two.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: ask for something that is not in the file

*In the lesson: [why models guess](../README.md#why-models-guess).*

Type `/new`, then this question. Attach the file with Enter, as in step 2:

```text
Who is the director of this company? @company
```

Now look for the director in `company.txt`.

**Check:** the model usually answers Ines Barro. However, the file only says that Ines Barro founded the company
in 2009. It does not say who directs it today.

This error is more difficult to see than the first one, because the name is really in the file.

> [!NOTE]
> We also added `If the file does not say it, answer "I don't know"` to the question. The model still named Ines Barro
> in most of our tests. We must check the answer ourselves.

## Key points

- Without a source, a model can invent an answer that looks correct.
- With a file, the answer is much more reliable.
- A file does not prevent all errors, so we compare the answer with the file.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-28
- [OpenCode documentation](https://opencode.ai/docs/), checked on 2026-12-27
