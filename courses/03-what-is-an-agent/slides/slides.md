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
The session compares an agent with a chatbot, then explains the loop and the tools of an agent. It ends with the tasks for which an agent is useful, and its limits. The examples come from a small agent in Python, in the code folder of the lesson.
-->

---

<!-- _class: picture books -->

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

## The same request, two results

![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the file reminders.txt](../../../docs/images/03-what-is-an-agent/chatbot-and-agent.svg)

- The **chatbot** cannot read the files.
- The **agent** finds the files and writes the reminders.

<!--
The request: "Find the unpaid invoices that are more than 30 days late, and write one short reminder for each customer in reminders.txt." Same model for both: Qwen3.5 4B, a small open-weight model on our own computer. The request does not name the files. The agent also reads a note: Norda Textiles disputes invoice F-103, do not send a reminder. It leaves this customer out. The user did not mention this note in the request.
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
The limit is not always clear, because most chatbots now have tools, such as a web search. A workflow is a program that calls an LLM in steps that are written in advance: every Monday, the program reads the invoices, and an LLM writes each reminder. The difference between workflows and agents comes from Anthropic.
-->

---

<!-- _class: section -->

# How does an agent work?

The model decides, the application acts, and the result goes back to the model.

---

<!-- _class: diagram-slide -->

## The loop

![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../../docs/images/03-what-is-an-agent/agent-loop.svg)

1. **Goal**: the result we want.
2. **Decide**: the model chooses.
3. **Act**: a tool runs.
4. **Observe**: the result joins the context.
5. **Answer**: no more action, the loop stops.

<!--
A model only reads and writes tokens, so the application runs the loop. The context is the text that the model reads. The ReAct method (2022) showed the value of this loop: the model writes a short reasoning before each action, and succeeds more often than a model that acts without reasoning.
-->

---

## A real run, step by step

| Step | Action chosen by the model | Result added to the context |
| :--- | :--- | :--- |
| 1 | List the files | Two names |
| 2 | Read `invoices.csv` | The five invoices |
| 3 | No action: it answers | No file: the program asks again |
| 4 | Write `reminders.txt` | Refused: read `notes.txt` first |
| 5 | Read `notes.txt` | The note about the dispute |
| 6 | Write `reminders.txt` | Written, after approval |
| 7 | No action: it answers | The loop stops |

<!--
Each step is one request to the model. The plan is not written in the program: the model chooses each action. Two of its choices were wrong: it stopped at step 3 without a file, and it tried to write at step 4 without the notes. The program noticed these errors, and the model corrected them.
-->

---

<!-- _class: diagram-slide -->

## The context grows at each step

![Tokens that the model reads at each step. Step 1, list the files: 464. Step 2, read invoices.csv: 496. Step 3, answer without a file: 647. Step 4, write, refused: 795. Step 5, read notes.txt: 911. Step 6, write reminders.txt: 977. Step 7, answer: 1,144. The first 464 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../../docs/images/03-what-is-an-agent/context-growth.svg)

The application sends everything again at each step. This run read 5,434 tokens in total.

<!--
The model keeps nothing between two requests. Two consequences: cost, because the same text is read several times, and quality, because a long context can fill the context window and the model can use some parts of it less well. See the lesson on the characteristics of an LLM. Compaction replaces the oldest steps with a summary.
-->

---

<!-- _class: picture question -->

## When the agent stops

- **The model answers**: it considers that the goal is reached.
- **The limit is reached**: steps, tokens or time.
- **A person is needed**: a question or an approval.

<!--
Our agent stops after 10 steps. "The model considers that the goal is reached" does not mean that the goal is reached. We must check the result itself, and not only the last message.
-->

---

## The same loop, with and without checks

The program can check the work of the agent: every file was read, and the result exists.

| Program | Correct runs | Runs that read the notes |
| :--- | :---: | :---: |
| With the two checks | 4 of 5 | 5 of 5 |
| Without the checks | 0 of 5 | 2 of 5 |

<!--
Without the checks, the agent opened the notes in two runs only, and made another error in each of them. In two other runs, it stopped without writing the file. In one run, it wrote the name of the wrong customer, which our checks do not detect. With the checks, one run reached the limit of 10 steps, so it was not finished. The model and the loop are the same in the two tests, so the quality of an agent also depends on the program around it. Lesson 5 explains this part. Five runs of one task are not a benchmark. A larger model can succeed without these checks, but its result must be checked too.
-->

