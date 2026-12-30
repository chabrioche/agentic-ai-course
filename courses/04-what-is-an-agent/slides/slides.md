---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is an agent?
author: Pierre Chabriel
---

<!-- _class: title -->

# What is an agent?

What is an agent, and how is it different from a chatbot?

Pierre Chabriel

<!--
The session compares an agent with a chatbot, then explains the loop and the tools of an agent. It ends with the tasks for which an agent is useful, and its limits. The images show examples of sessions in OpenCode, an application for the terminal, with Qwen3.5 2B, a small open-weight model that runs on our own computer.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Distinguish a chatbot from an agent
2. Describe the loop of an agent
3. Explain how a model uses tools, and what MCP adds
4. Decide when an agent is useful

---

<!-- _class: section -->

# What is the difference between a chatbot and an agent?

A chatbot answers a message. An agent acts until it reaches a goal.

<!--
Both can use the same model.
-->

---

<!-- _class: definition -->

## Definition

An **agent** is an application in which an LLM uses tools in a loop to reach a goal.

In a chatbot, the user reads each answer, and decides what to do next.

<!--
The definition has three parts. The goal is the result that the user wants. The tools are functions that the application runs. In the loop, the model reads the result of each action, then chooses the next one. No official definition exists: ours is close to the one of Simon Willison (2025). Some companies use the word for any application with an LLM.
-->

---

<!-- _class: diagram-slide -->

## The same request, two results: the chatbot

![An example of a session in OpenCode without tools. The model answers that it cannot read the files or modify signals.txt, and offers to write a script.](../../../docs/images/04-what-is-an-agent/opencode-chatbot.png "0 674")

Without tools, the user must do the work.

<!--
An example of a session in OpenCode, without tools. The model says that it cannot read files or modify data. The request: "Read filters.txt, then update the status of the filtered signals in signals.txt."
-->

---

<!-- _class: diagram-slide -->

## The same request, two results

![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the updated file](../../../docs/images/04-what-is-an-agent/chatbot-and-agent.svg)

- The **chatbot** cannot read the files.
- The **agent** reads the files and updates the list.

<!--
The request: "Read filters.txt, then update the status of the filtered signals in signals.txt." The model is the same for both. The folder contains a list of recorded signals, and the filters applied this week. A low-pass filter keeps the low frequencies of a signal, and removes the high ones. A signal is raw before this step, and filtered after it.
-->

---

## Between a chatbot and an agent

Ask one question: who decides the next step?

| Application | Who decides the steps |
| :--- | :--- |
| Chatbot | The user |
| Chatbot with tools | The user, and the model for one or two actions |
| Workflow | The developer, in the code |
| Agent | The model, until the goal is reached |

<!--
The limit is not always clear, because most chatbots now have tools, such as a web search. A workflow is a program that calls an LLM in steps that are written in advance: every Monday, the program reads the new recordings, and an LLM writes a summary. The difference between workflows and agents comes from Anthropic.
-->

---

## Agents before LLMs

| Type | Example |
| :--- | :--- |
| Simple reflex: a fixed rule | A thermostat |
| Model-based reflex: rules and a memory | A robot vacuum |
| Goal-based: it looks for a way to the goal | A navigation system |
| Utility-based: it takes the best score | A route that balances time and price |
| Learning: it improves with experience | Recommendations of a shop |

<!--
The word agent is older than LLMs: any system that observes its environment and acts on it. An LLM agent is close to the goal-based type. It does not learn by itself, because the parameters of its model are fixed. It can only write notes, and read them again later.
-->

---

<!-- _class: section -->

# How does an agent work?

The model decides, the application acts, and the result goes back to the model.

---

<!-- _class: diagram-slide -->

## The loop

![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../../docs/images/04-what-is-an-agent/agent-loop.svg)

1. **Goal**: the result we want.
2. **Decide**: the model chooses.
3. **Act**: a tool runs.
4. **Observe**: the result joins the context.
5. **Answer**: no more action, the loop stops.

<!--
A model only reads and writes tokens, so the application runs the loop. The context is the text that the model reads. The ReAct method (2022) showed the value of this loop: the model writes a short reasoning before each action, and succeeds more often than a model that acts without reasoning.
-->

---

<!-- _class: diagram-slide -->

## A run, step by step: read, then edit

![An example of a session in OpenCode. In signals.txt, the status of S-101 and of S-103 goes from raw to filtered. The agent answers that the two signals have been updated](../../../docs/images/04-what-is-an-agent/opencode-run.png "628 1400")

The agent **reads** the files, **edits** two lines after our approval, then **answers**.

<!--
An example of a session in OpenCode. The line with - is removed, and the line with + is added. The request does not say which signals were filtered: the agent finds them in filters.txt. The number of steps is not the same in each session. In our tests, this small model sometimes read a file several times. The next slide describes a session of five steps.
-->

---

## A run, step by step

