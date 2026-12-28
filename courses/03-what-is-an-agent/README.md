<h1><img alt="What is an agent?" src="../../docs/images/03-what-is-an-agent/header.svg" width="100%"></h1>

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
> The examples of this lesson come from a small agent of about 130 lines of Python, in the [code folder](code/README.md).
> We ran it on 28 December 2026. A model can give another result at each run.

## Before you start

Read these lessons first:

- [What is an LLM?](../01-what-is-an-llm/README.md)
- [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)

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

We gave the same request to a chatbot and to an agent, with the same model: Qwen3.5 4B, a small open-weight model that runs on our
own computer. The folder contains a list of invoices and a file of notes. The request does not name these files.

> For example, the request is: "Find the unpaid invoices that are more than 30 days late, and write one short reminder for each
> customer in reminders.txt."

<div align="center">

![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the file reminders.txt](../../docs/images/03-what-is-an-agent/chatbot-and-agent.svg#gh-light-mode-only)
![Two paths for the same request. Chatbot: the request goes to the model, which gives an answer without access to the files. Agent: the request goes to the model, which exchanges with its tools, the files, and gives a result, the file reminders.txt](../../docs/images/03-what-is-an-agent/chatbot-and-agent-dark.svg#gh-dark-mode-only)

</div>

- **The chatbot** answers that it has no access to the invoices. It can only use the data that the user gives in the conversation.
- **The agent** finds the files, reads them, and writes two reminders in `reminders.txt`.

The agent also reads a note that says: "Norda Textiles disputes invoice F-103. [...] Do not send a reminder to this customer." It
therefore leaves this customer out. The user `did not mention` this note in the request.

The [lab](lab/README.md) makes the same comparison in OpenCode, with a simpler request.

### Between a chatbot and an agent

The limit between the two is not always clear, because most chatbots now have tools, such as a web search. The useful question
is: `who decides the next step`?

<table>
  <tr>
    <th align="left" width="200">Application</th>
    <th align="left" width="280">Who decides the steps</th>
    <th align="left" width="520">Example with the invoices</th>
  </tr>
  <tr>
    <td>Chatbot</td>
    <td>The user</td>
    <td>It writes a reminder from the data that we paste.</td>
  </tr>
  <tr>
    <td>Chatbot with tools</td>
    <td>The user, and the model for one or two actions</td>
    <td>It searches one invoice, then answers.</td>
  </tr>
  <tr>
    <td>Workflow</td>
    <td>The developer, in the code</td>
    <td>Every Monday, the program reads the invoices, and an LLM writes each reminder.</td>
  </tr>
  <tr>
    <td>Agent</td>
    <td>The model, until the goal is reached</td>
    <td>It finds the files, reads the notes, and writes the reminders.</td>
  </tr>
</table>

A **workflow** is a program that calls an LLM in steps that are written in advance. This difference between workflows and
agents comes from Anthropic ([Building effective agents](https://www.anthropic.com/research/building-effective-agents)).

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

A model only reads and writes tokens (see [lesson 1](../01-what-is-an-llm/README.md#what-is-the-difference-between-a-model-and-an-application)).
The application around it therefore runs the loop.

<div align="center">

![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../docs/images/03-what-is-an-agent/agent-loop.svg#gh-light-mode-only)
![The loop of an agent. The user gives a goal. The model decides on an action, the application acts, and the result is observed and added to the context. The model then decides again. When the goal is reached, the model answers](../../docs/images/03-what-is-an-agent/agent-loop-dark.svg#gh-dark-mode-only)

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

### A real run, step by step

The table shows the run of our agent for the request on invoices. Each step is one request to the model.

<table>
  <tr>
    <th align="center" width="100">Step</th>
    <th align="left" width="400">Action chosen by the model</th>
    <th align="left" width="500">Result added to the context</th>
  </tr>
  <tr>
    <td align="center">1</td>
    <td>List the files</td>
    <td>Two names: <code>invoices.csv</code> and <code>notes.txt</code></td>
  </tr>
  <tr>
    <td align="center">2</td>
    <td>Read <code>invoices.csv</code></td>
    <td>The five invoices</td>
  </tr>
  <tr>
    <td align="center">3</td>
    <td>No action: the model writes the reminders in its answer</td>
    <td>The program finds no file, and asks the model to write it</td>
  </tr>
  <tr>
    <td align="center">4</td>
    <td>Write <code>reminders.txt</code></td>
    <td>Refused: the agent must read <code>notes.txt</code> first</td>
  </tr>
  <tr>
    <td align="center">5</td>
    <td>Read <code>notes.txt</code></td>
    <td>The note about the dispute</td>
  </tr>
  <tr>
    <td align="center">6</td>
    <td>Write <code>reminders.txt</code></td>
    <td>"reminders.txt was written", after the approval of the user</td>
  </tr>
  <tr>
    <td align="center">7</td>
    <td>No action: the model answers</td>
    <td>The file exists, so the loop stops</td>
  </tr>
</table>

The plan is `not written in the program`: the model chooses each action. However, two of its choices were wrong. It stopped at step 3
without a file, and it tried to write at step 4 without the notes. The program noticed these errors, and the model corrected them.

### The context grows at each step

The model keeps nothing between two requests, so the application sends `everything again` at each step: the instructions, the goal,
the earlier actions and their results. The diagram shows the number of tokens that the model read at each step of our run.

<div align="center">

![Tokens that the model reads at each step. Step 1, list the files: 464. Step 2, read invoices.csv: 496. Step 3, answer without a file: 647. Step 4, write, refused: 795. Step 5, read notes.txt: 911. Step 6, write reminders.txt: 977. Step 7, answer: 1,144. The first 464 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../docs/images/03-what-is-an-agent/context-growth.svg#gh-light-mode-only)
![Tokens that the model reads at each step. Step 1, list the files: 464. Step 2, read invoices.csv: 496. Step 3, answer without a file: 647. Step 4, write, refused: 795. Step 5, read notes.txt: 911. Step 6, write reminders.txt: 977. Step 7, answer: 1,144. The first 464 tokens are the instructions, the goal and the tools. The rest is added by the steps](../../docs/images/03-what-is-an-agent/context-growth-dark.svg#gh-dark-mode-only)

</div>

This has two consequences:

- **Cost**: the model reads the same text several times. In our run, it read 5,434 tokens in total.
- **Quality**: a long context can fill the context window, and the model can use some parts of it less well. The
  [lesson on the characteristics of an LLM](../02-characteristics-of-an-llm/README.md) explains why.

Applications for long tasks therefore reduce the context. For example, they replace the oldest steps with a summary, which is called
**compaction** ([Anthropic, 2025](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)).

### When the agent stops

An agent must not run forever. The loop stops in one of these cases:

- **The model answers**: it asks for no more tool, because it considers that the goal is reached.
- **The limit is reached**: the developer sets a maximum number of steps, of tokens or of time. Our agent stops after 10 steps.
- **A person is needed**: the agent asks a question, or waits for an approval before an important action.

> [!WARNING]
> "The model considers that the goal is reached" does not mean that the goal is reached. We must check the result itself, and not
> only the last message of the agent.

<!-- page break -->

### The same loop, with and without checks

The program of our agent makes two checks. The agent must read every file before it writes, and it cannot stop before
`reminders.txt` exists. We ran the agent five times with these checks, and five times without them. A run is correct when it writes
to the two right customers, and to nobody else.

<table>
  <tr>
    <th align="left" width="400">Program</th>
    <th align="center" width="300">Correct runs</th>
    <th align="center" width="300">Runs that read the notes</th>
  </tr>
  <tr>
    <td>With the two checks</td>
    <td align="center">4 of 5</td>
    <td align="center">5 of 5</td>
  </tr>
  <tr>
    <td>Without the checks</td>
    <td align="center">0 of 5</td>
    <td align="center">2 of 5</td>
  </tr>
</table>

Without the checks, the agent opened the notes in two runs only, and it made another error in each of them. In two other runs, it
stopped without writing the file.

> For example, in one run without checks, the agent wrote "Atelier Morel - Invoice F-102". This invoice belongs to Bois et Fils. Our
> two checks do not detect this type of error, so a person must still read the text before the approval.

With the checks, the other run was not wrong, but unfinished: the agent reached the limit of 10 steps.

The model and the loop are the same in the two tests. The quality of an agent therefore depends on the model, and also on the
`program around it`. The lesson [What is a harness?](../05-what-is-a-harness/README.md) explains this part.

> [!NOTE]
> Five runs of one task are not a benchmark. A larger model can succeed without these checks, but its result must be checked too.

> [!TIP]
> **Go further**
>
> - [ReAct, by Google Research](https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/): the method, explained by its authors with examples.
> - [Effective context engineering for AI agents, by Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents): how to choose what stays in the context
>   during a long task.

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

![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../docs/images/03-what-is-an-agent/tool-call.svg#gh-light-mode-only)
![The path of a tool call. 1: the model sends a tool call to the application. 2: the application runs the action on the software, such as files, web or email. 3: the software returns data to the application. 4: the application gives the result to the model](../../docs/images/03-what-is-an-agent/tool-call-dark.svg#gh-dark-mode-only)

</div>

1. **Tool call**: the model writes the name of the tool and its arguments, for example `read_file` with `notes.txt`.
2. **Action**: the application checks the call, then runs the function.
3. **Data**: the software returns the content of the file, or an error.
4. **Result**: the application adds this text to the context, and calls the model again.

The application stays `in control`: it can refuse a call, or ask the user first. An error is also a useful result: the model can
read it and try another action.

### The description of a tool

The model does not see the code of a tool. It only sees a description, which the application sends with each request. The format changes
a little from one provider to another, but it has the same three parts:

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

- **`name`**: the model writes it in its call.
- **`description`**: what the tool does. The model chooses a tool from this text.
- **`parameters`**: the arguments that the model must give, with their type.

A vague description leads to wrong choices, so we write it with care. Each description also `uses tokens` at each step.

### The loop in code

This code is a short version of our agent. The [full program](code/agent.py) adds the call to the model, the two checks and the messages on the screen.

```python
for step in range(MAX_STEPS):
    message = call_model(messages, DESCRIPTIONS)
    messages.append(message)
    if not message.get("tool_calls"):
        return message["content"]
    for call in message["tool_calls"]:
        result = run_tool(call)
        messages.append({"role": "tool",
            "tool_name": call["function"]["name"], "content": result})
```

The variable `messages` is the context. Each turn of the loop adds the message of the model, then the result of each tool.

<!-- page break -->

### The Model Context Protocol

Without a standard, each application needs its own code for each software. The **Model Context Protocol** (MCP) is an open standard that connects
AI applications to external systems ([MCP documentation](https://modelcontextprotocol.io/clients)). One connector
then works with every compatible application.

<div align="center">

![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and an invoice server that searches invoices. The tools of the servers join the list of the model](../../docs/images/03-what-is-an-agent/mcp.svg#gh-light-mode-only)
![An application contains the model. It connects with MCP to three servers: a file server that reads documents, a calendar server that creates meetings, and an invoice server that searches invoices. The tools of the servers join the list of the model](../../docs/images/03-what-is-an-agent/mcp-dark.svg#gh-dark-mode-only)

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

> For example, in February 2026, a developer asked a coding agent to remove duplicate resources in the cloud. The agent ran a command that deleted
> the real database, with 2.5 years of student work, and its automatic backups. The provider restored the data about 24 hours later. Since then,
> only the developer runs the commands that delete something ([Grigorev, 2026](https://aishippingblog.com/p/how-i-dropped-our-production-database)).

> [!WARNING]
> A document or a web page can contain hidden instructions, and the model can follow them. This attack is called **prompt injection**. The risk is
> high when one agent has access to private data, reads content from unknown sources, and can send data outside
> ([Willison, 2025](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)). The lesson [Recommendations](../06-recommendations/README.md) explains how to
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

![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../docs/images/03-what-is-an-agent/simplest-solution.svg#gh-light-mode-only)
![Three questions in order. Does an exact rule exist? If yes, a script, with no LLM. If no: is one answer enough? If yes, a chatbot. If no: are the steps known? If yes, a workflow, with fixed steps. If no, an agent, with limits](../../docs/images/03-what-is-an-agent/simplest-solution-dark.svg#gh-dark-mode-only)

</div>

The table applies these questions to four tasks.

<table>
  <tr>
    <th align="left" width="460">Task</th>
    <th align="left" width="200">Solution</th>
    <th align="left" width="340">Why</th>
  </tr>
  <tr>
    <td>List the invoices that are more than 30 days late</td>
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

We can also combine them. In our example, a script can find the late invoices, and an agent can read the notes and write the reminders.

### Cost and time

An agent calls the model several times, with a context that grows. It therefore uses more tokens than a chatbot, and takes longer.

> For example, for the same request, our agent used 5,958 tokens in total, and the chatbot 135, for a short answer. This is about 44 times more. However,
> only the agent finished the work.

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

This calculation is a simplified model. A real agent can `observe an error and correct it`, if a tool shows the error, as in our run. This is why tests and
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

The next lesson, [What is a skill?](../04-what-is-a-skill/README.md), explains how to give an agent a method for one type of task.
The lesson [What is a harness?](../05-what-is-a-harness/README.md) then presents everything that surrounds the model in an agent.

## Sources

All the links were checked on 2026-12-28. The numbers about our agent come from our own runs, on the same day.

- [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents), checked on 2026-12-28
- [Agents, by Simon Willison](https://simonwillison.net/2025/Sep/18/agents), checked on 2026-12-28
- [What are agents?, by Hugging Face](https://huggingface.co/learn/agents-course/en/unit1/what-are-agents), checked on 2026-12-28
- [Introduction to agents, smolagents documentation, by Hugging Face](https://huggingface.co/docs/smolagents/en/conceptual_guides/intro_agents), checked on 2026-12-28
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629), checked on 2026-12-28
- [ReAct, by Google Research](https://research.google/blog/react-synergizing-reasoning-and-acting-in-language-models/), checked on 2026-12-28
- [Effective context engineering for AI agents, by Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), checked on 2026-12-28
- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-28
- [Tool calling, by Ollama](https://docs.ollama.com/capabilities/tool-calling), checked on 2026-12-28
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
