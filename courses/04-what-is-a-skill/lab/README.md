<h1><img alt="Lab: What is a skill?" src="../../../docs/images/04-what-is-a-skill/lab-header.svg" width="100%"></h1>

**Write a skill, and observe how a small LLM on your own computer uses it.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>45 min, plus the downloads</td>
    <td>Beginner, no code to write</td>
    <td>A computer with 8 GB of memory, about 6 GB of free disk space, and a terminal. No account, no cost, no graphics
      card</td>
  </tr>
</table>

## Goal

A team writes minutes after each meeting. It wants the same format each time, and its notes must stay on its own computers.
You write the skill `meeting-minutes` for this team, and test it on two meetings.

Read the [lesson](../README.md) first. Each step of this lab links to the part that explains what you observe.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

If you did the [lab of the first lesson](../../01-what-is-an-llm/lab/README.md), Ollama and OpenCode are already installed:
start at number 3.

1. Install [Ollama](https://ollama.com/download), then open it.
2. Install OpenCode with the instructions for your system on [opencode.ai/docs](https://opencode.ai/docs/). If you
   already have Node.js, this command works too: `npm install -g @opencode/cli`.
3. Download this repository, and open a terminal in the folder `courses/04-what-is-a-skill/lab/starter`.
4. Download the model (2.7 GB), create the version used in this lab, then start OpenCode:

```bash
ollama pull qwen3.5:2b
ollama create course-skills -f Modelfile
opencode
```

The model is Qwen3.5 2B. It is small, but its training includes the use of tools, and an agent needs a tool to load a skill.

In `opencode.json`, we made two agents. Press Shift+Tab to go from one to the other:

- `Chat` answers without skills.
- `Office` can load one skill, `meeting-minutes`. It cannot change your files or run commands.

**Check:** the line under the text field shows `Chat · course-skills:latest`, then `Office · course-skills:latest` after
Shift+Tab.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the models of your computer. In
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: write the minutes without a skill

*In the lesson: [the same method each time](../README.md#the-same-method-each-time).*

Open `monday.txt` and `thursday.txt`, and read them. They are the notes of two fictional meetings. Some information is missing on purpose.

In OpenCode, choose the agent `Chat`. Then ask for the minutes of each meeting, in two separate conversations:

1. Type `Write the minutes of this meeting. @monday`, press Enter to attach the file, then Enter again to send the message.
2. Type `/new` to start a new conversation, and do the same with `@thursday`.

Without a graphics card, each answer takes about one minute. Copy the two answers into a text file, because you need them in step 3.

**Check:** the two minutes do not have the same parts. We obtained a table for Monday, and a numbered list for Thursday.
Look also for information that is not in the notes: our model invented the date "18 December".

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: write the skill

*In the lesson: [the content of a skill](../README.md#the-content-of-a-skill) and
[write clear instructions](../README.md#write-clear-instructions).*

Open `skills/meeting-minutes/SKILL.md` in a text editor. Two places are marked `YOUR TURN`:

1. **The description.** Replace `Helps with work.` with one or two sentences. Say what the skill does, and when to use it.
2. **The instructions.** Write the method of the team as short, numbered instructions.

The team wants this:

- Three parts, always in the same order: `Decisions`, `Actions`, `Questions`.
- For each action: the task, the person and the date.
- When the person or the date is not in the notes: the words `to confirm`.
- In `Questions`: what the team did not decide.

Delete the two `YOUR TURN` lines, and save the file.

**Check:** the file still starts with `---`, then `name`, `description` and `---`. The name is still `meeting-minutes`, like
the folder.

<details>
<summary>Hint</summary>

The lesson shows [a skill for the minutes of a meeting](../README.md#an-example-the-minutes-of-a-meeting). For the
description, use the words that a person would write in a request: notes, minutes, summary.

</details>

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: use the skill

*In the lesson: [from the request to the result](../README.md#from-the-request-to-the-result).*

Type `/new`, and press Shift+Tab until the line shows `Office`. Send the same two requests as in step 1, in two separate
conversations.

Before the answer, OpenCode displays `+ 1 tool`. Click on this line to see which tool the model used. Sometimes, the small
model loads the skill twice.

**Check:** you see `→ Skill "meeting-minutes"`, and the two minutes now have the three parts, in the same order. Compare them with
the answers of step 1.

<details>
<summary>Hint</summary>

If the model does not load the skill, check that the agent is `Office`, and that the description contains the word
"minutes". If OpenCode does not find the skill, close it with Ctrl+C, and start it again in the `starter/` folder.

</details>

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 4: improve the skill

*In the lesson: [test the skill](../README.md#test-the-skill) and
[instructions are not a guarantee](../README.md#instructions-are-not-a-guarantee).*

The team reads your minutes and has a new request: each document must start with the day of the meeting and the names of the
people present.

1. Add one instruction to `SKILL.md`, and save the file.
2. In OpenCode, type `/new`, and ask for the minutes of the two meetings again. You do not need to restart it.
3. Compare each result with the notes: every name, every date, and what the team really decided.

The image shows our result for Monday. The line that loads the skill is highlighted.

<div align="center">

![A session in OpenCode. The model loads the skill, then writes the day, the people present, and three parts: Decisions, Actions, Questions](../../../docs/images/04-what-is-a-skill/lab-opencode-skill.svg#gh-light-mode-only)
![A session in OpenCode. The model loads the skill, then writes the day, the people present, and three parts: Decisions, Actions, Questions](../../../docs/images/04-what-is-a-skill/lab-opencode-skill-dark.svg#gh-dark-mode-only)

</div>

> [!NOTE]
> The image comes from a real session. We changed the colors, so your screen looks different.

The format is correct, but the content has two errors. The notes say 7 December, and the model wrote the date of the day of our test.
The launch on 11 January is missing from the decisions.

**Check:** the two minutes start with the day and the people present. You found at least one error, or you checked that
there is none.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 5: test when the skill starts

*In the lesson: [the role of the description](../README.md#the-role-of-the-description) and
[two ways to start a skill](../README.md#two-ways-to-start-a-skill).*

With the agent `Office`, send each request in a new conversation. You can press Escape twice to stop an answer when you know if the
skill was loaded.

<table>
  <tr>
    <th align="left" width="520">Request</th>
    <th align="center" width="160">Expected</th>
    <th align="center" width="160">Our result</th>
    <th align="center" width="160">Your result</th>
  </tr>
  <tr>
    <td>Can you clean up my notes from this meeting? @thursday.txt</td>
    <td align="center">Loaded</td>
    <td align="center">Loaded</td>
    <td></td>
  </tr>
  <tr>
    <td>What is a token in a language model? Answer in one sentence.</td>
    <td align="center">Not loaded</td>
    <td align="center">Not loaded</td>
    <td></td>
  </tr>
  <tr>
    <td>Write a short invitation to the next product meeting, on Monday 14 December at 10:00.</td>
    <td align="center">Not loaded</td>
    <td align="center">Loaded</td>
    <td></td>
  </tr>
</table>

If the skill is not loaded for the first request, add the words "clean up notes" to the description, and test again.

The third request is difficult for a small model: it sees the word "meeting", and loads the skill. We added "Do not use it
to prepare or announce a meeting" to the description, and the model still loaded it.

Then start the skill yourself. In a new conversation, type `@meeting`, choose `@meeting-minutes` in the list, and attach
`@thursday.txt` in the same message.

**Check:** your table is complete, and you can say which words of the description explain each result.

> [!TIP]
> **Go further**
>
> - Put `Helps with work.` in the description again, and repeat the first request three times. Count how often the skill is
>   loaded.
> - Write a second skill, for another document that you often write. Create its folder in `skills/`, and add its name in the
>   permissions of the agent `office` in `opencode.json`. Copy the line of `meeting-minutes`.
>
> To remove the model from your computer, use `ollama rm course-skills qwen3.5:2b`.

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Key points

- Without a skill, the format of the answer changes from one conversation to the next.
- With a skill, the method is in one file. We change this file, and the next conversation follows the new method.
- The model chooses a skill from its name and its description. We must test requests that should start it, and requests that should not.
- A skill makes the format more regular. It does not guarantee that the content is correct.

## Solution

Try each step before you look at the [`solution/`](solution/README.md) folder.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-28
- [Agent Skills, by OpenCode](https://opencode.ai/docs/skills), checked on 2026-12-28
- [OpenCode documentation: installation](https://opencode.ai/docs/), [providers](https://opencode.ai/docs/providers/) and
  [agents](https://opencode.ai/docs/agents/), checked on 2026-12-28
- [Agent Skills specification](https://agentskills.io/specification), checked on 2026-12-28