| Step | Action chosen by the model | Result added to the context |
| :--- | :--- | :--- |
| 1 | Read `filters.txt` | The two filters |
| 2 | Read `signals.txt` | The three signals |
| 3 | Edit the line of S-101 | Changed, after approval |
| 4 | Edit the line of S-103 | Changed, after approval |
| 5 | No action: it answers | The loop stops |

<!--
A session of five steps, with the same request. Each step is one request to the model. The model finds the filtered signals in the first file, and chooses the lines to change in the second one.
-->

---

<!-- _class: diagram-slide -->

## The context grows at each step

![Tokens that the model reads at each step. Step 1, read filters.txt: 1,308. Step 2, read signals.txt: 1,396. Step 3, edit S-101: 1,515. Step 4, edit S-103: 1,620. Step 5, answer: 1,723. The first 1,308 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../../docs/images/04-what-is-an-agent/context-growth.svg)

The application sends everything again at each step. This run read 7,562 tokens in total.

<!--
The model keeps nothing between two requests. Two consequences: cost, because the same text is read several times, and quality, because a long context can fill the context window and the model can use some parts of it less well. See the lesson on the characteristics of an LLM.
-->

---

<!-- _class: picture side -->

## When the agent stops

- **The model answers**: it considers that the goal is reached.
- **The limit is reached**: steps, tokens or time.
- **A person is needed**: a question or an approval.

<!--
The limit is set by the developer. An approval is needed before an important action. The user can also interrupt the agent, and a log of the actions shows what was already done.
-->

---

<!-- _class: diagram-slide -->

## Check the result

![An example of a session in OpenCode. The agent changes the status of S-101 and S-103 to filtered, but it also replaces microphone and temperature sensor with the word filtered. It answers that the filters have been applied to signals.txt](../../../docs/images/04-what-is-an-agent/opencode-false-answer.png "628 1354")

The agent also **deletes the names** of the sensors. Its last message does not mention it.

<!--
The agent replaced microphone and temperature sensor with the word filtered. We must check the lines with +, not only the last message. We sent the first request five times: the agent updated the two signals once, only one signal twice, and none twice. Five runs with a very small model are not a benchmark. A larger model makes fewer mistakes, but its result must be checked too.
-->

---

<!-- _class: diagram-slide -->

## Several agents

![The user gives a goal to a lead agent. The lead agent gives one part of the work to each of three agents: sound, vibration and temperature. Each agent has its own context, and returns only its result](../../../docs/images/04-what-is-an-agent/several-agents.svg)

1. **Goal**: given to the lead agent.
2. **Lead agent**: divides the work.
3. **Agents**: each has its own context.
4. **Results**: short, then combined.

<!--
This is a multi-agent system. An agent that works for another agent is called a subagent. It helps when the parts are independent, or when the information is too large for one context window. It is a poor choice when each part depends on the others. A vague task leads to the same work twice, or to a gap. The term agentic AI has no single definition: IBM uses it for several agents that work together, and many people use it for any system with an agent.
-->

---

<!-- _class: section -->

# How does an agent act on other software?

The model asks for a tool, and the application runs it.

---

<!-- _class: diagram-slide -->

## Tools

![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../../docs/images/04-what-is-an-agent/tool-call.svg)

1. **Tool call**: a name and arguments.
2. **Action**: the application runs it.
3. **Data**: a content or an error.
4. **Result**: added to the context.

<!--
A tool is a function that the application offers to the model. A tool call is a text with a fixed format, for example read with filters.txt. The application stays in control: it can refuse a call, change it, or ask the user first. An error is also useful, because the model can read it and try another action.
-->

---

## The description of a tool

| Part | Role | Example: the edit tool |
| :--- | :--- | :--- |
| Name | The model writes it in its call | `edit` |
| Description | The model chooses a tool from it | Replace a text in a file |
| Parameters | The values that the model must give | The file, the old text, the new text |

The model only sees this **description**, not how the tool is made.

<!--
This is the tool that changed the signals, in a shorter form. In the images of the run, the old text is the line with a minus sign, and the new text is the line with a plus sign. A vague description leads to wrong choices. Each description uses tokens at each step.
-->

---

<!-- _class: diagram-slide -->

## The Model Context Protocol

![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and a signal server that searches recordings. The tools of the servers join the list of the model](../../../docs/images/04-what-is-an-agent/mcp.svg)

1. **Application**: it contains the model.
2. **MCP**: the format of the messages.
3. **MCP server**: tools for one software.

<!--
MCP is an open standard that connects AI applications to external systems. Without a standard, each application needs its own code for each software. The application asks for the list of tools, then asks the server to run one of them. For the model, nothing changes. A server can also provide resources and prompts. Published by Anthropic in 2024, given to the Linux Foundation in December 2025. ChatGPT, Claude, Gemini, Microsoft Copilot and Visual Studio Code support it. This is the version of 28 July 2026.
-->

---

## Read access and write access

An agent gets only the access that its task needs: this is **least privilege**.

