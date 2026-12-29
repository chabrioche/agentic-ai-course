<h1><img alt="Lab: What is a skill?" src="../../../docs/images/05-what-is-a-skill/lab-header.svg" width="100%"></h1>

**Ask a small LLM the same thing without a skill, then with a skill, and compare.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min, plus the download</td>
    <td>Beginner, no code to write</td>
    <td>A computer with 8 GB of memory, with Ollama and OpenCode. No account, no cost, no graphics card</td>
  </tr>
</table>

## Goal

A team measures signals, and wants the report of each measurement in the same format. The skill is ready: you use it in OpenCode, then you
change one line.

Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Install Ollama and OpenCode, as in the [lab of lesson 1.2](../../01-2-run-and-choose-an-llm/lab/README.md#set-up).
2. Open a terminal in the folder `courses/05-what-is-a-skill/lab/starter`.
3. Download the model (2.7 GB), then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: ask without a skill

*In the lesson: [the same method each time](../README.md#the-same-method-each-time).*

The file `notes.txt` contains the notes of a fictional measurement, the vibration of a pump. In OpenCode:

1. Type `Write the report of this measurement. @notes`
2. Press Enter to attach the file, then Enter again to send the message.

The answer takes about one minute without a graphics card.

**Check:** look at the titles in the answer. The model chose them alone. We obtained a long text, with parts such as
"Signal Analysis", "Observations & Conclusions" and "Recommendations".

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: ask with the skill

*In the lesson: [from the request to the result](../README.md#from-the-request-to-the-result).*

1. Type `/new` to start a new conversation.
2. Press Shift+Tab. The line under the text field shows `Signal`, an agent that can load the skill `signal-report`.
3. Send the same request as in step 1.
4. Click on `+ 1 tool` or `+ 2 tools`, above the answer, to see what the model used.

<div align="center">

![A session in OpenCode. The model loads the skill, then writes three parts: Settings, Results, Problems](../../../docs/images/05-what-is-a-skill/lab-opencode-skill.svg#gh-light-mode-only)
![A session in OpenCode. The model loads the skill, then writes three parts: Settings, Results, Problems](../../../docs/images/05-what-is-a-skill/lab-opencode-skill-dark.svg#gh-dark-mode-only)

</div>

**Check:** you see `→ Skill "signal-report"`, and the answer has three parts: Settings, Results, Problems. Sometimes, the
model loads the skill twice.

> [!NOTE]
> The skill gives the format, but this small model still makes errors. In the image, the noise between 20 and 25
> seconds is a result, and not a problem. In another test, the sampling rate was 200 Hz, but `notes.txt` says that the team used 1000 Hz.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: change one line of the skill

*In the lesson: [write clear instructions](../README.md#write-clear-instructions).*

1. Open `skills/signal-report/SKILL.md` in a text editor. This file is the whole skill.
2. In instruction 2, delete `Settings` and `Results`. The line becomes:

```text
2. Write only these parts, in this order: Problems.
```

3. Save the file. In OpenCode, type `/new`, and send the same request again.

**Check:** the parts Settings and Results are gone, and the answer starts with Problems. You did not change your request: the method is in
the skill. This small model often puts some results under this title too, so we still read the answer.

> [!TIP]
> **Go further**
>
> In a new conversation, ask `What is a token in a language model? Answer in one sentence.` The model does not load the skill,
> because the request does not match its [description](../README.md#the-role-of-the-description).
>
> To remove the model from your computer, use `ollama rm qwen3.5:2b`.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Key points

- Without a skill, the model chooses the format of the answer.
- With a skill, the answer follows the method of the team.
- To change the method, we change the skill, and not each request.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-28
- [Agent Skills, by OpenCode](https://opencode.ai/docs/skills), checked on 2026-12-28
