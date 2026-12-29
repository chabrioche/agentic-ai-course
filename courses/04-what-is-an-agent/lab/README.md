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

An accountant keeps a list of unpaid invoices in a text file. You ask an LLM to update this list, first without tools, then with
tools. The model is the same, and it runs on your computer. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Download this repository, and open a terminal in the folder `courses/04-what-is-an-agent/lab/starter`.
2. Download the model, then start OpenCode:

```bash
ollama pull qwen3.5:2b
opencode
```

The folder contains two short files, `invoices.txt` and `payments.txt`. Open them in a text editor, and keep `invoices.txt` visible
during the lab.

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: ask without tools

*In the lesson: [the same request, two results](../README.md#the-same-request-two-results).*

`Chat` is a chatbot: it has no tools. Type this request:

```text
Change the status of invoice F-102 to paid in the file invoices.txt.
```

**Check:** the model explains how to change the file, or says that it cannot do it. In `invoices.txt`, the status of F-102 is
still `late`.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: ask with tools

*In the lesson: [the loop](../README.md#the-loop) and [read access and write access](../README.md#read-access-and-write-access).*

Type `/new` to start a new conversation. Press Shift+Tab: the line under the text field now shows `Agent`. It uses the same
model, with two tools: read a file and edit a file. Send the same request again.

Watch the actions, in this order:

1. **Read**: the agent opens `invoices.txt`, because it does not know what the file contains.
2. **Ask**: the agent proposes a change, and OpenCode asks for your permission. The line with `-` is removed, and the line with
   `+` is added.
3. **Edit**: read the two lines. If they are correct, choose `Allow once` and press Enter. Do not choose
   `Always allow`: the agent would then change files without asking.

<div align="center">

![OpenCode asks for permission to edit invoices.txt. The status of invoice F-102 goes from late to paid](../../../docs/images/04-what-is-an-agent/lab-opencode-permission.svg#gh-light-mode-only)
![OpenCode asks for permission to edit invoices.txt. The status of invoice F-102 goes from late to paid](../../../docs/images/04-what-is-an-agent/lab-opencode-permission-dark.svg#gh-dark-mode-only)

</div>

**Check:** in `invoices.txt`, the status of F-102 is now `paid`. On our computer, without a graphics card, this took less than one
minute.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: give a goal, and check the work

*In the lesson: [errors accumulate](../README.md#errors-accumulate).*

This time, do not say which invoices are paid. The agent must find them in the other file. Type `/new`, then:

```text
Read payments.txt, then update the status of the paid invoices in invoices.txt.
```

The correct result: F-101 and F-103 become `paid`, and nothing else changes. Do these three checks:

1. **Before each permission**, compare the proposal with `payments.txt`. If it is wrong, choose `Reject` with the right arrow key.
   The file does not change. Type `/new`, and send the request again.
2. **When the agent stops**, read `invoices.txt`, and not only its last message.
3. **If an invoice is still `late`**, send the precise request of step 2 with the number of this invoice.

**Check:** the agent reads two files before it proposes a change. We sent this request five times. The agent updated the two invoices
once, only one invoice twice, and none twice. In one of these two last runs, it proposed a wrong change, which we rejected.

> [!NOTE]
> This model is very small, so it often makes mistakes. In one test, it also wrote that all the invoices were up to date, but F-103 was
> still `late` in the file. A larger model makes fewer mistakes, but its work must be checked too.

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
