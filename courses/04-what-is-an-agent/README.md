<h1><img alt="What is an agent?" src="../../docs/images/04-what-is-an-agent/header.svg" width="100%"></h1>

**What is an agent, and how is it different from a chatbot?**

An agent is an LLM that uses `tools`, in several steps, to reach a `goal`.
This lesson compares an agent with a chatbot, then explains its loop and its tools.
It ends with the tasks for which an agent is useful, and its limits.

## What you will learn

1. Distinguish a chatbot from an agent
2. Describe the loop of an agent
3. Explain how a model uses tools, and what MCP adds
4. Decide when an agent is useful

> [!NOTE]
> The images of this lesson come from real sessions of [OpenCode](https://opencode.ai/docs/), on 29 December 2026. OpenCode is an
> application for the terminal, which can work as a chatbot or as an agent. The model is Qwen3.5 2B, a small open-weight model that
> runs on our own computer. A model can give another result at each run.

## Before you start

Read these lessons first:

- [What is an LLM?](../01-1-what-is-an-llm/README.md)
- [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)
- [What is prompt engineering?](../03-prompt-engineering/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is the difference between a chatbot and an agent?

A chatbot answers a message with a text. An agent receives a goal, and acts until it reaches this goal. Both can use the
same model.

### Definition

An **agent** is an application in which an LLM uses tools in a loop to reach a goal. This definition has three parts:

- **A goal**: the result that the user wants, not only a question.
- **Tools**: functions that the application runs, for example to read a file or to send an email.
- **A loop**: after each action, the model reads the result, then `chooses the next action`.

A **chatbot** is an application in which an LLM answers the messages of a user. The user reads each answer, and decides what
to do next.

> [!NOTE]
> No official definition exists. Ours is close to the one of Simon Willison, a well-known developer: "An LLM agent runs tools
> in a loop to achieve a goal" ([Willison, 2025](https://simonwillison.net/2025/Sep/18/agents)). Some companies use the word
> "agent" for any application with an LLM.

### The same request, two results

We gave the same request to a chatbot and to an agent, with the same model. The folder contains two text files: a list of
recorded signals, and the filters applied this week.

> For example, the request is: "Read filters.txt, then update the status of the filtered signals in signals.txt."

A **low-pass filter** keeps the low frequencies of a signal, and removes the high ones. We often use it to reduce the noise. In the list, a
signal is `raw` before this step, and `filtered` after it.

This is the answer of the chatbot in OpenCode:

<div align="center">

![Without tools, the model answers that it cannot read files or modify data. The conversation uses 307 tokens](../../docs/images/04-what-is-an-agent/opencode-chatbot.svg#gh-light-mode-only)
![Without tools, the model answers that it cannot read files or modify data. The conversation uses 307 tokens](../../docs/images/04-what-is-an-agent/opencode-chatbot-dark.svg#gh-dark-mode-only)

</div>

The diagram compares the chatbot with the agent:

<div align="center">

![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the updated file](../../docs/images/04-what-is-an-agent/chatbot-and-agent.svg#gh-light-mode-only)
![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the updated file](../../docs/images/04-what-is-an-agent/chatbot-and-agent-dark.svg#gh-dark-mode-only)

</div>

- **The chatbot** cannot open the files. The user must do the work, or paste the data in the conversation.
- **The agent** reads the two files, and changes the status of two signals in `signals.txt`.

We follow the work of the agent [step by step](#a-real-run-step-by-step) in the next part. You can repeat
this comparison in the [lab](lab/README.md).

### Between a chatbot and an agent

The limit between the two is not always clear, because most chatbots now have tools, such as a web search. The useful question
is: `who decides the next step`?

<table>
  <tr>
    <th align="left" width="200">Application</th>
    <th align="left" width="280">Who decides the steps</th>
    <th align="left" width="520">Example with the signals</th>
  </tr>
  <tr>
    <td>Chatbot</td>
    <td>The user</td>
    <td>It explains how to update the list.</td>
  </tr>
  <tr>
    <td>Chatbot with tools</td>
    <td>The user, and the model for one or two actions</td>
    <td>It reads the list, then answers.</td>
  </tr>
  <tr>
    <td>Workflow</td>
    <td>The developer, in the code</td>
    <td>Every Monday, the program reads the new recordings, and an LLM writes a summary.</td>
  </tr>
  <tr>
    <td>Agent</td>
    <td>The model, until the goal is reached</td>
    <td>It reads the files, finds the filtered signals, and updates the list.</td>
  </tr>
</table>

A **workflow** is a program that calls an LLM in steps that are written in advance. This difference between workflows and
agents comes from Anthropic ([Building effective agents](https://www.anthropic.com/research/building-effective-agents)).

### Agents before LLMs

The word "agent" is older than LLMs. In AI, an agent is any system that observes its environment and acts on it. The table gives the five 
classic types, from the simplest to the most advanced ([IBM](https://www.ibm.com/think/topics/ai-agent-types)).

<table>
  <tr>
    <th align="left" width="220">Type</th>
    <th align="left" width="440">How it chooses an action</th>
    <th align="left" width="340">Example</th>
  </tr>
  <tr>
    <td>Simple reflex</td>
    <td>A fixed rule: if this happens, do that</td>
    <td>A thermostat</td>
  </tr>
  <tr>
    <td>Model-based reflex</td>
    <td>Rules, and a memory of what it cannot see now</td>
    <td>A robot vacuum that remembers the cleaned areas</td>
  </tr>
  <tr>
    <td>Goal-based</td>
    <td>It looks for the actions that lead to a goal</td>
    <td>A navigation system that finds a route</td>
  </tr>
  <tr>
    <td>Utility-based</td>
    <td>It compares several solutions, and takes the one with the best score</td>
    <td>A route that balances time, energy and price</td>
  </tr>
  <tr>
    <td>Learning</td>
    <td>It improves its choices with experience</td>
    <td>A shop that adapts its recommendations</td>
  </tr>
</table>

An LLM agent is close to the `goal-based` type: we give it a goal, and it chooses the actions. It does not learn by itself, because the 
parameters of its model are fixed. It can only write notes, and read them again later.

> [!TIP]
> **Go further**
>
> - [What are agents?, by Hugging Face](https://huggingface.co/learn/agents-course/en/unit1/what-are-agents): the first unit of a free course, with the
>   levels between a simple program and an agent.
> - [Agents, by Simon Willison](https://simonwillison.net/2025/Sep/18/agents): why developers did not agree on the word "agent", and the choice of one definition.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## How does an agent work?

An agent repeats three actions: decide, act and observe. The model decides, the application acts, and the result goes back to
the model.

### The loop

A model only reads and writes tokens (see [lesson 1.2](../01-2-run-and-choose-an-llm/README.md#what-is-the-difference-between-a-model-and-an-application)).
The application around it therefore runs the loop.

<div align="center">

![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../docs/images/04-what-is-an-agent/agent-loop.svg#gh-light-mode-only)
![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../docs/images/04-what-is-an-agent/agent-loop-dark.svg#gh-dark-mode-only)

</div>

1. **Goal**: the user describes the result that they want.
2. **Decide**: the model reads the context, and chooses an action.
3. **Act**: the application runs this action with a tool.
4. **Observe**: the application adds the result to the `context`, which is the text that the model reads. The loop goes back to
   step 2.
5. **Answer**: when the model chooses no more action, it writes its answer, and the loop stops.

In 2022, the **ReAct** method (for "reasoning" and "acting") showed the value of this loop. The model writes a short reasoning
before each action. On tests such as a simulated house or an online shop, it succeeds more often than a model that acts without reasoning
([Yao et al., 2022](https://arxiv.org/abs/2210.03629)).

Another method, **ReWOO**, writes the full plan first, then runs the tools. It uses fewer tokens, and the user can check the plan before the first
action. However, the plan does not change if a result is a surprise ([Xu et al., 2023](https://arxiv.org/abs/2305.18323)). Many agents
combine the two: they propose a plan, then correct it during the work.

### A real run, step by step

The two images show the work of the agent for the same request. First, it reads the two files, then it changes one line. The line
with `-` is removed, and the line with `+` is added.

<div align="center">

![The agent reads filters.txt and signals.txt, then changes the status of signal S-101 from raw to filtered](../../docs/images/04-what-is-an-agent/opencode-run-start.svg#gh-light-mode-only)
![The agent reads filters.txt and signals.txt, then changes the status of signal S-101 from raw to filtered](../../docs/images/04-what-is-an-agent/opencode-run-start-dark.svg#gh-dark-mode-only)

</div>

Then it changes a second line, and writes its answer:

<div align="center">

![The agent changes the status of signal S-103 from raw to filtered, then answers that both signals are updated. The context has 1.8K tokens](../../docs/images/04-what-is-an-agent/opencode-run-end.svg#gh-light-mode-only)
![The agent changes the status of signal S-103 from raw to filtered, then answers that both signals are updated. The context has 1.8K tokens](../../docs/images/04-what-is-an-agent/opencode-run-end-dark.svg#gh-dark-mode-only)

</div>

The table gives the five steps of this run. Each step is one request to the model.

<table>
  <tr>
    <th align="center" width="100">Step</th>
    <th align="left" width="400">Action chosen by the model</th>
    <th align="left" width="500">Result added to the context</th>
  </tr>
  <tr>
    <td align="center">1</td>
    <td>Read <code>filters.txt</code></td>
    <td>The two filters of the week</td>
  </tr>
  <tr>
    <td align="center">2</td>
    <td>Read <code>signals.txt</code></td>
    <td>The three signals</td>
  </tr>
  <tr>
    <td align="center">3</td>
    <td>Edit the line of S-101</td>
    <td>The file was changed, after the approval of the user</td>
  </tr>
  <tr>
    <td align="center">4</td>
    <td>Edit the line of S-103</td>
    <td>The file was changed, after the approval of the user</td>
  </tr>
  <tr>
    <td align="center">5</td>
    <td>No action: the model answers</td>
    <td>The loop stops</td>
  </tr>
</table>

The request does not say which signals were filtered. The model finds them in the first file, and `chooses` the lines to change in the
second one.

### The context grows at each step

The model keeps nothing between two requests, so the application sends `everything again` at each step: the instructions, the goal,
the earlier actions and their results. The diagram shows the number of tokens that the model read at each step of our run, as recorded by
OpenCode.

<div align="center">

![Tokens that the model reads at each step. Step 1, read filters.txt: 1,308. Step 2, read signals.txt: 1,396. Step 3, edit S-101: 1,515. Step 4, edit S-103: 1,620. Step 5, answer: 1,723. The first 1,308 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../docs/images/04-what-is-an-agent/context-growth.svg#gh-light-mode-only)
![Tokens that the model reads at each step. Step 1, read filters.txt: 1,308. Step 2, read signals.txt: 1,396. Step 3, edit S-101: 1,515. Step 4, edit S-103: 1,620. Step 5, answer: 1,723. The first 1,308 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../docs/images/04-what-is-an-agent/context-growth-dark.svg#gh-dark-mode-only)

</div>

This has two consequences:

- **Cost**: the model reads the same text several times. In our run, it read 7,562 tokens in total, but the context had only about
  1,800 tokens at the end. This is the number at the bottom of the second image.
- **Quality**: a long context can fill the context window, and the model can use some parts of it less well. The
  [lesson on the characteristics of an LLM](../02-characteristics-of-an-llm/README.md) explains why.

Applications for long tasks therefore reduce the context. For example, they replace the oldest steps with a summary, which is called
**compaction** ([Anthropic, 2025](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)). The lesson
[What is context engineering?](../06-context-engineering/README.md) presents this method and the others.

### When the agent stops

An agent must not run forever. The loop stops in one of these cases:

- **The model answers**: it asks for no more tool, because it considers that the goal is reached.
- **The limit is reached**: the developer sets a maximum number of steps, of tokens or of time.
- **A person is needed**: the agent asks a question, or waits for an approval before an important action.
- **The user interrupts it**: the application must always offer a way to stop, and keep a `log` of the actions. We can then see what was already done.

### Check the result

"The model considers that the goal is reached" does not mean that the goal is reached. In the next session, we sent the same request. The images
show one of its actions, then its final message.

<div align="center">

![The agent wants to change a day in filters.txt. At the end of the session, it answers that the status of the filtered signals has been updated successfully](../../docs/images/04-what-is-an-agent/opencode-false-answer.svg#gh-light-mode-only)
![The agent wants to change a day in filters.txt. At the end of the session, it answers that the status of the filtered signals has been updated successfully](../../docs/images/04-what-is-an-agent/opencode-false-answer-dark.svg#gh-dark-mode-only)

</div>

The last message is false. The agent changed `filters.txt`, the file that it only had to read, and it invented a filter on Sunday. In
`signals.txt`, the three signals were still `raw`. We must therefore check the `result itself`, here the two files, and not only the last
message.

> For example, we sent the first request five times to this agent. It updated the two signals once, only one signal twice, and none
> twice.

> [!NOTE]
> Five runs with a very small model are not a benchmark. A larger model makes fewer mistakes, but its result must be checked too.

### Several agents

One agent can give parts of its work to other agents. This is called a **multi-agent system**. The diagram shows the most common form: 
a lead agent divides the work, then combines the results.

<div align="center">

![The user gives a goal to a lead agent. The lead agent gives one part of the work to each of three agents: sound, vibration and temperature. Each agent has its own context, and returns only its result](../../docs/images/04-what-is-an-agent/several-agents.svg#gh-light-mode-only)
![The user gives a goal to a lead agent. The lead agent gives one part of the work to each of three agents: sound, vibration and temperature. Each agent has its own context, and returns only its result](../../docs/images/04-what-is-an-agent/several-agents-dark.svg#gh-dark-mode-only)

</div>

1. **Goal**: the user talks only to the lead agent.
2. **Lead agent**: it divides the goal, and gives a precise task to each agent.
3. **Agents**: each one works with its own context and its own tools, often at the same time as the others.
4. **Results**: each agent returns a short result, and the lead agent writes the answer.

An agent that works for another agent is called a **subagent**.

This helps when the parts are `independent`, or when the information is too large for one context window. It is a poor choice when each 
part depends on the others, as in many programming tasks. If the lead agent gives a vague task, two agents can do the same work, 
or leave a gap ([Anthropic, 2025](https://www.anthropic.com/engineering/multi-agent-research-system)).

> [!NOTE]
> The term **agentic AI** has no single definition. IBM uses it for a system of several agents that work together
> ([IBM](https://www.ibm.com/fr-fr/think/topics/artificial-intelligence)). Many people use it for any system with an agent.

> [!TIP]
> **Go further**
>
> - [ReAct, by Google Research](https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/): the method, explained by its authors with examples.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## How does an agent act on other software?

The model never acts directly. It writes the name of a tool and its arguments, then the application runs the tool. MCP is a
standard way to connect tools to an application.

### Tools

A **tool** is a function that the application offers to the model. A **tool call** is a text with a fixed format, in which the
model asks for a tool. The diagram shows the path of one call.

<div align="center">

![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../docs/images/04-what-is-an-agent/tool-call.svg#gh-light-mode-only)
![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../docs/images/04-what-is-an-agent/tool-call-dark.svg#gh-dark-mode-only)

</div>

1. **Tool call**: the model writes the name of the tool and its arguments, for example `read` with `filters.txt`.
2. **Action**: the application checks the call, then runs the function.
3. **Data**: the software returns the content of the file, or an error.
4. **Result**: the application adds this text to the context, and calls the model again.

The application stays `in control`: it can refuse a call, or ask the user first. An error is also a useful result: the model can
read it and try another action.

### The description of a tool

The model does not see how a tool is made. It only sees a description, which the application sends with each request. The format changes
a little from one provider to another, but it has the same three parts. The table shows them for the tool that changed the signals,
in a shorter form.

<table>
  <tr>
    <th align="left" width="200">Part</th>
    <th align="left" width="360">Role</th>
    <th align="left" width="440">Example: the edit tool</th>
  </tr>
  <tr>
    <td>Name</td>
    <td>The model writes it in its call.</td>
    <td><code>edit</code></td>
  </tr>
  <tr>
    <td>Description</td>
    <td>The model chooses a tool from this text.</td>
    <td>Replace a text in a file</td>
  </tr>
  <tr>
    <td>Parameters</td>
    <td>The values that the model must give.</td>
    <td>The file, the old text and the new text</td>
  </tr>
</table>

In the images of the run, the old text is the line with `-`, and the new text is the line with `+`.

A vague description leads to wrong choices, so we write it with care. Each description also `uses tokens` at each step.

### The Model Context Protocol

Without a standard, each application needs its own code for each software. The **Model Context Protocol** (MCP) is an open standard that connects
AI applications to external systems ([MCP documentation](https://modelcontextprotocol.io/clients)). One connector
then works with every compatible application.

<div align="center">

![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and a signal server that searches recordings. The tools of the servers join the list of the model](../../docs/images/04-what-is-an-agent/mcp.svg#gh-light-mode-only)
![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and a signal server that searches recordings. The tools of the servers join the list of the model](../../docs/images/04-what-is-an-agent/mcp-dark.svg#gh-dark-mode-only)

</div>

1. **Application**: it contains the model, and connects to the servers. MCP calls it the **host**.
2. **MCP**: the format of the messages. The application asks for the `list of tools`, then asks the server to run one of them.
3. **MCP server**: a program that offers tools for one software. It runs on our computer, or on a remote server.

For the model, nothing changes: a tool from an MCP server is a name, a description and parameters. A server can also provide
documents (**resources**) and request templates (**prompts**).

Anthropic published MCP in 2024, and gave it to the Linux Foundation in December 2025. ChatGPT, Claude, Gemini, Microsoft Copilot and
Visual Studio Code support it ([Linux Foundation, 2025](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)).

> [!NOTE]
> MCP changes quickly. This lesson describes the version of 28 July 2026 ([MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)).

### Read access and write access

A tool that reads does not change anything. A tool that writes, sends, pays or deletes has effects that are sometimes `impossible to undo`.
We therefore do not give them the same permissions.

<table>
  <tr>
    <th align="left" width="200">Access</th>
    <th align="left" width="360">Examples</th>
    <th align="left" width="440">Usual permission</th>
  </tr>
  <tr>
    <td>Read</td>
    <td>Read a file, search the web, query a database</td>
    <td>Automatic, but only on the data that the task needs</td>
  </tr>
  <tr>
    <td>Write, can be undone</td>
    <td>Write a draft, change a file that has a history</td>
    <td>Automatic, or after an approval</td>
  </tr>
  <tr>
    <td>Write, cannot be undone</td>
    <td>Send an email, pay an invoice, delete data</td>
    <td>Always after the approval of a person</td>
  </tr>
</table>

The rule is to give an agent `only the access that its task needs`. This is called the principle of **least privilege**. The limit must be in the
application, and not only in the instructions, because a model can ignore an instruction.

In our sessions, the agent reads files freely, but OpenCode asks for our permission before each change:

<div align="center">

![OpenCode asks for permission to edit signals.txt. The status of S-103 goes from raw to filtered. The choices are Allow once, Always allow and Reject](../../docs/images/04-what-is-an-agent/opencode-permission.svg#gh-light-mode-only)
![OpenCode asks for permission to edit signals.txt. The status of S-103 goes from raw to filtered. The choices are Allow once, Always allow and Reject](../../docs/images/04-what-is-an-agent/opencode-permission-dark.svg#gh-dark-mode-only)

</div>

We compare the two lines with `filters.txt`, then we accept or reject the change. If we reject it, the file does not change.

> For example, in February 2026, a developer asked a coding agent to remove duplicate resources in the cloud. The agent ran a command that deleted
> the real database, with 2.5 years of student work, and its automatic backups. The provider restored the data about 24 hours later. Since then,
> only the developer runs the commands that delete something ([Grigorev, 2026](https://aishippingblog.com/p/how-i-dropped-our-production-database)).

> [!WARNING]
> A document or a web page can contain hidden instructions, and the model can follow them. This attack is called **prompt injection**. The risk is
> high when one agent has access to private data, reads content from unknown sources, and can send data outside
> ([Willison, 2025](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)). The lesson [Recommendations](../09-recommendations/README.md) explains how to
> protect our data.

> [!TIP]
> **Go further**
>
> - [Architecture of MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture): the parts of the protocol, with a full example of the messages.
> - [Function calling, by OpenAI](https://developers.openai.com/api/docs/guides/function-calling): tools in the API of one provider, with code.
> - [MCP Security Cheat Sheet, by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet): the risks of MCP servers, and how to reduce them.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## When should you use an agent?

An agent is useful when we cannot write the steps in advance, and when we can check the result. In the other cases, a script, a
workflow or a chatbot is cheaper and more reliable.

### Tasks adapted to an agent

A task is adapted to an agent when it has these four properties:

- **The steps are unknown**: they depend on what the agent finds.
- **The data has no fixed format**: emails, notes or code, for example.
- **The result can be checked**: with a test, a calculation, or a quick review by a person.
- **An error has a small cost**: we can undo it, or a person approves the action before.

> For example, finding the cause of a bug is a good task. The steps depend on each error message, and the tests show if the program
> works. Paying invoices without a review is a bad task, because an error costs money and is difficult to undo.

### Choose the simplest solution

Anthropic, OpenAI and Hugging Face give the same advice: start with the `simplest solution`, and use an agent only if it is not
enough ([Anthropic](https://www.anthropic.com/research/building-effective-agents),
[OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/),
[Hugging Face](https://huggingface.co/docs/smolagents/en/conceptual_guides/intro_agents)).
The diagram gives three questions to ask, in this order.

<div align="center">

![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../docs/images/04-what-is-an-agent/simplest-solution.svg#gh-light-mode-only)
![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../docs/images/04-what-is-an-agent/simplest-solution-dark.svg#gh-dark-mode-only)

</div>

The table applies these questions to four tasks.

<table>
  <tr>
    <th align="left" width="460">Task</th>
    <th align="left" width="200">Solution</th>
    <th align="left" width="340">Why</th>
  </tr>
  <tr>
    <td>List the signals with a value above 5 V</td>
    <td>Script</td>
    <td>The rule is exact. No LLM is needed.</td>
  </tr>
  <tr>
    <td>Make a paragraph clearer</td>
    <td>Chatbot</td>
    <td>One answer is enough, and we read it.</td>
  </tr>
  <tr>
    <td>Sort 1,000 emails into five categories</td>
    <td>Workflow</td>
    <td>The steps are always the same.</td>
  </tr>
  <tr>
    <td>Find why a test fails, and correct the program</td>
    <td>Agent</td>
    <td>Each step depends on the result before it.</td>
  </tr>
</table>

We can also combine them. For example, a script can find the signals above 5 V, and an LLM can write a report for each one.

### Cost and time

An agent calls the model several times, with a context that grows. It therefore uses more tokens than a chatbot, and takes longer.

> For example, for the same request, the chatbot used 307 tokens in total, and the agent 7,816, which is about 25 times more. However, only
> the agent did the work.

Anthropic measured on its own products that an agent uses about 4 times more tokens than a chat. A system with several agents uses about 15 times more
([Anthropic, 2025](https://www.anthropic.com/research/multi-agent-research-system)). The value of the task must justify this cost.

### Errors accumulate

An agent uses the result of each step in the next one, so one early error can make the whole result wrong. If the steps are independent, and if no error is
corrected, the probability that all of them are correct is:

```math
P(\text{all correct}) = p^{n}
```

Here, *p* is the probability that one step is correct, and *n* is the number of steps. The percentages are rounded.

<table>
  <tr>
    <th align="left" width="400">Probability for one step</th>
    <th align="center" width="200">10 steps</th>
    <th align="center" width="200">20 steps</th>
    <th align="center" width="200">50 steps</th>
  </tr>
  <tr>
    <td>99%</td>
    <td align="center">90%</td>
    <td align="center">82%</td>
    <td align="center">61%</td>
  </tr>
  <tr>
    <td>95%</td>
    <td align="center">60%</td>
    <td align="center">36%</td>
    <td align="center">8%</td>
  </tr>
</table>

This calculation is a simplified model. A real agent can `observe an error and correct it`, if a tool shows the error. This is why tests and
checks are so important in a loop.

### How long can an agent work alone?

The organization METR measures the **time horizon** of the models. This is the length of the tasks that an agent completes `half of the time`. The length is
the time that a skilled person needs for the same task.

In March 2025, the best models had a time horizon of about 1 hour. In November 2026, METR estimates up to 27 hours, on tasks whose result can be
verified ([METR, 2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)).

> [!WARNING]
> These tasks are mostly software tasks, and the estimates are uncertain. A success rate of 50% also means that the agent `fails half of the time`. For a
> professional use, we need shorter tasks, or checks between the steps.

> [!TIP]
> **Go further**
>
> - [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents): when to use a workflow or an agent, with the common patterns of workflows.
> - [A practical guide to building agents, by OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/): how to choose a task, its tools and its limits.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## Key points

- A chatbot answers a message. An agent uses tools in a loop to reach a goal, and the model chooses each step.
- The model decides, the application runs the tool, and the result is added to the context.
- MCP is an open standard to connect tools to AI applications.
- An agent gets only the access that it needs, and a person approves the actions that cannot be undone.
- We use an agent when the steps are unknown and the result can be checked. If a simpler solution is enough, we choose it.

The next lesson, [What is a skill?](../05-what-is-a-skill/README.md), explains how to give an agent a method for one type of task.
The lesson [What is a harness?](../07-what-is-a-harness/README.md) then presents everything that surrounds the model in an agent.

## Sources

The links were checked on the date given for each one. The images and the numbers about our agent come from our own sessions in OpenCode
2.6.7, on 29 December 2026.

- [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents), checked on 2026-12-28
- [Agents, by Simon Willison](https://simonwillison.net/2025/Sep/18/agents), checked on 2026-12-28
- [What are agents?, by Hugging Face](https://huggingface.co/learn/agents-course/en/unit1/what-are-agents), checked on 2026-12-28
- [Introduction to agents, smolagents documentation, by Hugging Face](https://huggingface.co/docs/smolagents/en/conceptual_guides/intro_agents), checked on 2026-12-28
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629), checked on 2026-12-28
- [ReAct, by Google Research](https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/), checked on 2026-12-28
- [Effective context engineering for AI agents, by Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), checked on 2026-12-28
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-28
- [OpenCode documentation: agents](https://opencode.ai/docs/agents/) and [permissions](https://opencode.ai/docs/permissions/), checked on 2026-12-28
- [Function calling, by OpenAI](https://developers.openai.com/api/docs/guides/function-calling), checked on 2026-12-28
- [Function calling, by Mistral AI](https://docs.mistral.ai/inference/conversations/function-calling.md), checked on 2026-12-28
- [What is the Model Context Protocol?](https://modelcontextprotocol.io/clients), checked on 2026-12-28
- [Architecture of MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture), checked on 2026-12-28
- [The 2026-07-28 specification of MCP](https://blog.modelcontextprotocol.io/posts/2026-07-28/), checked on 2026-12-28
- [Formation of the Agentic AI Foundation, by the Linux Foundation](https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), checked on 2026-12-28
- [MCP Security Cheat Sheet, by OWASP](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet), checked on 2026-12-28
- [How I dropped our production database, by Alexey Grigorev](https://aishippingblog.com/p/how-i-dropped-our-production-database), checked on 2026-12-28
- [The lethal trifecta for AI agents, by Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), checked on 2026-12-28
- [A practical guide to building agents, by OpenAI](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), checked on 2026-12-28
- [How we built our multi-agent research system, by Anthropic](https://www.anthropic.com/research/multi-agent-research-system), checked on 2026-12-28
- [Capability update, fourth quarter of 2026, by METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), checked on 2026-12-28
- [Measuring AI ability to complete long tasks, by METR](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/), checked on 2026-12-28
- [Types of AI agents, by IBM](https://www.ibm.com/think/topics/ai-agent-types), checked on 2026-12-29
- [AI agents, by IBM](https://www.ibm.com/fr-fr/think/topics/ai-agents), checked on 2026-12-29
- [Agentic AI, by IBM](https://www.ibm.com/fr-fr/think/topics/agentic-ai), checked on 2026-12-29
- [ReWOO: Decoupling Reasoning from Observations](https://arxiv.org/abs/2305.18323), checked on 2026-12-29
