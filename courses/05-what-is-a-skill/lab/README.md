<h1><img alt="Lab: What is a skill?" src="../../../docs/images/05-what-is-a-skill/lab-header.svg" width="100%"></h1>

**Ask a small LLM the same thing without a skill, then with a skill, and compare.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>20 min</td>
    <td>Beginner, no code to write</td>
    <td>OpenCode, Ollama and the model, installed in the <a href="../../01-0-what-is-ai/lab/README.md#set-up">lab of lesson 1.0</a>. A text editor</td>
  </tr>
</table>

## Goal

A team measures signals, and wants the report of each measurement in the same format. The skill is ready: you use it in OpenCode, then you
change one line.

Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Notions used in this lab

**Signal processing: the peak of a spectrum.** A vibration sensor measures the movement of a machine, many times per second.
The recorded signal is a mix of several frequencies. Its **spectrum** shows how strong each frequency is. A **peak** is a
frequency that is much stronger than the others, and it often shows the cause of the vibration.

<div align="center">

![The spectrum of the vibration of a pump. The horizontal axis is the frequency. A tall line at 50 Hz is the main peak, and a small line at 120 Hz is a second peak](../../../docs/images/05-what-is-a-skill/lab-spectrum.svg#gh-light-mode-only)
![The spectrum of the vibration of a pump. The horizontal axis is the frequency. A tall line at 50 Hz is the main peak, and a small line at 120 Hz is a second peak](../../../docs/images/05-what-is-a-skill/lab-spectrum-dark.svg#gh-dark-mode-only)

**Figure 1.** The spectrum of a vibration. Each bar is one frequency in the signal, and its height is its strength.

</div>

Two other words appear in the notes of the lab. The sensor gives a voltage, and the recorder accepts only a limited range:
outside this range, the signal is cut, which is called **saturation**. A **low-pass filter** keeps the low frequencies and
reduces the frequencies above its **cutoff frequency**.

**Mechanics: the rotation speed.** The speed of a motor is given in revolutions per minute (rpm). One revolution per second
is a frequency of 1 Hz, so we divide by 60:

```math
f = \frac{\text{speed in rpm}}{60}
```

A motor that turns at 3,000 rpm makes 50 revolutions per second. If a rotating part is not balanced, it pushes once per
revolution, and the spectrum shows a peak at 50 Hz.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Set up

1. Copy the folder `courses/05-what-is-a-skill/lab/starter` to your desktop, and name the copy `skill-lab`.
2. Open a terminal in `skill-lab`, and start OpenCode:

```bash
opencode
```

**Check:** the line under the text field shows `Chat · qwen3.5:2b`.

> [!WARNING]
> Always start OpenCode from `skill-lab`. Its file `opencode.json` allows only the models of your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 1: ask without a skill

*In the lesson: [the same method each time](../README.md#the-same-method-each-time).*

The file `notes.txt` contains the notes of a fictional measurement, the vibration of a pump. In OpenCode:

1. Type `Write the report of this measurement. @notes`
2. Press Enter to attach the file, then Enter again to send the message.

The answer takes about one minute without a graphics card.

**Check:** look at the titles in the answer. The model chose them alone. We obtained a long text, with parts such as
"Signal Analysis", "Observations & Conclusions" and "Recommendations".

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 2: ask with the skill

*In the lesson: [from the request to the result](../README.md#from-the-request-to-the-result).*

1. Type `/new` to start a new conversation.
2. Press Shift+Tab. The line under the text field shows `Signal`, an agent that can load the skill `signal-report`.
3. Send the same request as in step 1.
4. Click on `+ 1 tool` or `+ 2 tools`, above the answer, to see what the model used.

<div align="center">

<img alt="A session in OpenCode with the agent Signal. The line &quot;1 tool&quot; is open, and shows that the model loaded the skill signal-report. The answer has three parts: Settings, Results, Problems" src="../../../docs/images/05-what-is-a-skill/lab-opencode-skill.png" width="720">

</div>

The image is an example. Your answer will be different, because the model does not write the same text each time.

**Check:** you see `→ Skill "signal-report"`, and the answer has three parts: Settings, Results, Problems. Sometimes, the
model loads the skill twice.

> [!NOTE]
> The skill gives the format, but this small model still makes errors. In the image, the noise between 20 and 25
> seconds is a result, and not a problem. In another test, the sampling rate was 200 Hz, but `notes.txt` says that the team used 1000 Hz.

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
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

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- Without a skill, the model chooses the format of the answer.
- With a skill, the answer follows the method of the team.
- To change the method, we change the skill, and not each request.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-30
- [Agent Skills, by OpenCode](https://opencode.ai/docs/skills), checked on 2026-12-30
