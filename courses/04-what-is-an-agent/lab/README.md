<h1><img alt="Lab: What is an agent?" src="../../../docs/images/04-what-is-an-agent/lab-header.svg" width="100%"></h1>

**Send the same request to a chatbot and to an agent, and watch the agent change a file.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min, plus the download</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode and Ollama, installed in the <a href="../../01-2-run-and-choose-an-llm/lab/README.md#set-up">lab of lesson 1.2</a>. A computer
      with 8 GB of memory, and 3 GB of free disk space</td>
  </tr>
</table>

## Goal

A team keeps a list of recorded signals in a text file. Some of them went through a low-pass filter, which keeps the low frequencies and
removes the high ones. You ask an LLM to update this list, first without tools, then with
tools. The model is the same, and it runs on your computer. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/04-what-is-an-agent/lab/starter` to your desktop, and name the copy `agent-lab`. The model is very
   small, and it finds the files more easily in a folder with a short path.
2. Open a terminal in `agent-lab`, download the model, then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

The folder contains two short files, `signals.txt` and `filters.txt`. Open them in a text editor, and keep `signals.txt` visible
during the lab.

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `agent-lab`. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: ask without tools

*In the lesson: [the same request, two results](../README.md#the-same-request-two-results).*

`Chat` is a chatbot: it has no tools. Type this request:

```text
Change the status of signal S-102 to filtered in the file signals.txt.
```

**Check:** the model explains how to change the file, or says that it cannot do it. In `signals.txt`, the status of S-102 is
still `raw`, which means not filtered.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: ask with tools

*In the lesson: [the loop](../README.md#the-loop) and [read access and write access](../README.md#read-access-and-write-access).*

Type `/new` to start a new conversation. Press Shift+Tab: the line under the text field now shows `Agent`. It uses the same
model, with two tools: read a file and edit a file. Send the same request again.

Watch the actions, in this order:

1. **Read**: the agent opens `signals.txt`, because it does not know what the file contains.
2. **Ask**: the agent proposes a change, and OpenCode asks for your permission. The line with `-` is removed, and the line with
   `+` is added.
3. **Edit**: read the two lines. If they are correct, choose `Allow once` and press Enter. Do not choose
   `Always allow`: the agent would then change files without asking.

<div align="center">

![OpenCode asks for permission to edit signals.txt. The status of signal S-102 goes from raw to filtered](../../../docs/images/04-what-is-an-agent/lab-opencode-permission.svg#gh-light-mode-only)
![OpenCode asks for permission to edit signals.txt. The status of signal S-102 goes from raw to filtered](../../../docs/images/04-what-is-an-agent/lab-opencode-permission-dark.svg#gh-dark-mode-only)

</div>

**Check:** in `signals.txt`, the status of S-102 is now `filtered`. On our computer, without a graphics card, this took less than one
minute.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: give a goal, and check the work

*In the lesson: [errors accumulate](../README.md#errors-accumulate).*

This time, do not say which signal was filtered. The agent must find it in the other file.

First, open `signals.txt` in your text editor, change the status of S-102 back to `raw`, and save the file. In OpenCode, type `/new`,
then:

```text
Read filters.txt, then update the status of the filtered signal in signals.txt.
```

The correct result: S-103 becomes `filtered`, and nothing else changes. Do these two checks:

1. **Before the permission**, compare the proposal with `filters.txt`. If it is wrong, choose `Reject` with the right arrow key.
   The file does not change. Type `/new`, and send the request again.
2. **When the agent stops**, read `signals.txt`, and not only the last message.

**Check:** the agent reads two files before it proposes a change. We sent this request five times, and the result was correct each
time.

> [!NOTE]
> A longer task is harder for a small model. We added a second filter to `filters.txt`, for signal S-101, and sent the same request five
> times, with "signals" instead of "signal". The agent updated the two signals only once. In one run, it also removed a line of
> `signals.txt`. A larger model makes fewer mistakes, but its work must be checked too.

> [!TIP]
> **Go further**
>
> Open `opencode.json`, and find the two agents, `chat` and `agent`. The main difference between them is the list `permissions`.
> Replace `ask` with `deny`, restart OpenCode, and send the request of step 2 again. The agent can still read the file, but it
> can no longer change it. In our test, it read the file again and again, without an end. Press Esc twice to stop it. This shows
> why an agent needs a [limit](../README.md#when-the-agent-stops).

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Key points

- The model is the same in the three steps. The tools make the difference between an answer and an action.
- An agent chooses its actions one after the other, and reads the result of each action.
- A permission is useful only if you read the proposal before you accept it.
- The agent can stop too early, or say that it finished when it did not. The result is in the file, not in its last message.

## Sources

- [OpenCode documentation: agents](https://opencode.ai/docs/agents/) and
  [permissions](https://opencode.ai/docs/permissions/), checked on 2026-12-28
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-28
