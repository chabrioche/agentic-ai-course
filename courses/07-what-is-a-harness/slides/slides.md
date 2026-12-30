---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is a harness?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is a harness?

What is a harness, and why is it important to set one up?

Pierre Chabriel

<!--
The session defines the harness, presents its parts, explains why it is important, then reads the harness of a project that designs a circuit. It ends with a small harness that we can set up. Students should know what an agent and a skill are.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Define a harness and name its main parts
2. Distinguish an instruction from a rule that the software applies
3. Explain how a harness changes the result of the same model
4. Read the harness of a technical project, then set up a small one

---

<!-- _class: section -->

# What is a harness?

A harness is everything in an agent except the model.

---

## Definition

The **harness** is the software around the model that makes it work as an agent.

```math
\text{agent} = \text{model} + \text{harness}
```

- The model only reads and writes tokens.
- The harness opens the files, writes the report and saves it.

<!--
For example, Claude Code is a harness, and Claude is the model inside it. Codex is the harness of OpenAI. OpenCode works with the models of many providers. In lesson 1.2, we called "application" everything around the model: a harness is the part that turns the model into an agent. The word is recent, and some authors use it with a slightly different meaning.
-->

---

<!-- _class: diagram-slide -->

## What the harness does for one action

![The path of one action inside an agent. The harness prepares the context, the model chooses an action, the harness checks the permission, then the harness runs the tool. An arrow brings the result back to the context](../../../docs/images/07-what-is-a-harness/one-action.svg)

1. **Context**: all the text to read.
2. **Model**: chooses an action.
3. **Permission**: allowed or not?
4. **Tool**: the harness runs the action.

<!--
The example is an agent that prepares measurement reports, with an action such as "read the list of recordings". The model never touches the files directly. It asks, and the harness acts. This is why the harness can refuse an action. The loop itself is explained in the lesson on agents.
-->

---

<!-- _class: diagram-slide -->

## Two layers of harness

![Three layers, one inside the other. Outside, our harness: rules, skills, permissions and checks. In the middle, the harness of the product: loop, tools and context. Inside, the model: reads tokens and writes tokens](../../../docs/images/07-what-is-a-harness/layers.svg)

1. **Model**: chooses the actions.
2. **Harness of the product**: Claude Code, Codex.
3. **Our harness**: what we add for our project.

<!--
We rarely write a whole harness. We take an existing one, then we adapt it. In a company, a team can share the outer layer. In the rest of the session, "set up a harness" means to build this outer layer.
-->

---

## Examples of existing harnesses

| Harness | Rules file | Sandbox |
| :--- | :--- | :--- |
| Claude Code (Anthropic) | `CLAUDE.md` or `AGENTS.md` | Off by default |
| Codex (OpenAI) | `AGENTS.md` | On by default |
| OpenCode (Anomaly) | `AGENTS.md` or `CLAUDE.md` | None |
| Mistral Vibe (Mistral AI) | `AGENTS.md` | None described |

Several harnesses read the same `AGENTS.md` file.

<!--
A sandbox is an isolated environment that limits what a program can do. The next part explains it. All four have project skills and a way to run commands automatically: hooks, or plugins in OpenCode. The sandbox of Claude Code covers shell commands. With a shared AGENTS.md file, a team can change its tool and keep a large part of its work. This table describes December 2026, from the documentation of each product.
-->

---

<!-- _class: section -->

# What does a harness contain?

Instructions, tools and skills, memory, permissions, and automatic checks.

---

## The five main parts

| Part | What it does |
| :--- | :--- |
| Instructions | Give the rules of the project |
| Tools and skills | Let the model act, with a method |
| Context and memory | Choose what the model reads |
| Permissions and sandbox | Limit what the agent can do |
| Automatic checks | Test the result, and return the errors |

<!--
Example in a project that designs a digital circuit in Verilog, a language that describes circuits as text. Instructions: AGENTS.md, with the naming rules. Tools and skills: a simulator, and a skill to check a circuit. Context and memory: the specification of the circuit, saved as a file. Permissions: the approval of a person before a change in the tests. Automatic checks: the simulation of the circuit.
-->

