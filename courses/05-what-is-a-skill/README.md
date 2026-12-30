<h1><img alt="What is a skill?" src="../../docs/images/05-what-is-a-skill/header.svg" width="100%"></h1>

**What is a skill, and why do we need one?**

A skill is a folder of instructions that teaches an agent how to do one type of task. This lesson explains what it
contains, how an agent uses it, how to write a good one, and which risks to check.

## What you will learn

1. Define a skill and describe its content
2. Explain why a skill gives more regular results
3. Describe how an agent chooses and loads a skill
4. Write a skill and test it
5. Recognize the limits and the risks of skills

## Before you start

Read these lessons first:

- [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md), for the context window
- [What is an agent?](../04-what-is-an-agent/README.md), for agents and tools

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is a skill?

A skill gives an agent the method for one type of task. The agent reads it only when a task needs it.

### Definition

A **skill** is a folder that contains `instructions` for one type of task.

A skill does not change the model. Its instructions are only `text` added to the context window.

> For example, a model already knows what a measurement report is. However, it does not know how our team writes them. A 
> skill gives it this information.

### An example: the report of a measurement

A team measures signals, such as the vibration of a machine. After each measurement, it writes a report with the same three parts. This is the complete skill for this task:

```md
---
name: signal-report
description: Writes the report of a measurement in the format of our team.
  Use when the user gives notes of a measurement, or asks for a report.

---

# Signal report

1. Read all the notes before you write.
2. Write three parts, in this order: Settings, Results, Problems.
3. For each value, give the number and the unit.
   If a value is missing, write "to confirm". Do not guess.
4. Check that each value is in the notes.
```

The skill is a text file, in a format called Markdown. We do not need to know how to program to write it.

- **Between the two `---` lines**: the `name` of the skill, and its `description`. The description says what the skill does, and when to 
  use it.
- **Under these lines**: the `instructions`, written for the agent. They give the steps, the format of the result, and a check.

### The content of a skill

Only one file is required: `SKILL.md`. A skill can also contain other files.

<div align="center">

