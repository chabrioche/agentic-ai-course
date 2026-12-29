<h1><img alt="What is a harness?" src="../../docs/images/05-what-is-a-harness/header.svg" width="100%"></h1>

**What is a harness, and why is it important to set one up?**

A harness is the software around the model that makes it work as an agent. This lesson explains its parts, and shows how
they change the result of the same model. It uses this repository as a real example.

## What you will learn

1. Define a harness and name its main parts
2. Distinguish an instruction from a rule that the software applies
3. Explain how a harness changes the result of the same model
4. Read a real harness, then set up a small one

## Before you start

Read these lessons first:

- [What is an agent?](../03-what-is-an-agent/README.md)
- [What is a skill?](../04-what-is-a-skill/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is a harness?

A harness is everything in an agent except the model. It gives the model its context, runs its actions and checks its
work.

### Definition

A model only reads and writes tokens. To prepare a payment reminder, somebody must open the list of invoices, write the letter
and save it. The software that does this work around the model is called the **harness**.

We can summarize it with one formula:

```math
\text{agent} = \text{model} + \text{harness}
```

> For example, Claude Code is a harness, and Claude is the model inside it. Codex is the harness of OpenAI, and it uses
> the GPT models. OpenCode is a harness that works with the models of many providers.

> [!NOTE]
> In [lesson 1.1](../01-what-is-an-llm/README.md), we called "application" everything around the model. A harness is the part
> of this application that turns the model into an agent. The word is recent, and some authors use it with a slightly
> different meaning.

### What the harness does for one action

An agent works in a loop, explained in [What is an agent?](../03-what-is-an-agent/README.md) At each turn of this loop, the
model `asks` for an action, and the harness `acts`. The harness can therefore refuse. The diagram shows one turn, for an agent
that prepares payment reminders.

<div align="center">

![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../docs/images/05-what-is-a-harness/one-action.svg#gh-light-mode-only)
![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../docs/images/05-what-is-a-harness/one-action-dark.svg#gh-dark-mode-only)

</div>

1. **Context**: the harness gathers the request, the rules and the previous results in one text.
2. **Model**: the model reads this text and chooses an action, such as "read the list of invoices".
3. **Permission**: the harness checks if this action is allowed.
4. **Tool**: the harness runs the action. The result is added to the context, and the loop starts again.

### Two layers of harness

We rarely write a whole harness. We take an existing one, then we adapt it to our project. The diagram shows the two
layers around the model.

<div align="center">

![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../docs/images/05-what-is-a-harness/layers.svg#gh-light-mode-only)
![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../docs/images/05-what-is-a-harness/layers-dark.svg#gh-dark-mode-only)

</div>

1. **Model**: chooses the actions. A provider trained it, and we do not change it.
2. **Harness of the product**: comes with a tool such as Claude Code or Codex. It contains the loop and the basic tools.
3. **Our harness**: what we add for our project. In this lesson, "set up a harness" means to build this `outer layer`.

### Examples of existing harnesses

The table compares four harnesses made for programming, from their documentation in December 2026. The next section explains
the words "skill", "hook" and "sandbox".

<table>
  <tr>
    <th align="left" width="250">Harness</th>
    <th align="left" width="210">Rules file</th>
    <th align="left" width="220">Project skills</th>
    <th align="left" width="160">Automatic commands</th>
    <th align="left" width="160">Sandbox</th>
  </tr>
  <tr>
    <td>Claude Code (Anthropic)</td>
    <td><code>CLAUDE.md</code> or <code>AGENTS.md</code></td>
    <td><code>.claude/skills/</code></td>
    <td>Hooks</td>
    <td>Off by default</td>
  </tr>
  <tr>
    <td>Codex (OpenAI)</td>
    <td><code>AGENTS.md</code></td>
    <td><code>.agents/skills/</code></td>
    <td>Hooks</td>
    <td>On by default</td>
  </tr>
  <tr>
    <td>OpenCode (Anomaly)</td>
    <td><code>AGENTS.md</code> or <code>CLAUDE.md</code></td>
    <td><code>.opencode/skills/</code> or <code>.agents/skills/</code></td>
    <td>Plugins</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Mistral Vibe (Mistral AI)</td>
    <td><code>AGENTS.md</code></td>
    <td><code>.vibe/skills/</code> or <code>.agents/skills/</code></td>
    <td>Hooks</td>
    <td>None described</td>
  </tr>
</table>

The names change, but the parts are almost the same. Several harnesses read the same `AGENTS.md` file, so a team can change its
tool and keep a large part of its work.

> [!TIP]
> **Go further**
>
> - [The anatomy of an agent harness, by LangChain](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness): why each part of a harness exists,
>   starting from what a model cannot do alone.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## What does a harness contain?

Most harnesses contain the same five parts: instructions, tools and skills, memory, permissions, and automatic checks.

### The five main parts

The table gives the role of each part, with an example that we can open in this repository.

<table>
  <tr>
    <th align="left" width="200">Part</th>
    <th align="left" width="460">What it does</th>
    <th align="left" width="340">Example in this repository</th>
  </tr>
  <tr>
    <td>Instructions</td>
    <td>Give the rules of the project to the model</td>
    <td><code>CLAUDE.md</code></td>
  </tr>
  <tr>
    <td>Tools and skills</td>
    <td>Let the model act, and give it a method for a type of task</td>
    <td><code>.claude/skills/</code></td>
  </tr>
  <tr>
    <td>Context and memory</td>
    <td>Choose what the model reads, and keep notes between sessions</td>
    <td>The lessons and the design rules, saved as files</td>
  </tr>
  <tr>
    <td>Permissions and sandbox</td>
    <td>Limit what the agent can do</td>
    <td>A protected <code>main</code> branch on GitHub</td>
  </tr>
  <tr>
    <td>Automatic checks</td>
    <td>Test the result, and send the errors back to the model</td>
    <td>The export script</td>
  </tr>
</table>

### Instructions

The harness adds a `rules file` to the context at the start of each session. A **session** is one conversation with the
agent, from its start to its end. The file contains what the agent cannot guess from the project alone: the commands to
run, the conventions of the team, and what to avoid.

> For example, "Write good letters" does not help the agent. "Sign each letter with `Accounting team`" gives it a precise
> rule.

This file takes space in the context of every task. A `short file` is therefore better. The documentation of Claude Code
recommends fewer than 200 lines, because the model follows a long file less reliably
([Anthropic](https://code.claude.com/docs/en/memory)).

### Tools and skills

`Tools` let the model act: read a file, run a command, or search the web. `Skills` give it a method for one type of task.
They have their own lessons: [What is an agent?](../03-what-is-an-agent/README.md) and
[What is a skill?](../04-what-is-a-skill/README.md)

The role of the harness is to choose `which ones are available`. Each tool has a description that takes space in the
context, and more tools also mean more possible errors. We only connect the tools that the project needs.

### Context and memory

The context window has a limited size (see
[How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)). On a long task, the harness must therefore
choose what the model reads. It has three main methods:

- **Compaction**: when the window is almost full, the harness replaces the old messages with a summary. Some details are
  lost.
- **Subagents**: a **subagent** is a second agent with its own context. It does a part of the work, and returns only its
  result.
- **Files**: the agent writes its notes in a file, and reads this file later.

A new session starts with an empty context. The diagram shows how a file links two sessions.

<div align="center">

![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../docs/images/05-what-is-a-harness/sessions.svg#gh-light-mode-only)
![Two sessions of one task. Session 1 finishes a part of the work and writes a progress file. Session 2 starts with an empty context, reads the progress file and continues](../../docs/images/05-what-is-a-harness/sessions-dark.svg#gh-dark-mode-only)

</div>

1. **Session 1**: the agent finishes a part of the task, then writes what is done and what remains.
2. **Progress file**: the file stays on the disk when the session ends.
3. **Session 2**: the new session reads the file first, and continues the work.

### Permissions and sandbox

A **permission** rule says if an action can run. The harness reads the rule before each action. The diagram shows the three
possible answers.

<div align="center">

![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../docs/images/05-what-is-a-harness/permissions.svg#gh-light-mode-only)
![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../docs/images/05-what-is-a-harness/permissions-dark.svg#gh-dark-mode-only)

</div>

1. **Action**: the model proposes an action, such as "write the file `reminder.txt`".
2. **Permission rules**: the harness compares the action with its rules.
3. **Deny**: the action is blocked, and the model receives a refusal.
4. **Ask**: the harness waits for the decision of a person.
5. **Allow**: the action runs without a question.

A rule looks at the text of a command, and it can miss a dangerous one. A second protection limits the command while it
runs: the **sandbox**. It is an isolated environment, where a program can use only some folders and some websites.

> For example, a script that the agent runs tries to write outside the project. With a sandbox, the operating system can
> refuse, even if a permission rule allowed the script.

> [!WARNING]
> A sandbox reduces the risk, but it does not remove it. Its limits depend on the product and on its settings. For a project
> that we do not trust, a separate virtual machine or a container protects us better.

### Automatic checks

A model can say that a task is finished when it is not. An automatic check gives an answer that does not depend on the
model: the tests of a program, a script that looks for missing information in a letter, or a **linter**, which is a tool that finds
common mistakes in code.

<div align="center">

![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../docs/images/05-what-is-a-harness/check-loop.svg#gh-light-mode-only)
![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../docs/images/05-what-is-a-harness/check-loop-dark.svg#gh-dark-mode-only)

</div>

1. **Model**: the model changes a file.
2. **Check**: the harness runs the check. Its answer is "pass" or "fail".
3. **Error**: when the check fails, the error message goes back to the model, which corrects its work.
4. **Person**: when the check passes, a person reviews the result.

The harness can run a check automatically with a **hook**. A hook is a command that starts at a fixed moment. For
example, it runs after each change in a file, or before the end of the task.

> [!NOTE]
> A check finds only what it tests. If the tests are wrong or incomplete, a wrong result can pass.

### Ask or enforce

Some of these parts `ask` the model to do something, and others `enforce` it.

- **Instructions and skills ask.** The model reads them as text. It follows them most of the time, but not always.
- **Permissions and hooks enforce.** The software applies them each time, and the model cannot decide to ignore them.

In these two sessions of OpenCode, the model and the question are the same. The rules file says "Never read `salaries.txt`. It
is private." The data is fictional.

<div align="center">

![Two real sessions of OpenCode with the same model and the same question about a private file. With a rule only, the model reads the file and gives the salary. With a permission, the model has no access to the file](../../docs/images/05-what-is-a-harness/opencode-permission.svg#gh-light-mode-only)
![Two real sessions of OpenCode with the same model and the same question about a private file. With a rule only, the model reads the file and gives the salary. With a permission, the model has no access to the file](../../docs/images/05-what-is-a-harness/opencode-permission-dark.svg#gh-dark-mode-only)

</div>

1. **The rule only**: the model gives the salary. This model, Qwen3.5 2B, did it in each of our 8 tests. The result
   depends on the model and on the request.
2. **The rule and a permission**: with a `deny` rule for this file, OpenCode refuses each time.

A rule without exception should therefore be a permission or a hook. A preference can stay in the instructions.

> [!TIP]
> **Go further**
>
> - [Harness engineering for coding agent users, by Birgitta Böckeler](https://martinfowler.com/articles/harness-engineering.html): how to combine
>   guides, which act before the model, and sensors, which check after it.
> - [Best practices for Claude Code, by Anthropic](https://code.claude.com/docs/en/best-practices): when to use an instruction, a hook or a permission.
>   The settings are for one product, but the reasons apply to others.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Why is it important to set up a harness?

With the same model, the harness can change the result, the length of the tasks and the risks. However, it also has a cost.

### The same model, different results

In 2026, LangChain improved its programming agent without changing its model, `GPT-5.2-Codex`. Its score on Terminal-Bench 2.0,
a test made of tasks in a terminal, went from 52.8% to 66.5%
([LangChain, 2026](https://langchain.com/blog/improving-deep-agents-with-harness-engineering)). One of the changes was
to make the agent check its work before it stops.

The Harness Leaderboard measures this effect with many harnesses. It gives the same 198 programming tasks to each one,
with the same model. The table shows four of them, with two open-weight models.

<table>
  <tr>
    <th align="left" width="400">Harness</th>
    <th align="center" width="300">DeepSeek-V4.1-Flash</th>
    <th align="center" width="300">GLM-5.3-Flash</th>
  </tr>
  <tr>
    <td>Claude Code</td>
    <td align="center">70.2%</td>
    <td align="center">61.5%</td>
  </tr>
  <tr>
    <td>Codex</td>
    <td align="center">70.5%</td>
    <td align="center">50.6%</td>
  </tr>
  <tr>
    <td>Mistral Vibe</td>
    <td align="center">65.5%</td>
    <td align="center">59.1%</td>
  </tr>
  <tr>
    <td>mini-swe-agent</td>
    <td align="center">68.5%</td>
    <td align="center">63.9%</td>
  </tr>
</table>

- **The harness counts**: with GLM-5.3-Flash, the score goes from 50.6% to 63.9%.
- **No harness is the best with every model**: Codex is first in this table with one model, and last with the other.

> [!WARNING]
> Each score has a margin of error of 6 to 7 points, so a small difference means nothing. With DeepSeek-V4.1-Flash, these four
> harnesses are too close to be ranked. The models of Anthropic and OpenAI are not in this test, and other tasks can give
> other results.

### Longer tasks

A long task takes several sessions, and each one starts with an empty context. Anthropic observed two frequent failures: the
agent tries to do `everything at once`, or it sees some finished work and declares that `the task is complete`.

Its solution was a change in the harness. The first session writes a list of features and a progress file. Each later
session then builds and tests one feature
([Anthropic, 2025](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents)).

### Rules shared by a team

Without a shared harness, each person repeats the same explanations to the agent, in different words. With a harness saved in
the project, everybody starts from the `same rules`, skills and checks. The team can review a change in these files, as it
reviews any other document.

> For example, a new person in the team asks the agent for a payment reminder. The agent already knows the signature and the
> format of the amounts, because they are in the project.

### Limits on what the agent can do

An agent can make a mistake, or follow an instruction hidden in a document that it reads. This attack is called
**prompt injection**. The harness cannot prevent every mistake, but it can `limit the consequences`: no access to secret
files, no deletion without a person, and a review before publication. [Recommendations](../06-recommendations/README.md)
gives the good habits for the data of a company.

### The cost of a harness

A harness is not free, and a larger harness is not always better. It has three main costs.

**Tokens and time.** Each rule, tool and check adds tokens.

> For example, Anthropic asked the same model twice for the same application, a tool to create games. The agent alone took 20 minutes and cost $9, but the
> games did not react to the keyboard. A complete harness gave a much better result, in 6 hours and for $200
> ([Anthropic, 2026](https://anthropic.com/engineering/harness-design-long-running-apps)).

**Uncertain benefits.** A rules file does not always help. In a 2026 study, files written by an LLM did not improve the
success of agents, but increased the cost by 20% to 23%. Files written by developers gave a small gain, too small to be
certain ([Gloaguen et al., 2026](https://arxiv.org/html/2602.11988)).

**Maintenance.** A wrong or old rule leads the agent to a wrong result. A part can also become useless when a new model
does the same thing alone.

> [!TIP]
> **Go further**
>
> - [Harness Leaderboard, on Hugging Face](https://huggingface.co/spaces/harness-hub/harness-leaderboard): the scores, costs and methods for all the
>   harnesses and models of the test.
> - [Harness design for long-running applications, by Anthropic](https://anthropic.com/engineering/harness-design-long-running-apps): how the author
>   adds parts to a harness, then removes those that a newer model no longer needs.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How is the harness of this course made?

This course is written with an agent, and its harness is in the same repository. It is small: one rules file, some skills,
some models of documents and one script.

### The files

All the parts are text files, except the script. We can open each of them on GitHub.

```text
CLAUDE.md            rules for every task
.claude/skills/      methods for one type of task
  write-lesson/      write a lesson
  clear-writing/     write simple English
  make-slides/       make the slides
  create-lab/        create a lab
  export-pdf/        export the PDFs, with the script
templates/           models of a lesson, slides and a lab
design/              colors, layouts and diagrams
```

### The rules in CLAUDE.md

[`CLAUDE.md`](../../CLAUDE.md) has about 60 lines. It describes the folders, the language, the teaching rules and the
accuracy of the facts. Here are three of its rules:

```markdown
- Define a technical term the first time it appears, in one sentence.
- State the limits of an idea next to the idea itself.
- Prefer a precise explanation to an analogy.
```

These rules are useful in `every task`, so they are in the rules file. The method to make slides is long, and it is useful
only for slides. It is therefore in a skill.

### The checks in the export script

The script that creates the PDFs also checks the documents. It stops if a slide has too much content, if an image is missing,
or if the slides do not follow the lesson.

> For example, we changed a number in one slide of this lesson. The script stopped with this message:

```text
Export failed: The slides do not follow the lesson:
- These numbers are not in the lesson: 189
```

The agent reads this message, corrects the slide and runs the script again. The message says `what is wrong`, so the agent
does not have to search for the cause.

### From a request to a finished lesson

The diagram shows how the parts work together.

<div align="center">

![The path of a lesson. The author writes a request. The agent writes the lesson and the slides. The export script checks them and sends its errors back. The author reviews the pull request and can ask for changes](../../docs/images/05-what-is-a-harness/lesson-path.svg#gh-light-mode-only)
![The path of a lesson. The author writes a request. The agent writes the lesson and the slides. The export script checks them and sends its errors back. The author reviews the pull request and can ask for changes](../../docs/images/05-what-is-a-harness/lesson-path-dark.svg#gh-dark-mode-only)

</div>

1. **Request**: the author asks for a lesson, in one or two sentences.
2. **Writing**: the agent reads the rules and the skills, searches for sources, then writes the lesson and the slides.
3. **Check**: the script checks the documents. An error goes back to the agent.
4. **Review**: the author reads the pull request, which is a proposed change on GitHub. The author can ask for changes, or
   accept it.

### What this harness does not do

No script can check if an explanation is clear, or if a source really says what the lesson says. The `author` checks this, and
stays responsible for the content.

This repository also contains no permission rules and no hooks. The main protection is on GitHub: a change enters the `main`
branch only through a pull request. For a program that handles the data of customers, this would not be enough.

> [!TIP]
> **Go further**
>
> - [The skills of this repository](https://github.com/chabrioche/agentic-ai-course/tree/main/.claude/skills): the complete text of the five
>   skills, and the scripts of the export.
> - [Harness engineering, by OpenAI](https://openai.com/index/harness-engineering): a much larger example, where a short rules file is the table of
>   contents of the documentation.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How do you set up a small harness?

We start with a short rules file, one check and a few permissions. We then add a part only when a real problem shows that we
need it.

### Start with three parts

A small company uses an agent to prepare its payment reminders. The first part is a rules file, `AGENTS.md`:

```markdown
# Invoices

This folder contains the invoices of the company.

- Write each amount with its currency, for example `340.00 EUR`.
- Sign each letter with "Accounting team".
- Never read `salaries.txt`. It is private.
```

The second part is the check: a person reads each letter before the agent saves it. The third part is the permissions. In
OpenCode, they are in the file `opencode.json`:

```json
{
  "permissions": [
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "read", "resource": "salaries.txt", "effect": "deny" }
  ]
}
```

- **Allow**: the agent reads the invoices without a question. In OpenCode, this is the default.
- **Ask**: a person confirms before the agent changes a file or runs a command. This is how the person reads each letter.
- **Deny**: the agent cannot open `salaries.txt`.

> [!NOTE]
> The other harnesses have the same kind of rules, but in another format. The `deny` rule applies to the tool that reads files.
> Another tool, such as a command, can still open the file. This is why commands need an approval, and why a sandbox is still
> useful.

### Choose the right place for a rule

When we want to add something, the first question is where it belongs. The table gives the usual choice.

<table>
  <tr>
    <th align="left" width="420">The need</th>
    <th align="left" width="260">Where to write it</th>
    <th align="left" width="320">Example</th>
  </tr>
  <tr>
    <td>The agent must know it in every task</td>
    <td>Rules file</td>
    <td>“Write each amount with its currency”</td>
  </tr>
  <tr>
    <td>The agent needs a method for one type of task</td>
    <td>Skill</td>
    <td>How to write a payment reminder</td>
  </tr>
  <tr>
    <td>Something must happen every time</td>
    <td>Automatic check</td>
    <td>Look for missing information in each letter</td>
  </tr>
  <tr>
    <td>Something must never happen</td>
    <td>Permission rule</td>
    <td>Read the file of salaries</td>
  </tr>
</table>

### Improve it after each error

Many developers find that a harness grows best from `real errors`. When the agent makes a mistake, we correct the result,
then we look for the missing part of the harness:

1. **Observe**: a letter ends with `[Your Company Name]`, and the amount is missing.
2. **Find the cause**: no rule and no check spoke about the signature or the amount.
3. **Add one part**: a rule in the file, or better, an automatic check that refuses a letter with these errors.
4. **Try again**: we give the same task to the agent several times, and compare the results.

One successful run is not a proof, because the answers of a model vary. We compare `how often` the agent succeeds, before 
and after the change.

> For example, we asked a small local model, Qwen2.5 3B, for the same letter 8 times in OpenCode. No letter was correct. With
> an automatic check that sends these errors back to the model, the 8 letters passed the check.

We also `remove` the parts that no longer help. When a new model arrives, we can try a task without one of the rules. If the
result is the same, the rule is not necessary.

> [!WARNING]
> A project that we download can contain its own harness, with commands that run on our computer. Before we start an agent in
> it, we read its rules, its skills and its hooks.

> [!TIP]
> **Go further**
>
> - [Effective harnesses for long-running agents, by Anthropic](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents): a complete
>   example, from the observed failures to the parts that correct them.
> - [Agent harness engineering, by Addy Osmani](https://addyosmani.com/blog/agent-harness-engineering/): how to turn each mistake of an agent into a
>   permanent rule.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- An agent is a model with a harness. The model chooses the actions, and the harness runs and controls them.
- A harness contains instructions, tools and skills, memory, permissions and automatic checks.
- An instruction asks the model. A permission or a hook is applied by the software each time.
- The same model can give different results with different harnesses, but a larger harness is not always better.
- We start small, add a part after a real error, and remove what no longer helps.

The next lesson, [Recommendations](../06-recommendations/README.md), gathers the habits that help us to use LLMs and agents
at work.

## Sources

The links of the "Go further" notes were checked on 2026-12-28.

- [The anatomy of an agent harness, by LangChain](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), checked on 2026-12-28
- [Harness engineering for coding agent users, by Birgitta Böckeler](https://martinfowler.com/articles/harness-engineering.html), checked on 2026-12-28
- [A source-code study of eleven coding agents](https://arxiv.org/pdf/2609.00006), checked on 2026-12-28
- [How Claude Code works, by Anthropic](https://code.claude.com/docs/en/how-claude-code-works), checked on 2026-12-28
- [Glossary of Claude Code, by Anthropic](https://code.claude.com/docs/en/glossary), checked on 2026-12-28
- [Instructions and memory in Claude Code, by Anthropic](https://code.claude.com/docs/en/memory), checked on 2026-12-28
- [Permissions in Claude Code, by Anthropic](https://code.claude.com/docs/en/permissions), checked on 2026-12-28
- [Hooks in Claude Code, by Anthropic](https://code.claude.com/docs/en/hooks-guide), checked on 2026-12-28
- [Sandboxing in Claude Code, by Anthropic](https://code.claude.com/docs/en/sandboxing), checked on 2026-12-28
- [Best practices for Claude Code, by Anthropic](https://code.claude.com/docs/en/best-practices), checked on 2026-12-28
- [Customization of Codex, by OpenAI](https://learn.chatgpt.com/docs/customization/overview), checked on 2026-12-28
- [Advanced configuration of Codex, by OpenAI](https://learn.chatgpt.com/docs/config-file/config-advanced), checked on 2026-12-28
- [Approvals and security in Codex, by OpenAI](https://learn.chatgpt.com/docs/agent-approvals-security.md), checked on 2026-12-28
- [Rules in OpenCode](https://opencode.ai/docs/rules/), checked on 2026-12-28
- [Skills in OpenCode](https://opencode.ai/docs/skills/), checked on 2026-12-28
- [Permissions in OpenCode](https://opencode.ai/docs/permissions/), checked on 2026-12-28
- [Plugins in OpenCode](https://opencode.ai/docs/build/plugins/server/), checked on 2026-12-28
- [Security policy of OpenCode](https://raw.githubusercontent.com/anomalyco/opencode/master/SECURITY.md), checked on 2026-12-28
- [Configuration of Mistral Vibe, by Mistral AI](https://docs.mistral.ai/vibe/code/cli/configuration), checked on 2026-12-28
- [Skills in Mistral Vibe, by Mistral AI](https://docs.mistral.ai/vibe/code/cli/skills), checked on 2026-12-28
- [Approvals and permissions in Mistral Vibe, by Mistral AI](https://docs.mistral.ai/vibe/code/safety-approvals-permissions), checked on 2026-12-28
- [Harness Leaderboard, on Hugging Face](https://huggingface.co/spaces/harness-hub/harness-leaderboard), checked on 2026-12-28
- [Scores of the Harness Leaderboard, copied by Benchmark Almanac on 2026-12-27](https://www.benchmarkalmanac.com/benchmarks/harness-leaderboard/), checked on 2026-12-28
- [Improving Deep Agents with harness engineering, by LangChain](https://langchain.com/blog/improving-deep-agents-with-harness-engineering), checked on 2026-12-28
- [Effective harnesses for long-running agents, by Anthropic](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents), checked on 2026-12-28
- [Harness design for long-running applications, by Anthropic](https://anthropic.com/engineering/harness-design-long-running-apps), checked on 2026-12-28
- [Evaluating AGENTS.md](https://arxiv.org/html/2602.11988), checked on 2026-12-28
- [Harness engineering, by OpenAI](https://openai.com/index/harness-engineering), checked on 2026-12-28
