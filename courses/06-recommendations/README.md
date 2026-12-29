<h1><img alt="Recommendations" src="../../docs/images/06-recommendations/header.svg" width="100%"></h1>

**Which habits help you to use LLMs and agents well at work?**

A capable model is not enough to get good results at work. This lesson gives the habits that matter most: write a clear 
request, check the result, protect the data, control the costs, and share the same rules in a team.

## What you will learn

1. Write a clear request with the necessary context
2. Check an answer before using it
3. Protect the data of a company, and limit what an agent can do
4. Choose a model adapted to the task and the budget
5. Introduce these tools in a team, and measure the real gain

## Before you start

Read these lessons first:

- [How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)
- [What is an agent?](../03-what-is-an-agent/README.md)
- [What is a skill?](../04-what-is-a-skill/README.md)
- [What is a harness?](../05-what-is-a-harness/README.md)

> [!WARNING]
> Prices, laws and the terms of the providers change quickly. This lesson was written in December 2026. The habits stay
> useful for longer than the numbers.

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## How do you write a clear request?

A clear request gives the model what a new colleague would need: the context, the task, the constraints and the expected 
format. The model cannot guess what we do not write.

### The four parts of a request

The text that we send to a model is called a **prompt**. The diagram shows the four parts of a complete one, with the 
example of a report on incidents.

<div align="center">

![Four yellow boxes enter the model. Context: for the support team. Task: summarize the 12 incidents. Constraints: only facts from the file. Format: a table with 3 columns. The model produces a usable result](../../docs/images/06-recommendations/request-parts.svg#gh-light-mode-only)
![Four yellow boxes enter the model. Context: for the support team. Task: summarize the 12 incidents. Constraints: only facts from the file. Format: a table with 3 columns. The model produces a usable result](../../docs/images/06-recommendations/request-parts-dark.svg#gh-dark-mode-only)

</div>

1. **Context**: who will use the result, and why. The model can then choose what is important.
2. **Task**: one precise action, with a verb.
3. **Constraints**: the limits to respect, such as the length, the sources or the points to avoid.
4. **Format**: the form of the result, such as a table, a list or an email.

The guides of the providers give similar advice: be specific, explain the reason behind an instruction, and describe the 
expected output ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct), 
[OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering)).

> [!NOTE]
> A short question does not need the four parts. They become useful when the task is long, or when a mistake has a cost.

### The useful context

More text is not always better. The model reads everything that we send, and useless documents make the important 
information harder to find. Three habits help:

- `Give the source` when it exists, instead of relying on what the model learned during training.
- `Select the useful pages`, not the whole folder.
- `Show an example` of the expected result, when the format is difficult to describe.

With long documents, Anthropic recommends placing the documents first and the question at the end. For its own models, this 
order improved the answers by up to 30% in some tests 
([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)). Other models 
may react differently.

### From a vague request to a clear one

The table compares two requests for the same work.

<table>
  <tr>
    <th align="left" width="160">Part</th>
    <th align="left" width="280">Vague request</th>
    <th align="left" width="560">Clear request</th>
  </tr>
  <tr>
    <td>Context</td>
    <td>None</td>
    <td>“The support team meets tomorrow, to decide which problem to correct first.”</td>
  </tr>
  <tr>
    <td>Task</td>
    <td>“Summarize this file.”</td>
    <td>“Summarize the 12 incidents of the attached file, and group them by cause.”</td>
  </tr>
  <tr>
    <td>Constraints</td>
    <td>None</td>
    <td>“Use only the file. If a cause is not written, answer <code>unknown</code>.”</td>
  </tr>
  <tr>
    <td>Format</td>
    <td>None</td>
    <td>“A table with 3 columns: cause, number of incidents, total duration.”</td>
  </tr>
</table>

With the vague request, the model must choose the length, the audience and the important points. The result can be correct, 
but useless for the meeting.

The constraint about `unknown` is important. An LLM tends to produce an answer even when the information is missing (see
[How do you characterize an LLM?](../02-characteristics-of-an-llm/README.md)). If we allow it to say that it does not know, 
we reduce this risk. We do not remove it.

### Improving a request step by step

The first result is rarely perfect. We can then improve the request in a precise way:

1. **Name the problem**: "the durations are missing" is more useful than "do better".
2. **Correct the request**: add the missing information or constraint.
3. **Start a new conversation** when the discussion becomes long or confused. The old mistakes stay in the context, and the 
   model continues to read them.