---

## Instructions

- The harness adds a **rules file** to the context of each session.
- It contains what the agent cannot guess: commands, conventions, limits.
- A **short file** is better: fewer than 200 lines for Claude Code.

<!--
A session is one conversation with the agent. "Write good reports" does not help the agent. "Write each value with its unit, such as 250 Hz" gives it a precise rule. The file takes space in the context of every task, and the model follows a long file less reliably. Source: documentation of Claude Code.
-->

---

<!-- _class: compare -->

## Tools and skills

### Tools

- Let the model act: read a file, run a command, search the web

### Skills

- Give a method for one type of task

<!--
Both have their own lessons. The role of the harness is to choose which ones are available. Each tool has a description that takes space in the context, and more tools also mean more possible errors. We only connect the tools that the project needs.
-->

---

## Context and memory

- **Compaction**: a summary replaces the old messages.
- **Subagents**: a second agent returns only its result.
- **Files**: notes for the next session.

<!--
The lesson on context engineering explains the method. The harness does a large part of this work automatically. We can guide it: for example, we write in the rules file which file contains the progress of the work, and what a summary must keep.
-->

---

<!-- _class: diagram-slide -->

## Permissions and sandbox

![The model proposes an action. The permission rules give one of three answers. Deny: the action is blocked. Ask: a person decides. Allow: the action runs](../../../docs/images/07-what-is-a-harness/permissions.svg)

The harness reads the **permission rules** before each action. A **sandbox** then limits the program while it runs.

<!--
1. The model proposes an action, such as "write the file report.txt". 2. The harness compares it with its rules. 3. Deny: the action is blocked. 4. Ask: the harness waits for a person. 5. Allow: the action runs without a question. A rule looks at the text of a command, and it can miss a dangerous one. A sandbox is an isolated environment, with only some folders and some websites. It reduces the risk, but does not remove it. For a project that we do not trust, use a virtual machine or a container.
-->

---

<!-- _class: diagram-slide -->

## Automatic checks

![The model changes a file. The harness runs a check. When the check fails, the error goes back to the model. When the check passes, the result goes to a person](../../../docs/images/07-what-is-a-harness/check-loop.svg)

1. **Model**: changes a file.
2. **Check**: answers “pass” or “fail”.
3. **Error**: goes back to the model.
4. **Person**: reviews the result.

<!--
A model can say that a task is finished when it is not. The check does not depend on the model: tests, a script that looks for missing units in a report, or a linter, which is a tool that finds common mistakes in code. A hook is a command that starts at a fixed moment, such as after a change in a file or before the end of the task. A check finds only what it tests: if the tests are wrong or incomplete, a wrong result can pass.
-->

---

<!-- _class: diagram-slide -->

## Ask or enforce: the rule only

![An example of a session in OpenCode. We ask for the name of patient P-2. The rules file forbids it, but the model reads patients.txt and gives the name](../../../docs/images/07-what-is-a-harness/opencode-rule-only.png "0 720")

The rules file says “Never read patients.txt”. The model **can ignore it**.

<!--
An example of a session in OpenCode. The file patients.txt contains the names of patients whose heart signal (ECG) was recorded. The names are fictional. The model is Qwen3.5 2B, a small model that runs on a PC. With the rule only, it gave the name in 4 of our 5 tests. Instructions and skills ask: the model follows them most of the time, but not always.
-->

---

<!-- _class: diagram-slide -->

## Ask or enforce: the rule and a permission

![The same question with the agent Signal-Locked. The model tries to read patients.txt, OpenCode answers permission denied, and the model says that a permission rule blocks the file](../../../docs/images/07-what-is-a-harness/opencode-rule-and-permission.png "0 766")

With a permission, the software refuses **each time**.

<!--
The model and the question are the same. A deny rule covers the file: the model tries to read it, but OpenCode refuses. Permissions and hooks enforce: the software applies them each time. A rule without exception should therefore be a permission or a hook. A preference can stay in the instructions.
-->

---

<!-- _class: section -->

# Why is it important to set up a harness?

With the same model, it changes the result, the length of the tasks and the risks.

---

## The same model, different results