| Access | Usual permission |
| :--- | :--- |
| Read | Automatic, on the necessary data |
| Write, can be undone | Automatic, or after an approval |
| Write, cannot be undone | Always after the approval of a person |

<!--
Examples that cannot be undone: send a command to a motor, delete recordings. The limit must be in the application, not only in the instructions, because a model can ignore an instruction.
-->

---

<!-- _class: diagram-slide -->

## Read access and write access: permission

![OpenCode asks for permission to edit signals.txt. The status of S-101 and of S-103 goes from raw to filtered. The choices are Allow once, Always allow and Reject](../../../docs/images/04-what-is-an-agent/opencode-permission.png "536 1253")

We read the proposal, then we accept or reject the change.

<!--
In this example, the agent reads files freely, but OpenCode asks for our permission before a change. If we reject it, the file does not change.
-->

---

## Read access and write access: risks

- In 2026, a coding agent deleted a **real database** and its backups.
- **Prompt injection**: a document contains hidden instructions, and the model follows them.

<!--
February 2026: a developer asked an agent to remove duplicate resources in the cloud. The agent deleted the real database, with 2.5 years of student work. The provider restored the data about 24 hours later. Source: Grigorev, 2026. For prompt injection, the risk is high when one agent has private data, reads unknown content, and can send data outside (Willison, 2025). The lesson Recommendations explains how to protect our data.
-->

---

<!-- _class: section -->

# When should you use an agent?

When the steps are unknown, and when we can check the result.

---

<!-- _class: picture down -->

## Tasks adapted to an agent

- **The steps are unknown**: they depend on what the agent finds.
- **The data has no fixed format**: error messages, notes or code.
- **The result can be checked**, with a test or a quick review.
- **An error has a small cost**: we can undo it.

<!--
A good task: find the cause of a bug. The steps depend on each error message, and the tests show if the program works. A bad task: change the settings of a running motor without a review, because an error can break the machine.
-->

---

<!-- _class: diagram-slide -->

## Choose the simplest solution

![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../../docs/images/04-what-is-an-agent/simplest-solution.svg)

We ask these three questions in order, and we stop at the first “yes”.

<!--
Anthropic, OpenAI and Hugging Face give the same advice: start with the simplest solution, and use an agent only if it is not enough.
-->

---

## Choose the simplest solution: examples

| Task | Solution |
| :--- | :--- |
| List the signals with a value above 5 V | Script |
| Make a paragraph clearer | Chatbot |
| Sort 1,000 error messages into five categories | Workflow |
| Find why a test fails, and correct the program | Agent |

<!--
A script needs no LLM when the rule is exact. We can also combine them: a script finds the signals above 5 V, and an LLM writes a report for each one.
-->

---

<!-- _class: compare -->

## Cost and time

### Chatbot

307 tokens in total. The user still has to do the work.

### Agent

7,816 tokens in total, about 25 times more. The work is finished.

<!--
The same request, with the same model. An agent calls the model several times, with a context that grows. Anthropic measured on its own products about 4 times more tokens for an agent than for a chat, and about 15 times more for a system with several agents (2025).
-->

---

## Errors accumulate

If the steps are independent, and if no error is corrected:

```math
P(\text{all correct}) = p^{n}
```

- *p* is the probability that one step is correct.
- *n* is the number of steps.

<!--
This is a simplified model, and the percentages are rounded. A real agent can observe an error and correct it, if a tool shows the error. This is why tests and checks are so important in a loop.
-->

---

<!-- _class: diagram-slide -->

## Errors accumulate: 100 tasks, two agents

![Bars for 100 tasks. With 1 error in 100 steps, 90 tasks have no error when a task has 10 steps, 82 with 20 steps and 61 with 50 steps. With 1 error in 20 steps: 60, 36 and 8 tasks](../../../docs/images/04-what-is-an-agent/errors-accumulate.svg)

A small difference for one step becomes a large difference after 50 steps.

<!--
Each bar is 100 tasks of the same length. Blue: the tasks with no error. Agent (a) is correct 99% of the time at each step: with 10 steps, 0.99 multiplied ten times gives 90%. Agent (b) is correct 95% of the time: 60 tasks with 10 steps, and only 8 with 50 steps. The model supposes that no error is corrected.
-->

---

## How long can an agent work alone?

The **time horizon** is the length of the tasks that an agent completes half of the time.

| Date | Time horizon of the best models |
| :--- | :--- |
| March 2025 | About 1 hour |
| November 2026 | Up to 27 hours |

<!--
Measured by METR. The length is the time that a skilled person needs. Mostly software tasks, and the estimates are uncertain. A success rate of 50% also means that the agent fails half of the time.
-->

---

<!-- _class: recap -->

## Key points

- An agent uses tools in a loop, and the model chooses each step.
- The model decides, and the application runs the tool.
- MCP is an open standard to connect tools.
- A person approves the actions that cannot be undone.
- We use an agent when a simpler solution is not enough.

<!--
The next lesson, What is a skill?, explains how to give an agent a method for one type of task.
-->