4. **Save what works**: if we repeat the same instructions every week, we can write a 
   [skill](../04-what-is-a-skill/README.md).

> [!NOTE]
> The perfect sentence does not exist. A request that works with one model can give a weaker result with another one, so we
> must test it again when the model changes.

> [!TIP]
> **Go further**
>
> - [Best practices for prompt engineering, by Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering): examples of requests before and
>   after correction. The first part does not need any code.
> - [Prompt engineering, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering): the same subject for developers who use an API.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## How do you check the result?

We compare the result with something independent of the model: a source, a test or an expert. The more serious the 
consequence of an error, the stronger the check must be.

### Why we miss the errors

An LLM writes a false statement in the same confident style as a true one. In addition, people tend to trust the suggestion 
of a machine, even when it is wrong. This tendency is called **automation bias**.

> For example, in a 2025 trial, 44 doctors diagnosed medical cases with the help of ChatGPT. All had followed a 20-hour
> course on AI. When all the suggestions were correct, the doctors scored 84.9%. When half of the cases contained a wrong
> suggestion, they scored 73.3% ([Qazi et al., 2026](https://pubmed.ncbi.nlm.nih.gov/42932681/)).

Expertise and training are therefore not enough. We need a `method` for the check, decided before we read the 
answer.

### A check for each type of result

The best check depends on what the model produces. The table gives a check for five types of results.

<table>
  <tr>
    <th align="left" width="260">Result</th>
    <th align="left" width="400">Check</th>
    <th align="left" width="340">What the check can miss</th>
  </tr>
  <tr>
    <td>Fact, quote or reference</td>
    <td>Open the original source, and find the sentence</td>
    <td>A source that is itself wrong or old</td>
  </tr>
  <tr>
    <td>Summary</td>
    <td>Compare it with the main points of the document</td>
    <td>An important point that the summary leaves out</td>
  </tr>
  <tr>
    <td>Calculation</td>
    <td>Do it again with a spreadsheet or a program</td>
    <td>Wrong data at the start</td>
  </tr>
  <tr>
    <td>Code</td>
    <td>Run the tests, then read the changes</td>
    <td>A case that no test covers</td>
  </tr>
  <tr>
    <td>Action of an agent</td>
    <td>Look at the real state: the file, the ticket, the database</td>
    <td>A second change that we did not expect</td>
  </tr>
</table>

> [!WARNING]
> "Are you sure?" is not a check. The model answers with new generated text, and it can confirm an error or abandon a correct
> answer.

### From the result to its use

We can combine several checks. The diagram puts the automatic checks first, because they cost less than the time of a person.

<div align="center">

![The result goes through automatic checks, then a human review, then it is used. An arrow goes back from the checks and the review to the result: correct the request](../../docs/images/06-recommendations/checks.svg#gh-light-mode-only)
![The result goes through automatic checks, then a human review, then it is used. An arrow goes back from the checks and the review to the result: correct the request](../../docs/images/06-recommendations/checks-dark.svg#gh-dark-mode-only)

</div>

1. **Result**: the text, the code or the action produced by the model.
2. **Automatic checks**: tests, a calculation done again, or a program that verifies the format and the links.
3. **Human review**: a person who knows the subject reads what the automatic checks cannot judge.
4. **Use**: the result is sent, published or merged into the project.
5. **Correction**: if a check fails, we correct the request or the result, then we check again.

An agent can run the automatic checks itself, and correct its work before we read it. This is a role of the 
[harness](../05-what-is-a-harness/README.md).

### Who is responsible

The model is not responsible for anything. The person or the company that `uses the result` answers for it.

> For example, in 2024, a Canadian tribunal decided against Air Canada. The chatbot of its website had given a customer false
> information about a refund. The company answered that the chatbot was a separate entity. The tribunal rejected this argument:
> Air Canada is responsible for all the information on its website
> ([McCarthy Tétrault](https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot)).

> In 2025, Deloitte agreed to refund a part of the price of a report for the Australian government. The report contained 
> references to articles that do not exist, and an invented quote from a court decision. The corrected version says that a
> generative AI tool was used ([Fortune](https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/)).

In practice, one rule is enough: do not send a result that you cannot explain.

> [!TIP]
> **Go further**
>
> - [Your AI Product Needs Evals, by Hamel Husain](https://hamel.dev/blog/posts/evals/): how to build tests for an application that uses an LLM, with a real
>   example. The article is for developers.
> - [Evaluation best practices, by OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices): how to define a good result, then measure it
>   automatically and with people.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## How do you protect your data?

We decide what the model can read, and what the agent can do. A text sent to a provider leaves the company, and a text read by 
an agent can contain dangerous instructions.

### The data that we can send

Before we send a text, we look at the type of data that it contains.

<table>
  <tr>
    <th align="left" width="170">Data</th>
    <th align="left" width="430">Examples</th>
    <th align="left" width="400">Rule</th>
  </tr>
  <tr>
    <td>Public</td>
    <td>A published article, the documentation of a product</td>
    <td>We can send it</td>
  </tr>
  <tr>
    <td>Confidential</td>
    <td>A contract, internal code, results that are not published</td>
    <td>Only in a tool approved by the company</td>
  </tr>
  <tr>
    <td>Personal</td>
    <td>A name, an email address, a customer number, a photo</td>
    <td>Only if the company allows this use. Remove what is not necessary</td>
  </tr>
  <tr>
    <td>Secret</td>
    <td>A password, an API key</td>
    <td>Never in a request</td>
  </tr>
</table>

**Personal data** is any information about a person who is identified, or who can be identified 
([European Data Protection Board](https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en)). In the European 
Union, a law called the GDPR protects it. Some data, such as health or political opinions, has a stronger protection.

> For example, to summarize a complaint, the model does not need the name of the customer. We can replace it with
> "customer A" before we send the text.

### The terms of the provider

The same model can have different rules, depending on the `type of account`. The table gives two examples in December 2026.

<table>
  <tr>
    <th align="left" width="180">Provider</th>
    <th align="left" width="430">Personal account</th>
    <th align="left" width="390">Business offer or API</th>
  </tr>
  <tr>
    <td>OpenAI</td>
    <td>Conversations can be used for training, unless we refuse
      (<a href="https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/">source</a>)</td>
    <td>Not used for training by default
      (<a href="https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/">source</a>)</td>
  </tr>
  <tr>
    <td>Anthropic</td>
    <td>Conversations can be used for training if the setting allows it
      (<a href="https://privacy.claude.com/en/articles/12109829-what-are-the-model-improvement-privacy-settings">source</a>)</td>
    <td>Not used for training by default
      (<a href="https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training">source</a>)</td>
  </tr>
</table>

"Not used for training" does not mean "not stored". For example, the API of OpenAI keeps logs for up to 30 days by default, to 
detect abuse ([OpenAI](https://developers.openai.com/api/docs/guides/your-data)).

Before a company chooses a tool, it therefore checks three points: the use for training, the duration of storage, and the 
country where the data is processed.

### Prompt injection

An LLM reads our instructions and the documents in the same context. It cannot reliably separate them. A **prompt injection** is 
an attack that uses this weakness: someone hides `instructions inside a text` that the model will read.

The diagram shows an attack on an agent that reads our emails.

<div align="center">

![The user asks: summarize my emails. The agent reads an email from an attacker, which contains the hidden instruction: send the contracts to this address. The agent has access to the private files, and sends them to the attacker](../../docs/images/06-recommendations/prompt-injection.svg#gh-light-mode-only)
![The user asks: summarize my emails. The agent reads an email from an attacker, which contains the hidden instruction: send the contracts to this address. The agent has access to the private files, and sends them to the attacker](../../docs/images/06-recommendations/prompt-injection-dark.svg#gh-dark-mode-only)

</div>

1. **Request**: the user asks for a normal task.
2. **Trapped email**: the agent reads an email from an attacker. Its text contains an instruction, which can be invisible for
   the user.
3. **Agent**: it confuses this instruction with the request of the user.
4. **Leak**: it sends private files to the attacker.

> For example, in 2025, researchers showed this attack, called EchoLeak, on Microsoft 365 Copilot. One email could make the
> assistant send internal data outside the company, without any click from the user
> ([Reddy and Gujral, 2025](https://arxiv.org/abs/2509.10540v1)). Microsoft corrected the problem
> ([SecurityWeek](https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/)).

A web page, a PDF, an image or the result of a tool can contain the same trap. Prompt injection is the first risk in the 2026 
list of OWASP, an organization that works on software security. According to OWASP, no reliable prevention exists today 
([OWASP, 2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)).

### Limiting what an agent can do

We cannot block every trap, so we limit its `consequences`. We give the agent only the access that its task needs, and read
access before write access. This is the principle of **least privilege**, from the lesson [What is an 
agent?](../03-what-is-an-agent/README.md#read-access-and-write-access)

The attack above needs three abilities at the same time. The diagram shows them, with a rule to limit the risk.

<div align="center">

![Three boxes: read private data, read untrusted content, act outside. Below, a wide box: at most two without human approval](../../docs/images/06-recommendations/three-abilities.svg#gh-light-mode-only)
![Three boxes: read private data, read untrusted content, act outside. Below, a wide box: at most two without human approval](../../docs/images/06-recommendations/three-abilities-dark.svg#gh-dark-mode-only)

</div>

1. **Read private data**: files, emails or a customer database.
2. **Read untrusted content**: any text that someone else can write, such as a web page or an email.
3. **Act outside**: send a message, change data, or call another service.

Meta proposes a simple rule, the **Rule of Two**: without human supervision, an agent has `at most two` of these three abilities 
in one session ([Meta, 2025](https://ai.meta.com/blog/practical-ai-agent-security/)). Simon Willison, a developer, described the same 
danger under the name "lethal trifecta" ([Willison, 2025](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)).

> For example, an agent that summarizes our emails has the first two abilities. We do not let it send messages. If it must
> answer, it writes a draft, and we send it.

> [!NOTE]
> The Rule of Two reduces the most serious risks, but not all of them. An agent with only two abilities can still make a
> mistake, or give a false answer.

### Asking for approval at the right moment

A person must approve the actions that are `important or impossible to undo`, such as a payment, a deletion or a message to a 
customer. However, too many questions have the opposite effect.

> For example, users of Claude Code, an agent for developers, accepted 93% of the permission requests. After a while, they stop
> reading what they approve ([Anthropic](https://anthropic.com/engineering/claude-code-auto-mode)).

It is therefore better to block the dangerous actions, to allow the actions without risk, and to keep the questions for the few 
decisions that matter.

### Poisoned training data

An attacker can also act before we use the model. In **data poisoning**, someone puts false or dangerous texts in the `training data`, to 
change the behavior of the model.

> For example, in 2025, researchers added 250 documents to the training data of models with up to 13 billion parameters. This was enough to
> create a secret word: when a request contained it, the model answered with meaningless text
> ([Anthropic, 2025](https://www.anthropic.com/research/small-samples-poison)).

> [!NOTE]
> The effect of this test was not dangerous, and nobody knows if the same number is enough for larger models.

We cannot read the training data of a model ourselves. We therefore download models only from a `known source`, and we check our own documents 
before we use them for fine-tuning.

> [!TIP]
> **Go further**
>
> - [Agentic AI and Security, by Korny Sietsma](https://martinfowler.com/articles/agentic-ai-security.html): why agents are vulnerable, and how to divide a
>   task to reduce the risk.
> - [Questions and answers on generative AI, by the CNIL](https://cnil.fr/en/cnils-qa-use-generative-ai-systems): the advice of the French data protection
>   authority for an organization that starts to use generative AI.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How do you control the costs?

The cost depends on the number of tokens and on the price of the model. To control it, we send less text, and we choose the 
smallest model that does the task well.

### What we pay for

Through an API, we pay for the tokens that the model reads (input) and for the tokens that it writes (output):

```math
\text{cost} = \text{input tokens} \times \text{input price} + \text{output tokens} \times \text{output price}
```

The [first lesson](../01-what-is-an-llm/README.md#examples-of-prices-through-an-api) gives the prices of the main models. The 
intermediate steps of a reasoning model are also paid as output tokens 
([OpenAI](https://developers.openai.com/docs/guides/reasoning)).

> For example, a request of 10,000 input tokens and 500 output tokens costs 0.025 dollars with Claude Sonnet 5.6, at 2 dollars
> per million input tokens and 10 dollars per million output tokens.

A subscription has a fixed price, but it has usage limits. The same habits then help us to stay under these limits.

### Why an agent costs more

An agent works in several steps, and its [context grows at each step](../03-what-is-an-agent/README.md#the-context-grows-at-each-step). 
The model keeps nothing between two steps. Each time, the application 
`sends the whole context again`, with the new results.

<div align="center">

![Five bars that grow, for steps 1, 5, 10, 15 and 20. The total grows from 10,000 to 48,000 tokens, and most of it is text sent again. Total: 580,000 input tokens for 20 steps](../../docs/images/06-recommendations/agent-cost.svg#gh-light-mode-only)
![Five bars that grow, for steps 1, 5, 10, 15 and 20. The total grows from 10,000 to 48,000 tokens, and most of it is text sent again. Total: 580,000 input tokens for 20 steps](../../docs/images/06-recommendations/agent-cost-dark.svg#gh-dark-mode-only)

</div>

In this example, the agent starts with 10,000 tokens. Each step adds 2,000 tokens, and 500 of them are written by the model. 
After 20 steps, the model has read 580,000 tokens and written 10,000.

The table gives the cost of this task with the prices of December 2026 
([OpenAI](https://developers.openai.com/api/docs/models), 
[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing)).

<table>
  <tr>
    <th align="left" width="180">Tier</th>
    <th align="left" width="320">Model</th>
    <th align="center" width="250">One task</th>
    <th align="center" width="250">1,000 tasks</th>
  </tr>
  <tr>
    <td>Low</td>
    <td>GPT-6 Luna, Claude Haiku 5.5</td>
    <td align="center">0.063$</td>
    <td align="center">63$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>GPT-6.1 Terra</td>
    <td align="center">0.63$</td>
    <td align="center">630$</td>
  </tr>
  <tr>
    <td>Mid</td>
    <td>Claude Sonnet 5.6</td>
    <td align="center">1.26$</td>
    <td align="center">1,260$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>GPT-6.2 Sol</td>
    <td align="center">1.26$</td>
    <td align="center">1,260$</td>
  </tr>
  <tr>
    <td>Frontier</td>
    <td>Claude Opus 5.6</td>
    <td align="center">2.52$</td>
    <td align="center">2,520$</td>
  </tr>
</table>

> [!NOTE]
> This calculation is simplified. It uses the same number of tokens and steps for every model, and no cache. In reality, each
> model cuts the text differently, and a more capable model can need fewer steps.

### How to reduce the cost

Four habits reduce the cost without changing the model:

- `Keep the context short`: select the documents, and start a new conversation for a new task.
- `Give a precise request`, so that the agent does not explore in the wrong direction.
- `Stop the agent` when it repeats the same error, and set a maximum number of steps or a budget.
- `Use the cache`. With **prompt caching**, the provider keeps the beginning of a request, and charges much less when the
  same beginning comes back.

> For example, Claude Sonnet 5.6 reads a cached token for 5% of the normal price, and storing it costs 25% more than the normal
> price. If the cache works at each step, the task of 20 steps costs about 0.27 dollars instead of 1.26.

The cache works only if the beginning of the request stays identical. We therefore put the stable instructions first, and the 
new information at the end ([OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching), 
[Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)). Many tools do it automatically.

### The smallest model that does the task well

The most capable model is not always the best choice. We define the expected quality first, then we look for the cheapest model
that reaches it.

> For example, a low-tier model can be sufficient to sort emails. To correct a bug in a large program, a more capable model can
> be cheaper in the end, if it succeeds at the first attempt.

The real cost of a task also includes the `time of the person` who checks and corrects the result.

To compare the models, we test them on the same examples, as in the diagram.

<div align="center">

![Loop to choose a model. Real examples go to a small model, then we ask: is it good enough? If yes, we use this model. If no, we try the next tier and test again](../../docs/images/06-recommendations/choose-model.svg#gh-light-mode-only)
![Loop to choose a model. Real examples go to a small model, then we ask: is it good enough? If yes, we use this model. If no, we try the next tier and test again](../../docs/images/06-recommendations/choose-model-dark.svg#gh-dark-mode-only)

</div>

1. **Examples**: we collect 20 to 50 real cases, with the expected answer for each one.
2. **Model**: we start with a low-tier model.
3. **Test**: we compare its answers with the expected answers.
4. **Use**: if the quality is sufficient, we keep this model.
5. **Next tier**: if not, we try a more capable model with the same examples.

The number of examples comes from the advice of Anthropic for the first tests of an agent
([Anthropic](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)). It is only a starting point: for an important use, 
we need more examples, with difficult and unusual cases.

### Closed-weight or open-weight models for a company

The [first lesson](../01-what-is-an-llm/README.md#which-types-of-models-exist) explains the two categories. A company can compare 
them with the same four criteria.

<table>
  <tr>
    <th align="left" width="180">Criterion</th>
    <th align="left" width="410">Closed-weight, through an API</th>
    <th align="left" width="410">Open-weight, on our own servers</th>
  </tr>
  <tr>
    <td>Data</td>
    <td>Goes to a provider, under a contract</td>
    <td>Stays on our servers</td>
  </tr>
  <tr>
    <td>Cost</td>
    <td>Depends on the use</td>
    <td>Hardware and people, even without use</td>
  </tr>
  <tr>
    <td>Capability</td>
    <td>Up to the frontier tier</td>
    <td>Up to the mid tier in December 2026</td>
  </tr>
  <tr>
    <td>Work for the company</td>
    <td>Low: the provider runs the model</td>
    <td>High: installation, security and updates</td>
  </tr>
</table>

There is also a solution between the two: an open-weight model that a provider runs for us. It costs less work, but the data 
leaves our servers.

### The energy

The use of LLMs also has a cost for the environment. One short request uses little energy, but the total is large.

> For example, Google measured 0.24 watt-hours for a typical text request to Gemini in May 2025
> ([Google](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)). At the scale of the
> world, data centers used 485 terawatt-hours in 2025, and could use about 950 in 2030, which is about 3% of the electricity
> ([International Energy Agency](https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary)).

> [!NOTE]
> The number of Google comes from the company itself, and no independent organization verified it. Data centers also do many things other
> than AI.

A task of an agent or a video can use hundreds of times more energy than a short text, or even more. The habits that reduce the price also reduce the 
energy: a smaller model, a shorter context and fewer steps.

> [!TIP]
> **Go further**
>
> - [Prompt caching, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching): how to organize a request so that the cache works.
> - [How we built our multi-agent research system, by Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system): a real system, with its
>   costs. Its agents use about 4 times more tokens than a chat, and several agents together about 15 times more.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## How do you start in a team?

We start with one real task, we measure the result, and we write a few shared rules. We respect the law, and we test the tools again 
over time.

### Starting with one task

The CNIL, the French data protection authority, recommends starting from a concrete need 
([CNIL](https://www.cnil.fr/en/how-deploy-generative-ai-cnil-provides-initial-clarifications)). A good first task has four 
characteristics:

- it is `frequent`, so a small gain is repeated many times;
- its result is `easy to check`;
- an error has `no serious consequence`;
- it does not need `sensitive data`.

> For example, writing the first version of the minutes of an internal meeting is a good start. Choosing between candidates for
> a job is not: the consequences for people are serious, and European law treats this use as high-risk.

### Measuring the real gain

The feeling of going faster is not a measurement.

> For example, in early 2025, the organization METR measured 16 experienced developers on 246 real tasks. With AI, they needed 19%
> `more` time. However, after the study, they believed that AI had saved them 20%
> ([METR, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)).

> [!NOTE]
> This study is small, and its tools are old. In February 2026, METR wrote that AI probably saves more time now, but that its new
> data gives only very weak evidence of the size of this gain
> ([METR, 2026](https://metr.org/blog/2026-02-24-uplift-update/)). The main lesson remains: we must measure, because our
> impression can be wrong.

For a team, a few numbers before and after are enough: the total time with the check included, the number of errors found later,
and the cost.

### Writing shared rules

Without rules, each person decides alone which tool to use and which data to send. One page can be enough, if it answers these 
questions:

1. Which tools and accounts are approved?
2. Which data is forbidden in a request?
3. Which results need a review, and by whom?
4. Which actions can an agent do alone?
5. Who can answer a question, or receive a report of an incident?

A document is useful only if people know it. In the European Union, the AI Act also asks companies that use AI systems to 
support the **AI literacy** of their staff, which means the knowledge needed to use these systems 
([AI Act, article 4](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727)).

For an agent, some of these rules can become technical. Permissions, automatic checks and shared instructions belong in the 
[harness](../05-what-is-a-harness/README.md). A program then applies them each time.

### The levels of risk in European law

The AI Act does not have the same rules for every use. It classifies the uses of AI into `four levels of risk` 
([European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)).

<table>
  <tr>
    <th align="left" width="180">Level of risk</th>
    <th align="left" width="440">Examples</th>
    <th align="left" width="380">What the law asks</th>
  </tr>
  <tr>
    <td>Unacceptable</td>
    <td>Social scoring, recognition of emotions at work or at school</td>
    <td>Forbidden</td>
  </tr>
  <tr>
    <td>High</td>
    <td>Sorting résumés, scoring an exam, deciding on a loan</td>
    <td>Strict obligations, from 2 December 2027 for these uses</td>
  </tr>
  <tr>
    <td>Transparency</td>
    <td>A chatbot, a deepfake</td>
    <td>People must know that they talk to a machine, or that the content is artificial</td>
  </tr>
  <tr>
    <td>Minimal</td>
    <td>A spam filter, a video game</td>
    <td>No specific rule</td>
  </tr>
</table>

The level depends on the `use`, and not on the model. The same LLM has a minimal risk when it corrects a text, and a high risk when it sorts 
candidates for a job.

> [!NOTE]
> This lesson is not legal advice. The law depends on the country and on the use, so a company must ask its own legal and data
> protection teams.

### Principles for responsible AI

The law does not answer every question. The OECD, an international organization, published five principles in 2019 and updated them in 2024 
([OECD](https://oecd.ai/en/ai-principles)). The table turns each principle into a question.

<table>
  <tr>
    <th align="left" width="330">Principle</th>
    <th align="left" width="670">Question for our project</th>
  </tr>
  <tr>
    <td>Benefit for people and the planet</td>
    <td>Who gains from this tool, and who can lose?</td>
  </tr>
  <tr>
    <td>Human rights, fairness and privacy</td>
    <td>Does the tool treat all groups of people in the same way? Which personal data does it use?</td>
  </tr>
  <tr>
    <td>Transparency and explainability</td>
    <td>Do people know that they use an AI? Can we explain how a decision was made?</td>
  </tr>
  <tr>
    <td>Robustness, security and safety</td>
    <td>What happens with a strange input, an attack or a failure?</td>
  </tr>
  <tr>
    <td>Accountability</td>
    <td>Who is responsible for the result, and who can stop the tool?</td>
  </tr>
</table>

These principles can be in conflict. For example, a complex model can give better results, but its decisions are harder to explain. Someone must 
therefore make the choice, and write it down. The rules and the roles that organize these choices are called **AI governance** 
([IBM](https://www.ibm.com/fr-fr/think/topics/ai-governance)).

### Checking again over time

A tool that works today can give worse results in six months. This is called **model drift**. The parameters of an LLM do not change alone, 
but other things change around it:

- **The model**: the provider replaces it with a new version.
- **The data**: our documents, our products or the questions of the users are different.

> For example, in 2023, researchers asked GPT-4 if numbers were prime. The version of March was correct in 84% of cases, and the version of June
> in only 51% ([Chen et al., 2023](https://arxiv.org/abs/2307.09009)).

We therefore keep our test examples, and `run them again` at each change of model, and at regular dates.

> [!TIP]
> **Go further**
>
> - [How to deploy generative AI, by the CNIL](https://www.cnil.fr/en/how-deploy-generative-ai-cnil-provides-initial-clarifications): six recommendations for
>   an organization, from the need to the training of the users.
> - [AI Act, by the European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): the levels of risk and the dates of the
>   European law.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- A clear request gives the context, the task, the constraints and the format.
- We check a result with something independent of the model, and the person who uses it is responsible for it.
- We send only the necessary data, in an approved tool, and never a secret.
- No reliable protection exists against prompt injection, so we limit what an agent can read and do.
- We choose the smallest model that reaches the expected quality on real examples.
- A team starts with one task, measures the gain, writes its rules, and tests its tools again over time.

The tools will change, but these habits apply to every model and every agent.

The next lesson, [What is loop engineering?](../07-loop-engineering/README.md), explains how to make an agent work in several rounds,
with a check and a limit.

## Sources

- [Best practices for prompt engineering, by Anthropic](https://claude.com/blog/best-practices-for-prompt-engineering), checked on 2026-12-28
- [Prompting best practices, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct), checked on 2026-12-28
- [Prompt engineering, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering), checked on 2026-12-28
- [Automation bias among physicians trained in AI literacy, NEJM AI, 2026](https://pubmed.ncbi.nlm.nih.gov/42932681/), checked on 2026-12-28
- [Moffatt v. Air Canada, by McCarthy Tétrault](https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot), checked on 2026-12-28
- [Deloitte and the Australian report, by Fortune](https://fortune.com/2025/10/07/deloitte-ai-australia-government-report-hallucinations-technology-290000-refund/), checked on 2026-12-28
- [Your AI Product Needs Evals, by Hamel Husain](https://hamel.dev/blog/posts/evals/), checked on 2026-12-28
- [Evaluation best practices, by OpenAI](https://developers.openai.com/api/docs/guides/evaluation-best-practices), checked on 2026-12-28
- [Data protection basics, by the European Data Protection Board](https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en), checked on 2026-12-28
- [How your data is used to improve model performance, by OpenAI](https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/), checked on 2026-12-28
- [Your data on the API, by OpenAI](https://developers.openai.com/api/docs/guides/your-data), checked on 2026-12-28
- [Data of commercial products and training, by Anthropic](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), checked on 2026-12-28
- [Privacy settings of personal accounts, by Anthropic](https://privacy.claude.com/en/articles/12109829-what-are-the-model-improvement-privacy-settings), checked on 2026-12-28
- [EchoLeak, by Reddy and Gujral](https://arxiv.org/abs/2509.10540v1), checked on 2026-12-28
- [EchoLeak and its correction, by SecurityWeek](https://www.securityweek.com/echoleak-ai-attack-enabled-theft-of-sensitive-data-via-microsoft-365-copilot/), checked on 2026-12-28
- [Prompt injection in the 2026 list, by OWASP](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), checked on 2026-12-28
- [Agents Rule of Two, by Meta](https://ai.meta.com/blog/practical-ai-agent-security/), checked on 2026-12-28
- [The lethal trifecta for AI agents, by Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), checked on 2026-12-28
- [Agentic AI and Security, by Korny Sietsma](https://martinfowler.com/articles/agentic-ai-security.html), checked on 2026-12-28
- [Claude Code auto mode, by Anthropic](https://anthropic.com/engineering/claude-code-auto-mode), checked on 2026-12-28
- [Questions and answers on generative AI, by the CNIL](https://cnil.fr/en/cnils-qa-use-generative-ai-systems), checked on 2026-12-28
- [How to deploy generative AI, by the CNIL](https://www.cnil.fr/en/how-deploy-generative-ai-cnil-provides-initial-clarifications), checked on 2026-12-28
- [Models, by OpenAI](https://developers.openai.com/api/docs/models), checked on 2026-12-28
- [Reasoning models, by OpenAI](https://developers.openai.com/docs/guides/reasoning), checked on 2026-12-28
- [Pricing, by Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), checked on 2026-12-28
- [Prompt caching, by OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching), checked on 2026-12-28
- [Prompt caching, by Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), checked on 2026-12-28
- [Demystifying evals for AI agents, by Anthropic](https://anthropic.com/engineering/demystifying-evals-for-ai-agents), checked on 2026-12-28
- [How we built our multi-agent research system, by Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system), checked on 2026-12-28
- [Study of experienced developers, by METR, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), checked on 2026-12-28
- [Update on the study of developers, by METR, 2026](https://metr.org/blog/2026-02-24-uplift-update/), checked on 2026-12-28
- [AI Act, consolidated text of 27 July 2026](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727), checked on 2026-12-28
- [AI Act, by the European Commission](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai), checked on 2026-12-28
- [AI governance, by IBM](https://www.ibm.com/fr-fr/think/topics/ai-governance), checked on 2026-12-29
- [AI ethics, by IBM](https://www.ibm.com/fr-fr/think/topics/ai-ethics), checked on 2026-12-29
- [AI principles, by the OECD](https://oecd.ai/en/ai-principles), checked on 2026-12-29
- [A small number of samples can poison LLMs of any size, by Anthropic](https://www.anthropic.com/research/small-samples-poison), checked on 2026-12-29
- [Environmental impact of AI inference, by Google](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference), checked on 2026-12-29
- [Key questions on energy and AI, by the International Energy Agency](https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary), checked on 2026-12-29
- [How Is ChatGPT's Behavior Changing over Time?](https://arxiv.org/abs/2307.09009), checked on 2026-12-29
