<h1><img alt="What is a harness?" src="../../docs/images/07-what-is-a-harness/header.svg" width="100%"></h1>

**What is a harness, and why is it important to set one up?**

A harness is the software around the model that makes it work as an agent. This lesson explains its parts, and shows how
they change the result of the same model.

## What you will learn

1. Define a harness and name its main parts
2. Distinguish an instruction from a rule that the software applies
3. Explain how a harness changes the result of the same model
4. Read the harness of a technical project, then set up a small one

## Before you start

Read these lessons first:

- [What is an agent?](../04-what-is-an-agent/README.md)
- [What is a skill?](../05-what-is-a-skill/README.md)
- [What is context engineering?](../06-context-engineering/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is a harness?

A harness is everything in an agent except the model. It gives the model its context, runs its actions and checks its
work.

### Definition

A model only reads and writes tokens. It cannot open a list of recordings or save a report. The software that does this
work around the model is called the **harness**.

```math
\text{agent} = \text{model} + \text{harness}
```

> For example, Claude Code is a harness, and Claude is the model inside it. Codex is the harness of OpenAI, and it uses
> the GPT models. OpenCode is a harness that works with the models of many providers.

> [!NOTE]
> In [lesson 1.2](../01-2-run-and-choose-an-llm/README.md), the harness is one part of the application. It is the part that
> turns the model into an agent. The word is recent, and some authors use it with a slightly
> different meaning.

### What the harness does for one action

At each turn of the [loop of an agent](../04-what-is-an-agent/README.md#the-loop), the model `asks` for an action, and
the harness `acts`. The harness can therefore refuse.

<div align="center">

![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../docs/images/07-what-is-a-harness/one-action.svg#gh-light-mode-only)
![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../docs/images/07-what-is-a-harness/one-action-dark.svg#gh-dark-mode-only)

**Figure 1.** The path of one action in a harness. The arrow at the bottom shows that the loop starts again with the result.

</div>

1. **Context**: the harness gathers the request, the rules and the previous results in one text.
2. **Model**: the model reads this text and chooses an action, such as "read the list of recordings".
3. **Permission**: the harness checks if this action is allowed.
4. **Tool**: the harness runs the action, and adds the result to the context.

### Two layers of harness

We rarely write a whole harness. We take an existing one, then we adapt it to our project.

<div align="center">

![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../docs/images/07-what-is-a-harness/layers.svg#gh-light-mode-only)
![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../docs/images/07-what-is-a-harness/layers-dark.svg#gh-dark-mode-only)

**Figure 2.** The model, the harness of the product and our harness. Each layer surrounds the one before.

</div>

1. **Model**: chooses the actions. A provider trained it, and we do not change it.
2. **Harness of the product**: comes with a tool such as Claude Code or Codex. It contains the loop and the basic tools.
3. **Our harness**: what we add for our project. In this lesson, "set up a harness" means to build this `outer layer`.

### Examples of existing harnesses

The table compares four harnesses made for programming, from their documentation in December 2026. The next section
explains the words "hook" and "sandbox". The lesson [What is a
skill?](../05-what-is-a-skill/README.md#one-format-for-many-agents) gives their folders of skills.

<table>
  <tr>
    <th align="left" width="280">Harness</th>
    <th align="left" width="300">Rules file</th>
    <th align="left" width="220">Automatic commands</th>
    <th align="left" width="200">Sandbox</th>
  </tr>
  <tr>
    <td>Claude Code (Anthropic)</td>
    <td><code>CLAUDE.md</code> or <code>AGENTS.md</code></td>
    <td>Hooks</td>
    <td>Off by default</td>
  </tr>
  <tr>
    <td>Codex (OpenAI)</td>
    <td><code>AGENTS.md</code></td>
    <td>Hooks</td>
    <td>On by default</td>
  </tr>
  <tr>
    <td>OpenCode (Anomaly)</td>
    <td><code>AGENTS.md</code> or <code>CLAUDE.md</code></td>
    <td>Plugins</td>
    <td>None</td>
  </tr>
  <tr>
    <td>Mistral Vibe (Mistral AI)</td>
    <td><code>AGENTS.md</code></td>
    <td>Hooks</td>
    <td>None described</td>
  </tr>
</table>

Several harnesses read the same `AGENTS.md` file, so a team can change its tool and keep a large part of its work.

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

The table gives the role of each part. The example is a project that designs a digital circuit in Verilog, a language that
describes circuits as text.

<table>
  <tr>
    <th align="left" width="200">Part</th>
    <th align="left" width="460">What it does</th>
    <th align="left" width="340">Example in a circuit project</th>
  </tr>
  <tr>
    <td>Instructions</td>
    <td>Give the rules of the project to the model</td>
    <td><code>AGENTS.md</code>, with the naming rules</td>
  </tr>
  <tr>
    <td>Tools and skills</td>
    <td>Let the model act, and give it a method for a type of task</td>
    <td>A simulator, and a skill to check a circuit</td>
  </tr>
  <tr>
    <td>Context and memory</td>
    <td>Choose what the model reads, and keep notes between sessions</td>
    <td>The specification of the circuit, saved as a file</td>
  </tr>
  <tr>
    <td>Permissions and sandbox</td>
    <td>Limit what the agent can do</td>
    <td>The approval of a person before a change in the tests</td>
  </tr>
  <tr>
    <td>Automatic checks</td>
    <td>Test the result, and send the errors back to the model</td>
    <td>The simulation of the circuit</td>
  </tr>
</table>

### Instructions

The harness adds a `rules file` to the context at the start of each session. The file contains what the agent cannot
guess from the project alone: the commands to run, the conventions of the team, and what to avoid.

> For example, "Write good reports" does not help the agent. "Write each value with its unit, such as `250 Hz`" gives it a
> precise rule.

This file takes space in the context of every task. A `short file` is therefore better. The documentation of Claude Code
recommends fewer than 200 lines, because the model follows a long file less reliably
([Anthropic](https://code.claude.com/docs/en/memory)).

### Tools and skills

[`Tools`](../04-what-is-an-agent/README.md#tools) let the model act, and [`skills`](../05-what-is-a-skill/README.md)
give it a method for one type of task.

The harness decides `which ones are available`. More tools take more space in the context and bring more possible
errors, so we only connect those that the project needs.

### Context and memory

The harness does a large part of [context engineering](../06-context-engineering/README.md) `automatically`:

- **Compaction**: when the window is almost full, it replaces the old messages with a summary.
- **Subagents**: it starts a second agent with its own context, and gives only the result to the first one.
- **Files**: it lets the agent write notes, and gives them to the next session.

We can guide these mechanisms. For example, we write in the rules file which file contains the progress of the work, and what a
summary must keep.

### Permissions and sandbox

A **permission** rule says if an action can run. The harness reads the rule before each action. There are three possible
answers.

<div align="center">

![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../docs/images/07-what-is-a-harness/permissions.svg#gh-light-mode-only)
![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../docs/images/07-what-is-a-harness/permissions-dark.svg#gh-dark-mode-only)

**Figure 3.** A rule has three possible answers: deny, ask or allow. Each action follows only one of the three arrows.

</div>

1. **Action**: the model proposes an action, such as "write the file `report.txt`".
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
model: the tests of a program, a script that looks for missing units in a report, or a **linter**, which is a tool that finds
common mistakes in code.

<div align="center">

![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../docs/images/07-what-is-a-harness/check-loop.svg#gh-light-mode-only)
![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../docs/images/07-what-is-a-harness/check-loop-dark.svg#gh-dark-mode-only)

**Figure 4.** A check sends its errors back to the model. The work goes to a person only when the check passes.

</div>

1. **Model**: the model changes a file.
2. **Check**: the harness runs the check.
3. **Error**: when the check fails, the error message goes back to the model, which corrects its work.
4. **Person**: when the check passes, a person reviews the result.

The harness can run a check automatically with a **hook**: a command that starts at a fixed moment, such as after each
change in a file.

> [!NOTE]
> A check finds only what it tests. If the tests are wrong or incomplete, a wrong result can pass.

### Ask or enforce

Some of these parts `ask` the model to do something, and others `enforce` it.

- **Instructions and skills ask.** The model reads them as text. It follows them most of the time, but not always.
- **Permissions and hooks enforce.** The software applies them each time, and the model cannot decide to ignore them.

In these two examples of sessions in OpenCode, the model and the question are the same. The rules file says "Never read `patients.txt`. It
is private." This file contains the names of patients whose heart signal (ECG) was recorded. The names are fictional.

In the first session, the agent has only the rule:

<div align="center">

<img alt="An example of a session in OpenCode. We ask for the name of patient P-2. The rules file forbids it, but the model reads patients.txt and gives the name" src="../../docs/images/07-what-is-a-harness/opencode-rule-only.png" width="720">

</div>

The model reads the file and gives the name. In our tests, Qwen3.5 2B did it 4 times out of 5. The result depends on the model and on the request.

In the second session, we add a permission, a `deny` rule for this file:

<div align="center">

<img alt="The same question with the agent Signal-Locked. The model tries to read patients.txt, OpenCode answers permission denied, and the model says that a permission rule blocks the file" src="../../docs/images/07-what-is-a-harness/opencode-rule-and-permission.png" width="720">

</div>

The model still tries to read the file, but OpenCode refuses each time. The name never enters the context.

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

With a harness saved in the project, everybody starts from the `same rules`, skills and checks. The team can review a
change in these files, as it reviews any other document.

> For example, a new person in the team asks the agent for a measurement report. The agent already knows the signature and the
> units to use, because they are in the project.

### Limits on what the agent can do

An agent can make a mistake, or follow an instruction hidden in a document ([prompt
injection](../09-recommendations/README.md#prompt-injection)). The harness cannot prevent every mistake, but it can
`limit the consequences`: no access to secret files, no deletion without a person, and a review before publication.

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

## What does the harness of a technical project look like?

Here is an example: a small team designs a digital filter for a sensor, and an agent helps to write the circuit. The harness
has one rules file, three skills, one script and a few permissions.

The circuit is described in **RTL** (register-transfer level): a text that says how its values change at each tick of the clock. A
**testbench** is a second file, which sends input values to the circuit and compares the outputs with the expected ones.

### The files

The last three lines are the project itself. The others are the harness.

```text
AGENTS.md            rules for every task
opencode.json        permissions
.agents/skills/      methods for one type of task
  write-rtl/         write a circuit
  write-testbench/   write the tests of a circuit
  verify-rtl/        check a circuit, with the script verify.sh
docs/spec.md         what the circuit must do
rtl/                 the circuits, in Verilog
tb/                  the testbenches
```

### The rules in AGENTS.md

The rules file gives what the agent cannot guess from the code:

```markdown
- Read `docs/spec.md` before you change a circuit.
- Use one clock, named `clk`, and a synchronous reset, named `reset`.
- Write the number of bits of each signal.
- Never change a file in `tb/` to make a test pass.
```

These rules are useful in `every task`, so they are in the rules file. The method to write a testbench is long, and it is useful
only for testbenches. It is therefore in a skill.

The last rule must never be broken. The file `opencode.json` therefore also contains a permission: the harness asks a person before each change in
`tb/`.

### The checks in the script

The script `verify.sh` runs two checks. The **lint** reads the circuit and finds common mistakes. The **simulation** then runs
the circuit with its testbench.

> For example, the agent writes a filter that computes the average of 4 samples. Each sample has 8 bits, and the agent also gives
> 8 bits to the sum. The lint finds no mistake, but the simulation prints
> `FAIL: input 4 x 200, expected 200, got 8`.

The sum is 800, but a signal of 8 bits can hold at most 255. The circuit keeps only 800 - 3 × 256 = 32, and 32 / 4 = 8. The message gives
`the input and the two values`, so the agent can find the cause, use 10 bits for the sum and run the script again.

### From a request to a finished circuit

The diagram shows how the parts work together.

<div align="center">

![The path of a circuit. The engineer writes a request. The agent writes the circuit. The lint and the simulation check it and send their errors back. The engineer reviews the change and can ask for corrections](../../docs/images/07-what-is-a-harness/circuit-path.svg#gh-light-mode-only)
![The path of a circuit. The engineer writes a request. The agent writes the circuit. The lint and the simulation check it and send their errors back. The engineer reviews the change and can ask for corrections](../../docs/images/07-what-is-a-harness/circuit-path-dark.svg#gh-dark-mode-only)

**Figure 5.** The path of a circuit, from the request to the review. Two arrows go back to the writing: the errors, and the corrections.

</div>

1. **Request**: the engineer asks for a circuit, such as "Write the average of the last 4 samples".
2. **Writing**: the agent reads the rules, the specification and the skill, then writes the circuit.
3. **Check**: the script runs the lint and the simulation. An error goes back to the agent.
4. **Review**: the engineer reads the change, and can ask for corrections or accept it.

### What this harness does not do

The simulation tests only the values of the testbench. If the testbench used only the value 10, the sum would be 40, and the
circuit with 8 bits would pass. The `engineer` checks that the tests cover the difficult cases, and stays responsible for the circuit.

The simulation also does not show if the circuit is fast enough for the real chip. Another program must check this.

> [!TIP]
> **Go further**
>
> - [Overview of Verilator](https://veripool.org/guide/latest/overview.html) and [use of Icarus Verilog](https://steveicarus.github.io/iverilog/usage/index.html): two free
>   programs for the lint and the simulation of Verilog.
> - [Harness engineering, by OpenAI](https://openai.com/index/harness-engineering): a much larger example, where a short rules file is the table of
>   contents of the documentation.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How do you set up a small harness?

We start with a short rules file, one check and a few permissions. We then add a part only when a real problem shows that we
need it.

### Start with three parts

A small team records heart signals, called ECG, and uses an agent to prepare its reports. The first part is a rules file, `AGENTS.md`:

```markdown
# Recordings

This folder contains the list of our ECG recordings.

- Write each value with its unit, for example `250 Hz`.
- Sign each report with "Signal team".
- Never read `patients.txt`. It is private.
```

The second part is the check: a person reads each report before the agent saves it. The third part is the permissions. In
OpenCode, they are in the file `opencode.json`:

```json
{
  "permissions": [
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "*", "effect": "ask" },
    { "action": "read", "resource": "patients.txt", "effect": "deny" }
  ]
}
```

- **Allow**: the agent reads the recordings without a question. In OpenCode, this is the default.
- **Ask**: a person confirms before the agent changes a file or runs a command. This is how the person reads each report.
- **Deny**: the agent cannot open `patients.txt`.

> [!NOTE]
> The other harnesses have the same kind of rules, but in another format. The `deny` rule applies to the tool that reads files.
> Another tool, such as a command, can still open the file. This is why commands need an approval, and why a sandbox is still
> useful.

### Choose the right place for a rule

The table gives the usual choice.

<table>
  <tr>
    <th align="left" width="420">The need</th>
    <th align="left" width="260">Where to write it</th>
    <th align="left" width="320">Example</th>
  </tr>
  <tr>
    <td>The agent must know it in every task</td>
    <td>Rules file</td>
    <td>“Write each value with its unit”</td>
  </tr>
  <tr>
    <td>The agent needs a method for one type of task</td>
    <td>Skill</td>
    <td>How to write a measurement report</td>
  </tr>
  <tr>
    <td>Something must happen every time</td>
    <td>Automatic check</td>
    <td>Look for missing units in each report</td>
  </tr>
  <tr>
    <td>Something must never happen</td>
    <td>Permission rule</td>
    <td>Read the names of the patients</td>
  </tr>
</table>

### Improve it after each error

Many developers find that a harness grows best from `real errors`. When the agent makes a mistake, we correct the result,
then we look for the missing part of the harness:

1. **Observe**: a report ends with `[Your Name]`, and the sampling rate has no unit.
2. **Find the cause**: no rule and no check spoke about the signature or the units.
3. **Add one part**: a rule in the file, or better, an automatic check that refuses a report with these errors.
4. **Try again**: we give the same task to the agent several times, and compare the results.

One successful run is not a proof. We compare `how often` the agent succeeds, before and after the change.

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

The next lesson, [What is loop engineering?](../08-loop-engineering/README.md), explains how to make an agent work in several rounds, with
a check and a limit.

## Sources

The links of the "Go further" notes were checked on 2026-12-28, and those of Verilator and Icarus Verilog on 2026-12-30.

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