---

<!-- _class: section -->

# How does an agent act on other software?

The model asks for a tool, and the application runs it.

---

<!-- _class: diagram-slide -->

## Tools

![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../../docs/images/03-what-is-an-agent/tool-call.svg)

1. **Tool call**: a name and arguments.
2. **Action**: the application runs it.
3. **Data**: a content or an error.
4. **Result**: added to the context.

<!--
A tool is a function that the application offers to the model. A tool call is a text with a fixed format, for example read_file with notes.txt. The application stays in control: it can refuse a call, change it, or ask the user first. An error is also useful, because the model can read it and try another action.
-->

---

## The description of a tool

```json
{
  "name": "read_file",
  "description": "Read a text file of the folder.",
  "parameters": {
    "type": "object",
    "properties": {"name": {"type": "string"}},
    "required": ["name"]
  }
}
```

The model never sees the code of the tool. It chooses a tool from its **description**.

<!--
The name is what the model writes in its call. The description says what the tool does, and when to use it. The parameters are the arguments, with their type. A vague description leads to wrong choices. Each description uses tokens at each step.
-->

---

## The loop in code

```python
for step in range(MAX_STEPS):
    message = call_model(messages, DESCRIPTIONS)
    messages.append(message)
    if not message.get("tool_calls"):
        return message["content"]
    for call in message["tool_calls"]:
        result = run_tool(call)
        messages.append({"role": "tool",
            "tool_name": call["function"]["name"],
            "content": result})
```

The variable `messages` is the context.

<!--
Each turn of the loop adds the message of the model, then the result of each tool. The full program is in the code folder of the lesson: about 130 lines, with three tools.
-->

---

<!-- _class: diagram-slide -->

## The Model Context Protocol

![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and an invoice server that searches invoices. The tools of the servers join the list of the model](../../../docs/images/03-what-is-an-agent/mcp.svg)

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
Examples that cannot be undone: send an email, pay an invoice, delete data. The limit must be in the application, not only in the instructions, because a model can ignore an instruction.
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

<!-- _class: picture books -->

## Tasks adapted to an agent

- **The steps are unknown**: they depend on what the agent finds.
- **The data has no fixed format**: emails, notes or code.
- **The result can be checked**, with a test or a quick review.
- **An error has a small cost**: we can undo it.

<!--
A good task: find the cause of a bug. The steps depend on each error message, and the tests show if the program works. A bad task: pay invoices without a review, because an error costs money and is difficult to undo.
-->

---

<!-- _class: diagram-slide -->

## Choose the simplest solution

![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../../docs/images/03-what-is-an-agent/simplest-solution.svg)

We ask these three questions in order, and we stop at the first “yes”.

<!--
Anthropic, OpenAI and Hugging Face give the same advice: start with the simplest solution, and use an agent only if it is not enough.
-->

---

## Choose the simplest solution: examples

| Task | Solution |
| :--- | :--- |
| List the invoices that are more than 30 days late | Script |
| Make a paragraph clearer | Chatbot |
| Sort 1,000 emails into five categories | Workflow |
| Find why a test fails, and correct the program | Agent |

<!--
A script needs no LLM when the rule is exact. We can also combine them: a script finds the late invoices, and an agent reads the notes and writes the reminders.
-->

---

<!-- _class: compare -->

## Cost and time

### Chatbot

135 tokens in total. The user still has to do the work.

### Agent

5,958 tokens in total, about 44 times more. The work is finished.

<!--
The same request, with the same model. An agent calls the model several times, with a context that grows. Anthropic measured on its own products about 4 times more tokens for an agent than for a chat, and about 15 times more for a system with several agents (2025).
-->

---

## Errors accumulate

If the steps are independent, and if no error is corrected:

```math
P(\text{all correct}) = p^{n}
```

| Probability for one step (p) | 10 steps | 20 steps | 50 steps |
| :--- | :---: | :---: | :---: |
| 99% | 90% | 82% | 61% |
| 95% | 60% | 36% | 8% |

<!--
This is a simplified model, and the percentages are rounded. A real agent can observe an error and correct it, if a tool shows the error. This is why tests and checks are so important in a loop.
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