![The folder of the skill signal-report. The file SKILL.md contains a description, which says when to use the skill, and instructions, which say how to do the task. Three optional parts are next to it: scripts to run, references to read, and assets to copy](../../docs/images/05-what-is-a-skill/skill-folder.svg#gh-light-mode-only)
![The folder of the skill signal-report. The file SKILL.md contains a description, which says when to use the skill, and instructions, which say how to do the task. Three optional parts are next to it: scripts to run, references to read, and assets to copy](../../docs/images/05-what-is-a-skill/skill-folder-dark.svg#gh-dark-mode-only)

**Figure 1.** The folder of a skill. SKILL.md contains the description and the instructions. The files on the right help the agent when it needs them.

</div>

1. **Description**: says when to use the skill.
2. **Instructions**: the steps to follow.
3. **Scripts**: programs that the agent runs, for a step that must always be done in the same way.
4. **References**: longer documents, which the agent reads only if it needs them.
5. **Assets**: files to use in the result, such as a template or a logo.

> For example, we can add the Word template of our team to the folder `signal-report`, and a script that checks the
> units.

### A technical skill: check a circuit

A team describes digital circuits in **RTL** (register-transfer level): a text that says how the values in the circuit change at
each tick of the clock. **Verilog** is a language for RTL. After each change, the team checks the circuit in two ways:

- **Lint**: a program reads the text and finds common mistakes, without running the circuit.
- **Simulation**: a program runs the circuit on the computer. A **testbench**, a second file, sends input values and compares
  the outputs with the expected ones.

The skill `verify-rtl` gives this method to the agent:

```md
---
name: verify-rtl
description: Checks a Verilog module with lint and simulation.
  Use after a change in a .v file, or when a simulation fails.
---

# Verify RTL

1. Run `scripts/verify.sh`. It runs the lint, then the simulation.
2. If the lint fails, correct the circuit before the simulation.
3. If the simulation fails, compare the expected value with the
   value that we got. Find the cause before you change the circuit.
4. Never change the testbench to make a test pass.
5. Report the result of the lint and of the simulation.
```

It contains two parts:

- **`SKILL.md`**: the order of the steps, what to do after an error, and what is forbidden.
- **`scripts/verify.sh`**: the commands of the lint and of the simulation, always with the same options.

> For example, a circuit computes the average of 4 samples of 8 bits. The lint finds no mistake, but the simulation prints
> `FAIL: input 4 x 200, expected 200, got 8`. The sum is 800, and a signal of 8 bits can hold at most 255. The sum needs 10 bits.

The script finds the wrong value. The instructions tell the agent to correct the circuit, and not the test.

### One format for many agents

Anthropic presented skills in October 2025, then published the format as an `open standard` in December 2025 
([Anthropic](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)). Agents from other 
companies now use the same `SKILL.md` file. The table gives four examples, in December 2026.

<table>
  <tr>
    <th align="left" width="220">Agent</th>
    <th align="left" width="440">Folder of the skills in a project</th>
    <th align="left" width="340">To call a skill by its name</th>
  </tr>
  <tr>
    <td>Claude Code</td>
    <td><code>.claude/skills/</code></td>
    <td><code>/signal-report</code></td>
  </tr>
  <tr>
    <td>Codex</td>
    <td><code>.agents/skills/</code></td>
    <td><code>$signal-report</code></td>
  </tr>
  <tr>
    <td>Mistral Vibe</td>
    <td><code>.vibe/skills/</code> or <code>.agents/skills/</code></td>
    <td><code>/signal-report</code></td>
  </tr>
  <tr>
    <td>OpenCode</td>
    <td><code>.opencode/skills/</code>, <code>.claude/skills/</code> or <code>.agents/skills/</code></td>
    <td><code>@signal-report</code></td>
  </tr>
</table>

We can therefore use the same skill with several agents. However, some options work with only one agent, and the result also 
depends on the model.

> [!TIP]
> **Go further**
>
> - [Agent Skills overview](https://agentskills.io/home): the website of the standard, with the complete format.
> - [Overview of Verilator](https://veripool.org/guide/latest/overview.html) and [use of Icarus Verilog](https://steveicarus.github.io/iverilog/usage/index.html): two free
>   programs for the lint and the simulation of Verilog.
> - [Skills published by Anthropic](https://github.com/anthropics/skills): examples to read, for documents, design and development. They are
>   made for demonstration, so we must test them before real use.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## Why do we need skills?

A skill saves us from explaining the same method in each conversation. The results are more regular, a team can share the 
method, and the context stays small.

### The same method each time

Without a skill, we must explain our method in each conversation, or accept a result that changes each time. The diagram
compares three measurements.

<div align="center">

![Two rows. Without a skill, an agent receives the notes of three measurements and writes one long text, a list and a table. With a skill, it writes three documents with the same parts: settings, results and problems](../../docs/images/05-what-is-a-skill/same-method.svg#gh-light-mode-only)
![Two rows. Without a skill, an agent receives the notes of three measurements and writes one long text, a list and a table. With a skill, it writes three documents with the same parts: settings, results and problems](../../docs/images/05-what-is-a-skill/same-method-dark.svg#gh-dark-mode-only)

**Figure 2.** The same task done three times, without a skill and with a skill. Only the skill gives three documents with the same parts.

</div>

- **Without a skill**: the agent chooses a format for each measurement. The results are all different.
- **With a skill**: the agent receives the same method each time. The three documents have the same parts.

The content still changes with the notes, and the text is never exactly the same. A skill makes the `method` regular, not each 
word.

### A method shared by a team

In a company, the method for a task is often known by only a few people. A skill writes this method down, in a file that everyone 
can read and correct. A team can store it in a `Git repository`, like a program, and review each change.

> For example, a new colleague asks the agent for the report of a measurement. They get the format of the team, even if they have 
> never seen it before.

### A smaller context

We could put all our methods in one long text, sent in each conversation. However, most of this text is not useful for
the current task.

With skills, the agent first receives only the `names and descriptions`. It reads the instructions of a skill `on
demand`, when a task needs them. This principle is called **progressive disclosure**. The diagram compares the two
solutions, with five skills.

<div align="center">

![Two bars. All the skills loaded: the instructions of the five skills fill the context. Loaded on demand: only the five short descriptions and the instructions of one skill are in the context](../../docs/images/05-what-is-a-skill/context-size.svg#gh-light-mode-only)
![Two bars. All the skills loaded: the instructions of the five skills fill the context. Loaded on demand: only the five short descriptions and the instructions of one skill are in the context](../../docs/images/05-what-is-a-skill/context-size-dark.svg#gh-dark-mode-only)

**Figure 3.** Skills loaded all at once, or on demand. In the second case, the context receives only a short list (1) and one skill (2).

</div>

1. **Names and descriptions**: always in the context, for the five skills. They are short.
2. **Instructions**: only those of the skill that is used. They are longer.

The difference grows with the number of skills: a hundred skills can be available, and only one is loaded.

### What tests show

Researchers tested skills on 87 tasks, with 18 combinations of a model and an agent. Each agent did the tasks without a skill, then with 
skills prepared for them ([SkillsBench, 2026](https://arxiv.org/abs/2602.12670)).

<table>
  <tr>
    <th align="left" width="680">How the agent works</th>
    <th align="center" width="320">Tasks that succeed</th>
  </tr>
  <tr>
    <td>Without a skill</td>
    <td align="center">33.9%</td>
  </tr>
  <tr>
    <td>With a skill prepared for the task</td>
    <td align="center">50.5%</td>
  </tr>
</table>

Skills help on average, but the same study shows three limits:

- For 13 of the 87 tasks, the results were `worse` with skills.
- A few skills are better than many: the gain was 19.0 points with two or three skills, and 10.1 points with four or more.
- When a model wrote its own skills before the task, the results were 8.1 to 11.5 points `lower` than without a skill.

In real use, the agent must also find the right skill. In another study, one model succeeded in 51.2% of cases with the right skills, 
40.1% when it had to search among 34,000 skills, and 35.4% without a skill ([Liu et al., 2026](https://arxiv.org/pdf/2604.04323)).

> [!TIP]
> **Go further**
>
> - [Equipping agents for the real world with Agent Skills, by Anthropic](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills): the first 
>   article.
> - [SkillsBench](https://arxiv.org/abs/2602.12670): the complete study, with the results by field.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## How does an agent use a skill?

The model compares our request with the descriptions of the skills. If one of them matches, the application adds the instructions of 
this skill to the context.

### From the request to the result

Here is what happens when we ask for the report of a measurement.

<div align="center">

![The model receives the descriptions of all the skills and the request. It chooses a skill, and the instructions of its SKILL.md file are loaded. The model then writes the result](../../docs/images/05-what-is-a-skill/loading.svg#gh-light-mode-only)
![The model receives the descriptions of all the skills and the request. It chooses a skill, and the instructions of its SKILL.md file are loaded. The model then writes the result](../../docs/images/05-what-is-a-skill/loading-dark.svg#gh-dark-mode-only)

**Figure 4.** How a skill is loaded. The model first sees only the descriptions (1), then asks for one skill (4).

</div>

1. **Descriptions**: at the start, the application gives the model the name and the description of each skill.
2. **Request**: we write "Write the report" and add our notes.
3. **Model**: it sees that the request matches `signal-report`, and asks for this skill.
4. **SKILL.md**: the application reads the file, and adds the instructions to the context.
5. **Result**: the model follows the instructions, and writes the report.

Here is an example of a session in [OpenCode](https://opencode.ai/docs/), with the skill `signal-report`. We write "Write the report of this measurement", and we add the notes. The model is
Qwen3.5 2B, a small model on our own computer.

<div align="center">

<img alt="An example of a session in OpenCode. We ask for the report of a measurement, with a file of notes. OpenCode loads the skill signal-report, then the model writes the report in three parts: Settings, Results and Problems" src="../../docs/images/05-what-is-a-skill/opencode-skill.png" width="720">

</div>

We did not name the skill. The model chose it from its description, and the line `Skill "signal-report"` shows when it is loaded. The report has the three
parts of the skill, in the right order: Settings, Results and Problems.

If the instructions mention another file, such as a template, the agent opens it only when it reaches this step.

Once loaded, the instructions usually stay in the context until the end of the conversation. A skill must therefore stay short.

### The role of the description

When the model chooses a skill, it has read only the description. The table compares two of them.

<table>
  <tr>
    <th align="left" width="560">Description</th>
    <th align="left" width="440">What happens</th>
  </tr>
  <tr>
    <td>“Helps with signals.”</td>
    <td>Too vague. The model does not know if it must use the skill to write a report, to filter a signal or to choose a sensor.</td>
  </tr>
  <tr>
    <td>“Writes the report of a measurement in the format of our team. Use when the user gives notes of a measurement, or asks for a
      report.”</td>
    <td>Precise. It says what the skill does, and when to use it.</td>
  </tr>
</table>

A good description contains the `words that people use`, such as "report" or "measurement".

> [!NOTE]
> The name matters too. Since version 0.176.0, the command-line version of Codex gives the model only the names by default, without the
> descriptions ([OpenAI](https://learn.chatgpt.com/docs/build-skills)). `signal-report` is therefore better than `team-helper`.

### Two ways to start a skill

A skill can start in two ways:

- **The model chooses it**: we write a normal request, and the model finds the right skill. We do not need to know that the skill 
  exists.
- **We call it by its name**: for example, we write `/signal-report` in Claude Code. The skill is then loaded, even if the 
  description is not precise.

Many agents let us block the first way. A person then decides when the skill starts. This is useful for a skill that programs a circuit 
board or deletes recordings.

### Prompt, project rules, skill and tool

The table shows the role of each element.

<table>
  <tr>
    <th align="left" width="220">Element</th>
    <th align="left" width="430">What it gives</th>
    <th align="left" width="350">Example</th>
  </tr>
  <tr>
    <td><b><a href="../03-prompt-engineering/README.md">Prompt</a></b></td>
    <td>A request, for one conversation</td>
    <td>“Write the report of this measurement.”</td>
  </tr>
  <tr>
    <td><b>Project rules</b></td>
    <td>Rules that are always true in a project</td>
    <td>“Give all frequencies in hertz.”</td>
  </tr>
  <tr>
    <td><b>Skill</b></td>
    <td>A method for a type of task</td>
    <td>Our format for reports</td>
  </tr>
  <tr>
    <td><b>Tool</b></td>
    <td>An action that the application can run</td>
    <td>Read a file, run a program</td>
  </tr>
</table>

The model does not receive them at the same time.

<div align="center">

![A timeline of one conversation. At the start: the full text of the project rules, and the names and descriptions of the tools and skills. When we write: the prompt. When needed: the instructions of one skill](../../docs/images/05-what-is-a-skill/when-they-arrive.svg#gh-light-mode-only)
![A timeline of one conversation. At the start: the full text of the project rules, and the names and descriptions of the tools and skills. When we write: the prompt. When needed: the instructions of one skill](../../docs/images/05-what-is-a-skill/when-they-arrive-dark.svg#gh-dark-mode-only)

**Figure 5.** When each text enters the context. Each column is a moment of the conversation.

</div>

1. **Project rules**: their full text is in each conversation.
2. **Tools**: the model sees their names, and usually their descriptions, from the start.
3. **Skills**: at the start, the model sees only their names and descriptions.
4. **Prompt**: it arrives when we write it.
5. **One skill**: its instructions arrive when the task needs them.

A tool gives the `ability` to act, and a skill gives the `method`.

> For example, a tool can read a file with the values of a signal. The skill says which values the report needs, and where to save it.

In Claude Code, the project rules are in the file `CLAUDE.md`, and many other agents use `AGENTS.md`. The lesson [What
is a harness?](../07-what-is-a-harness/README.md) shows how these elements form one system.

> [!TIP]
> **Go further**
>
> - [Optimizing skill descriptions](https://agentskills.io/skill-creation/optimizing-descriptions): how to write and test a description.
> - [Steering Claude Code, by Anthropic](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more): when to use rules,
>   skills and other elements.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How do you write a good skill?

A good skill covers one type of task, with clear steps and a way to check the result. We start from real work, then test the skill on 
real cases.

### When to write a skill

A skill is useful when these three conditions are true:

- **The task comes back**: we have already explained the same method several times.
- **The method is ours**: the model cannot guess it, because it depends on our team or our company.
- **The result can be checked**: we can say if it is good or not.

If the agent already does the task well alone, a skill adds text to the context and brings nothing.

> For example, "Explain this Verilog file" does not need a skill. "Write a testbench with the structure and the names of our team" can
> need one.

### Start from real work

The best source is a task that we have just done with the agent. Our corrections show what the model did not know.

1. Do the task once with the agent, and correct it until the result is good.
2. Write down each correction and each fact that we had to add.
3. Turn them into short instructions. The agent can write the first version.
4. Read this version, and remove what the model already knew.

> [!WARNING]
> Do not ask a model to write a skill without information about our work. The study above shows that such a skill can make the 
> results worse.

### Write clear instructions

A skill is read by a model, but the rules are the same as for a text written for a colleague:

- **One type of task**: two different tasks need two skills.
- **Numbered steps**: the agent knows the order, and forgets fewer steps.
- **One choice by default**: "Use this template" is clearer than a list of five templates.
- **An example of the result**: a model follows an example better than a long explanation.
- **A check at the end**: "Check that each value is in the notes" helps the agent to find its own errors.
- **Only what is useful**: the format recommends fewer than 500 lines. Longer documents go in other files.

The level of detail depends on the risk. If several solutions are good, give the goal and let the agent choose. If a mistake is serious, 
give the exact steps, or a script.

> For example, "Write a short summary" leaves some freedom. "Run `check-units.py`, and do not change its options" leaves none.

### Test the skill

The first version of a skill is rarely good, so we test it on real cases.

<div align="center">

![A loop of four steps: the skill gives instructions, the agent does a real task, it produces a result, and a person checks it. An arrow goes back to the skill, to correct it and test it again](../../docs/images/05-what-is-a-skill/test-loop.svg#gh-light-mode-only)
![A loop of four steps: the skill gives instructions, the agent does a real task, it produces a result, and a person checks it. An arrow goes back to the skill, to correct it and test it again](../../docs/images/05-what-is-a-skill/test-loop-dark.svg#gh-dark-mode-only)

**Figure 6.** The loop to test a skill. The arrow at the bottom starts a new version of the skill.

</div>

1. **Skill**: start with a short version.
2. **Agent**: give it a real task, in a `new conversation`. In the old one, the context already contains our explanations.
3. **Result**: do the same task without the skill too, and compare.
4. **Check**: find which instruction is missing, unclear or useless.

Two or three different cases are enough to start. We must also test the description: write some requests that must start the skill, and some 
similar requests that must not.

> For example, "Can you clean up my notes from this morning's measurement?" must start `signal-report`. "Which sensor do I need for the next
> measurement?" must not.

> [!TIP]
> **Go further**
>
> - [Best practices for skill creators](https://agentskills.io/skill-creation/best-practices): the advice of the standard, with good and bad
>   examples.
> - [Evaluating skill output quality](https://agentskills.io/skill-creation/evaluating-skills): a complete method to compare the results with and
>   without a skill.
> - [Agent Skills with Anthropic, by DeepLearning.AI](https://www.deeplearning.ai/courses/agent-skills-with-anthropic): a video course of about two
>   hours, for beginners.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## What are the limits of skills?

A skill guides the agent, but it does not control it. It can also become old, or come from a person who wants to cause harm.

### Instructions are not a guarantee

The model usually follows the instructions, but it can `forget a step`, or not load the skill at all.

For a rule that must never be broken, use a control `outside the model`: a permission, an automatic test, or the approval of a person.

> For example, "Never change the testbench" in a skill reduces the risk. If a permission blocks each change in the folder of the
> testbenches, the risk is much smaller.

### Old instructions

A skill does not update itself. If the method of the team changes, the agent continues to follow the old one, and its result still looks 
correct.

- Give each skill to one person, who is responsible for it.
- Change the skill as soon as the method changes.
- Test it again after a new version of the model, because some instructions may no longer be useful.
- Delete the skills that nobody uses.

### Skills from an unknown source

Many websites share skills that anyone can publish. A skill can contain programs, and the agent follows its instructions with 
our files and `our permissions`. Installing a skill is therefore like installing a program.

Two studies from 2026 looked at public skills:

- An automatic analysis of 31,132 skills found at least one `security weakness` in 26.1% of them. For 5.2% of the skills, they suggest a malicious 
  intent   ([Liu et al., 2026](https://arxiv.org/abs/2601.10338)).
- Snyk, a company that sells security tools, examined 3,984 skills. It confirmed 76 `malicious` ones, for example to steal passwords 
  ([Snyk, 2026](https://research.snyk.io/blog/agent-skills-threat-landscape/)).

Three checks reduce the risk:

1. Read the whole folder, including the scripts. If we do not understand a script, we do not use it.
2. Look for instructions that download a file, ask for a password, or send data to a website.
3. Give the agent only the permissions that the task needs.

> [!WARNING]
> A high number of downloads does not prove that a skill is safe. In a company, also ask which skills are allowed.

> [!TIP]
> **Go further**
>
> - [Exploring the threat landscape of agent skills, by Snyk](https://research.snyk.io/blog/agent-skills-threat-landscape/): real examples of malicious
>   skills, and how they work.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A skill is a folder with a `SKILL.md` file: a description, which says when to use it, and instructions, which say how to do the task.
- It gives an agent the method of our team. The results are more regular, and everyone can improve the method.
- The agent first sees only the names and descriptions. It loads the instructions when a task needs them.
- A good skill covers one type of task, comes from real work, and is tested on real cases.
- A skill guides the agent without any guarantee. Read a skill completely before you use it.

The next lesson, [What is context engineering?](../06-context-engineering/README.md), explains how to choose everything
that an agent reads.

## Sources

The links of the "Go further" notes were checked on 2026-12-28, and those of Verilator and Icarus Verilog on 2026-12-30.

- [Agent Skills specification](https://agentskills.io/specification), checked on 2026-12-28
- [Agent Skills overview](https://agentskills.io/home), checked on 2026-12-28
- [Best practices for skill creators, by Agent Skills](https://agentskills.io/skill-creation/best-practices), checked on 2026-12-28
- [Optimizing skill descriptions, by Agent Skills](https://agentskills.io/skill-creation/optimizing-descriptions), checked on 2026-12-28
- [Evaluating skill output quality, by Agent Skills](https://agentskills.io/skill-creation/evaluating-skills), checked on 2026-12-28
- [Equipping agents for the real world with Agent Skills, by Anthropic](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), checked on 2026-12-28
- [Skill authoring best practices, by Anthropic](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices), checked on 2026-12-28
- [Skills in Claude Code, by Anthropic](https://code.claude.com/docs/en/skills), checked on 2026-12-28
- [Extend Claude Code: rules, skills and tools, by Anthropic](https://code.claude.com/docs/en/features-overview), checked on 2026-12-28
- [Build skills, by OpenAI](https://learn.chatgpt.com/docs/build-skills), checked on 2026-12-28
- [Skills in Vibe, by Mistral AI](https://docs.mistral.ai/vibe/code/cli/skills), checked on 2026-12-28
- [Agent Skills, by OpenCode](https://opencode.ai/docs/skills), checked on 2026-12-28
- [AGENTS.md, the open format for project rules](https://agents.md/), checked on 2026-12-28
- [SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks](https://arxiv.org/abs/2602.12670), version of June 2026, checked on 2026-12-28
- [How Well Do Agentic Skills Work in the Wild](https://arxiv.org/pdf/2604.04323), checked on 2026-12-28
- [Agent Skills in the Wild, a study of security weaknesses](https://arxiv.org/abs/2601.10338), checked on 2026-12-28
- [Exploring the threat landscape of agent skills, by Snyk](https://research.snyk.io/blog/agent-skills-threat-landscape/), checked on 2026-12-28
