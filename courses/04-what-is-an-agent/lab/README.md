<h1><img alt="Lab: What is an agent?" src="../../../docs/images/04-what-is-an-agent/lab-header.svg" width="100%"></h1>

**Send the same request to a chatbot and to an agent, and watch the agent change a Verilog file.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode, Ollama and the model, installed in the <a href="../../01-0-what-is-ai/lab/README.md#set-up">lab of lesson 1.0</a>.
      A text editor</td>
  </tr>
</table>

## Goal

A sensor board needs a slow clock, and a small Verilog file describes the circuit that makes it. You ask an LLM to change one
parameter of this file, first without tools, then with tools. The model is the same, and it runs on your computer. Read the
[lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Digital design: RTL and the counter.** A digital circuit works with a **clock**, a signal that goes from 0 to 1 and back at a
fixed frequency. **RTL** (register-transfer level) is a way to describe a circuit as text: it says which values the
**registers**, the small memories of the circuit, take at each rising edge of the clock. **Verilog** is a language for RTL.

The file of this lab describes a **counter**. It is a register that adds 1 at each rising edge of the clock:

```verilog
always @(posedge clk) begin
    count <= count + 1;
end
```

**Mathematics: binary numbers.** A register stores its value in **bits**, which are 0 or 1. With *n* bits, it can store
2<sup>*n*</sup> different values, from 0 to 2<sup>*n*</sup> - 1. A counter of 4 bits counts from 0 to 15, then starts again at 0. In the file, the
parameter `WIDTH` is this number of bits.

**Signal processing: the clock divider.** The last bit of the counter changes much more slowly than the clock. It is a new
clock, with a lower frequency:

```math
f_{\text{slow}} = \frac{f_{\text{clk}}}{2^{\text{WIDTH}}}
```

With a clock of 256 Hz and `WIDTH = 4`, the slow clock has a frequency of 256 / 16 = 16 Hz. With `WIDTH = 8`, it is
256 / 256 = 1 Hz.

<div align="center">

![Two square signals over time. The clock clk changes fast. The signal slow_clk, the last bit of the counter, changes more slowly: one of its periods lasts several periods of clk](../../../docs/images/04-what-is-an-agent/lab-clock-divider.svg#gh-light-mode-only)
![Two square signals over time. The clock clk changes fast. The signal slow_clk, the last bit of the counter, changes more slowly: one of its periods lasts several periods of clk](../../../docs/images/04-what-is-an-agent/lab-clock-divider-dark.svg#gh-dark-mode-only)

**Figure 1.** A clock and the last bit of a 2-bit counter. During one period of slow_clk, clk has four periods.

</div>

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/04-what-is-an-agent/lab/starter` to your desktop, and name the copy `agent-lab`. The model is very
   small, and it finds the files more easily in a folder with a short path.
2. Open a terminal in `agent-lab`, and start OpenCode:

```bash
opencode
```

The folder contains two short files, `divider.v` and `spec.txt`. Open them in a text editor, and keep `divider.v` visible
during the lab.

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `agent-lab`. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: ask without tools

*In the lesson: [the same request, two results](../README.md#the-same-request-two-results).*

`Chat` is a chatbot: it has no tools. Type this request:

```text
Change the parameter WIDTH to 6 in the file divider.v.
```

**Check:** the model explains how to change the file, or says that it cannot do it. In `divider.v`, the line is still
`parameter WIDTH = 4;`.

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: ask with tools

*In the lesson: [the loop](../README.md#the-loop) and [read access and write access](../README.md#read-access-and-write-access).*

Type `/new` to start a new conversation. Press Shift+Tab: the line under the text field now shows `Agent`. It uses the same
model, with two tools: read a file and edit a file. Send the same request again.

Watch the actions, in this order:

1. **Read**: the agent opens `divider.v`, because it does not know what the file contains.
2. **Ask**: the agent proposes a change, and OpenCode asks for your permission. The line with `-` is removed, and the line with
   `+` is added.
3. **Edit**: read the two lines. If they are correct, choose `Allow once` and press Enter. Do not choose
   `Always allow`: the agent would then change files without asking.

<div align="center">

<img alt="OpenCode asks for permission to edit divider.v. The line parameter WIDTH = 4 is removed, and the line parameter WIDTH = 6 is added" src="../../../docs/images/04-what-is-an-agent/lab-opencode-permission.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** in `divider.v`, the line is now `parameter WIDTH = 6;`, and the rest of the file did not change. On our computer,
without a graphics card, this took less than one minute.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 3: give a goal, and check the work

*In the lesson: [check the result](../README.md#check-the-result) and [errors accumulate](../README.md#errors-accumulate).*

This time, do not give the value. The agent must find it in the other file, `spec.txt`, which describes what the board
needs.

Type `/new`, then:

```text
Read spec.txt, then update the parameter WIDTH in divider.v.
```

The correct result: the line becomes `parameter WIDTH = 8;`, and nothing else changes. Do these two checks:

1. **Before the permission**, compare the proposal with `spec.txt`. If it is wrong, choose `Reject` with the right arrow key.
   The file does not change. Type `/new`, and send the request again.
2. **When the agent stops**, read `divider.v`, and not only the last message. Then check the value with the formula above:
   256 / 2<sup>8</sup> = 1 Hz, the frequency that `spec.txt` asks for.

<div align="center">

<img alt="A session in OpenCode. The agent read two files and made one edit, then it says that WIDTH is now 8" src="../../../docs/images/04-what-is-an-agent/lab-opencode-goal.png" width="720">

</div>

**Check:** the agent reads two files before it proposes a change. We sent this request five times. The file was correct three
times. In the two other runs, the file did not change: one time, the agent said that it could not read the file, and one
time, it proposed an empty change. In these cases, type `/new` and send the request again.

> [!NOTE]
> A longer task is harder for a small model, because each step can fail. A larger model makes fewer mistakes, but its work
> must be checked too.

> [!TIP]
> **Go further**
>
> Open `opencode.json`, and find the two agents, `chat` and `agent`. The main difference between them is the list `permissions`.
> Replace `ask` with `deny`, restart OpenCode, and send the request of step 2 again. The agent can still read the file, but it
> can no longer change it. If it tries again and again, press Esc twice to stop it. This shows
> why an agent needs a [limit](../README.md#when-the-agent-stops).

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- The model is the same in the three steps. The tools make the difference between an answer and an action.
- An agent chooses its actions one after the other, and reads the result of each action.
- A permission is useful only if you read the proposal before you accept it.
- The agent can stop too early, or say something false about its work. The result is in the file, not in its last message.

## Sources

- [OpenCode documentation: agents](https://opencode.ai/docs/agents/) and
  [permissions](https://opencode.ai/docs/permissions/), checked on 2026-12-30
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-30