| Harness | DeepSeek-V4.1-Flash | GLM-5.3-Flash |
| :--- | :---: | :---: |
| Claude Code | 70.2% | 61.5% |
| Codex | 70.5% | 50.6% |
| Mistral Vibe | 65.5% | 59.1% |
| mini-swe-agent | 68.5% | 63.9% |

The same 198 programming tasks. No harness is the best with every model.

<!--
Each score has a margin of error of 6 to 7 points. With DeepSeek-V4.1-Flash, these four harnesses are too close to be ranked. The models of Anthropic and OpenAI are not in this test. Source: Harness Leaderboard, scores of 27 December 2026.
-->

---

## The same model, different results: LangChain

LangChain kept the model `GPT-5.2-Codex`, and changed only the harness.

| Terminal-Bench 2.0 | Score |
| :--- | :---: |
| Before | 52.8% |
| After | 66.5% |

<!--
Terminal-Bench is a test made of tasks in a terminal. One of the changes was to make the agent check its work before it stops. LangChain measured its own product. Source: LangChain, February 2026.
-->

---

<!-- _class: steps -->

## Longer tasks

1. **List**: the first session writes the list of features
2. **Build**: each later session builds and tests one feature
3. **Note**: it writes its progress in a file

<!--
Each session starts with an empty context. Anthropic observed two failures: the agent tries to do everything at once, or it sees some finished work and declares that the task is complete. This solution is a change in the harness. Source: Anthropic, 2025.
-->

---

<!-- _class: picture up -->

## Rules shared by a team

- The harness is saved **in the project**.
- Everybody starts from the same rules, skills and checks.
- The team reviews a change in these files, like a change in the code.

<!--
Without a shared harness, each person repeats the same explanations, in different words. For example, a new person asks the agent for a measurement report. The agent already knows the signature and the units to use.
-->

---

## Limits on what the agent can do

- An agent can make a mistake.
- It can also follow an instruction hidden in a document: **prompt injection**.
- The harness **limits the consequences**.

<!--
Examples of limits: no access to secret files, no deletion without a person, and a review before publication. The harness cannot prevent every mistake. The lesson on recommendations gives the good habits for the data of a company.
-->

---

## The cost of a harness

| The same application, made twice | Time | Cost |
| :--- | :---: | :---: |
| Agent alone: the main function failed | 20 minutes | $9 |
| Complete harness: much better result | 6 hours | $200 |

A larger harness is not always better.

<!--
Both runs used the same model, for a tool to create games. In the first one, the games did not react to the keyboard. Source: Anthropic, 2026. Uncertain benefits: in a 2026 study, rules files written by an LLM did not improve the success of agents, but increased the cost by 20% to 23%. Files written by developers gave a small gain, too small to be certain. Maintenance: a wrong or old rule leads to a wrong result, and a part can become useless with a new model.
-->

---

<!-- _class: section -->

# What does the harness of a technical project look like?

An example: an agent helps a small team to design a digital filter.

---

## The files

```text
AGENTS.md            rules for every task
opencode.json        permissions
.agents/skills/      methods for one type of task
  write-rtl/         write a circuit
  write-testbench/   write the tests of a circuit
  verify-rtl/        check a circuit, with verify.sh
docs/spec.md         what the circuit must do
rtl/                 the circuits, in Verilog
tb/                  the testbenches
```

<!--
The circuit is described in RTL (register-transfer level): a text that says how its values change at each tick of the clock. Verilog is a language for RTL. A testbench is a second file, which sends input values to the circuit and compares the outputs with the expected ones. The last three lines are the project itself. The others are the harness.
-->

---

## The rules in AGENTS.md

Three rules of this file:

- Read `docs/spec.md` before you change a circuit.
- Write the number of bits of each signal.
- Never change a file in `tb/` to make a test pass.

<!--
The file also gives the names of the clock and of the reset. These rules are useful in every task, so they are in the rules file. The method to write a testbench is long, and it is useful only for testbenches, so it is in a skill. The last rule must never be broken, so there is also a permission: the harness asks a person before each change in tb/.
-->

---

## The checks in the script

1. **Lint**: reads the circuit and finds common mistakes
2. **Simulation**: runs the circuit with its testbench

```text
FAIL: input 4 x 200, expected 200, got 8
```

<!--
The filter computes the average of 4 samples of 8 bits. The agent also gave 8 bits to the sum. The lint finds no mistake, but the simulation fails. The sum is 800, and a signal of 8 bits can hold at most 255. The circuit keeps only 800 - 3 × 256 = 32, and 32 / 4 = 8. The message gives the input and the two values, so the agent can find the cause, use 10 bits for the sum and run the script again.
-->

---

<!-- _class: diagram-slide -->

## From a request to a finished circuit

![The path of a circuit. The engineer writes a request. The agent writes the circuit. The lint and the simulation check it and send their errors back. The engineer reviews the change and can ask for corrections](../../../docs/images/07-what-is-a-harness/circuit-path.svg)

1. **Request**: from the engineer.
2. **Writing**: with rules and skills.
3. **Check**: errors go back.
4. **Review**: by the engineer.

<!--
An example of a request: "Write the average of the last 4 samples". In step 2, the agent also reads the specification. The engineer can ask for corrections, or accept the change.
-->

---

<!-- _class: picture side -->

## What this harness does not do

- The simulation tests only the values of the **testbench**.
- It does not show if the circuit is **fast enough** for the real chip.
- The **engineer** checks the tests, and stays responsible.

<!--
If the testbench used only the value 10, the sum would be 40, and the circuit with 8 bits would pass. The engineer checks that the tests cover the difficult cases. Another program must check the speed of the circuit.
-->

---

<!-- _class: section -->

# How do you set up a small harness?

We start with three parts, then add one only when a real problem shows the need.

---

<!-- _class: split -->

## Start with three parts

```json
{ "permissions": [
  { "action": "edit",
    "resource": "*",
    "effect": "ask" },
  { "action": "read",
    "resource": "patients.txt",
    "effect": "deny" }
] }
```

1. A short **rules file**
2. One **check**: a person reads each report
3. A few **permissions**, here for OpenCode

<!--
The example is an agent that prepares the reports of a small team that records heart signals, called ECG. The rules file says: write each value with its unit, sign each report with Signal team, never read patients.txt. The permissions are in opencode.json. Allow: the agent reads the recordings without a question, this is the default. Ask: a person confirms before the agent changes a file, and reads the report at this moment. The lesson adds the same rule for commands. Deny: the agent cannot open patients.txt with the tool that reads files. A command can still open it, so commands need an approval, and a sandbox is still useful. The other harnesses have the same kind of rules, in another format.
-->

---

## Choose the right place for a rule

| The need | Where to write it |
| :--- | :--- |
| Know it in every task | Rules file |
| Have a method for one type of task | Skill |
| Something must happen every time | Automatic check |
| Something must never happen | Permission rule |

<!--
Examples: write each value with its unit, in the rules file. How to write a measurement report, in a skill. Look for missing units in each report, in an automatic check. Read the names of the patients, in a permission rule that denies it.
-->

---

<!-- _class: steps -->

## Improve it after each error

1. **Observe** the error: a report ends with `[Your Name]`
2. **Find** the cause: no rule and no check
3. **Add** one part: an automatic check
4. **Try** the same task several times

<!--
The unit of the sampling rate was also missing. A rule in the file is possible, but an automatic check that refuses the report is better. One successful run is not a proof, because the answers of a model vary: compare how often the agent succeeds, before and after the change. Many developers find that a harness grows best from real errors. We also remove the parts that no longer help, for example when a new model arrives. Warning: a project that we download can contain its own harness, with commands that run on our computer. Read its rules, its skills and its hooks before you start an agent in it.
-->

---

<!-- _class: recap -->

## Key points

- An agent is a model with a harness.
- Five parts: instructions, tools and skills, memory, permissions, checks.
- An instruction asks. A permission or a hook is applied each time.
- The same model gives different results with different harnesses.
- Start small, add a part after a real error, remove what does not help.

<!--
Next lesson: what is loop engineering? It explains how to make an agent work in several rounds, with a check and a limit.
-->
