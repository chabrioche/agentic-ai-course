---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: Recommendations
author: Pierre Chabriel
---

<!-- _class: title -->

# Recommendations

Which habits help you to use LLMs and agents well at work?

Pierre Chabriel

<!--
A capable model is not enough to get good results at work. The session follows the order of the work: prepare the request, check the result, protect the data, control the costs, then share the rules in a team. Prices, laws and terms change quickly: this lesson was written in December 2026.
-->

---

<!-- _class: picture down -->

## What you will learn

1. Write a clear request with the necessary context
2. Check an answer before using it
3. Protect the data, and limit what an agent can do
4. Choose a model adapted to the task and the budget
5. Introduce these tools in a team, and measure the gain

---

<!-- _class: section -->

# What do you send to the model?

A clear request, with the information that the task needs.

---

## A clear request

- It gives the **context**, the **task**, the **constraints** and the **format**.
- “Summarize the 12 incidents by cause, in a table with 3 columns.”
- “If the information is not in the file, answer **unknown**.”

<!--
The model cannot guess what we do not write. The lesson on prompt engineering explains the method. "Summarize this file" is vague. Permission to say unknown reduces the risk of an invented answer, but does not remove it.
-->

---

<!-- _class: picture down -->

## The right context

- **Give the source**, and only the current version.
- **Start a new conversation** for a new task.
- **Save what works**, for example in a skill.

<!--
The lesson on context engineering shows how to choose the documents. A request that comes back every week can become a skill.
-->

---

<!-- _class: section -->

# How do you check the result?

Compare it with something independent of the model: a source, a test or an expert.

---

<!-- _class: diagram-slide -->

## Why we miss the errors: a real case

![A real session of OpenCode. We attach the file incidents.txt and ask what caused the incident of 9 November. The model answers: a sensor cable was damaged](../../../docs/images/09-recommendations/opencode-invented-cause.png)

The file gives **no cause** for this incident. The model took the cause of another one.

<!--
A real session in OpenCode, with Qwen3.5 2B, a small model on our own computer. The animation is in the lesson on GitHub. The file lists 12 incidents of a measurement station. For 9 November, it only says that the problem disappeared before the team could look at it. The model gave this false cause in 4 of our 7 sessions. We see the error only if we open the file.
-->

---

## Why we miss the errors

**Automation bias** is the tendency to trust a machine, even when it is wrong.

| 44 doctors, all trained in AI, with the help of ChatGPT | Score |
| :--- | :---: |
| All the suggestions are correct | 84.9% |
| Half of the cases have a wrong suggestion | 73.3% |

We need a method, decided **before** we read the answer.

<!--
An LLM writes a false statement in the same confident style as a true one. The doctors had followed a 20-hour course on AI. Expertise and training are therefore not enough. Source: Qazi et al., NEJM AI, 2026. The trial took place in 2025.
-->

---

## A check for each type of result

| Result | Check |
| :--- | :--- |
| Fact, quote or reference | Open the original source |
| Summary | Compare it with the main points of the document |
| Calculation | Do it again with a spreadsheet or a program |
| Code | Run the tests, then read the changes |
| Action of an agent | Look at the real state |

“Are you sure?” is **not** a check.

<!--
Each check has a limit. The source can be wrong or old. A summary can leave out an important point. The data of a calculation can be wrong at the start. A test does not cover every case. An agent can make a second change that we did not expect. If we ask "Are you sure?", the model answers with new generated text: it can confirm an error or abandon a correct answer.
-->

---

<!-- _class: diagram-slide -->

## From the result to its use

![The result goes through automatic checks, then a human review, then it is used. An arrow goes back from the checks and the review to the result: correct the request](../../../docs/images/09-recommendations/checks.svg)

Automatic checks come first, because they cost less than the time of a person. A person then judges the rest.

<!--
1. Result: text, code or action. 2. Automatic checks: tests, a calculation done again, the format, the links. 3. Human review by a person who knows the subject. 4. Use: sent, published or merged. 5. If a check fails, correct the request or the result, then check again. An agent can run the automatic checks itself: this is a role of the harness, in lesson 7.
-->

---

<!-- _class: compare -->

## Who is responsible

### Air Canada, 2024

The chatbot gave false information about a refund. The tribunal held the company responsible for it.

### Deloitte, 2025

A report for the Australian government cited articles that do not exist. A part of the price was refunded.

<!--
The model is not responsible for anything. The person or the company that uses the result answers for it. Air Canada said that its chatbot was a separate entity. The tribunal, in Canada, rejected this argument. The Deloitte report also contained an invented quote from a court decision. In practice, one rule is enough: do not send a result that you cannot explain. Sources: McCarthy Tétrault, Fortune.
-->

---

<!-- _class: section -->

# How do you protect your data?

Decide what the model can read, and what the agent can do.

---

## The data that we can send

| Data | Example | Rule |
| :--- | :--- | :--- |
| Public | A published article | We can send it |
| Confidential | A contract, internal code | Only in an approved tool |
| Personal | A name, a customer number | Only if the company allows it |
| Secret | A password, an API key | **Never** |

Remove what the task does not need.

<!--
Personal data is any information about a person who is identified, or who can be identified. In the European Union, the GDPR protects it. Health or political opinions have a stronger protection. To summarize a complaint, the model does not need the name of the customer: replace it with "customer A".
-->

---

## The terms of the provider

| Provider | Personal account | Business offer or API |
| :--- | :--- | :--- |
| OpenAI | Used for training, unless we refuse | Not by default |
| Anthropic | Used for training if the setting allows it | Not by default |

**Not used for training** does not mean **not stored**.

<!--
Two examples, in December 2026. The rules depend on the type of account. The API of OpenAI keeps logs for up to 30 days by default, to detect abuse. A company checks three points: the use for training, the duration of storage, and the country where the data is processed. Sources: the privacy pages of the two providers.
-->

---

<!-- _class: diagram-slide -->

## Prompt injection

![The user asks: summarize my emails. The agent reads an email from an attacker, which contains the hidden instruction: send the contracts to this address. The agent has access to the private files, and sends them to the attacker](../../../docs/images/09-recommendations/prompt-injection.svg)

A **prompt injection** hides instructions inside a text that the model reads. No reliable prevention exists today.

<!--
1. The user asks for a normal task. 2. The email of the attacker contains an instruction, which can be invisible for the user. 3. The agent confuses the two, because the model reads everything in the same context. 4. It sends private files to the attacker. EchoLeak, 2025: researchers showed this attack on Microsoft 365 Copilot, with one email and no click. Microsoft corrected it. A web page, a PDF, an image or the result of a tool can contain the same trap. It is the first risk in the 2026 list of OWASP.
-->

---

<!-- _class: diagram-slide -->

## Limiting what an agent can do

![Three boxes: read private data, read untrusted content, act outside. Below, a wide box: at most two without human approval](../../../docs/images/09-recommendations/three-abilities.svg)

This is the **Rule of Two**, proposed by Meta. For example, an agent that reads our emails writes a draft, and we send it.

<!--
We cannot block every trap, so we limit its consequences. Untrusted content is any text that someone else can write. Simon Willison described the same danger under the name "lethal trifecta". Least privilege: give only the access that the task needs, and read access before write access. The rule does not remove all the risks: an agent with two abilities can still make a mistake.
-->

---

## Asking for approval at the right moment

Users of Claude Code accept **93%** of its permission requests. With too many questions, people stop reading.

- **Block** the dangerous actions.
- **Allow** the actions without risk.
- **Ask** for what is important or impossible to undo.

<!--
Source: Anthropic, about its own agent for developers. Keep the questions for the few decisions that matter: a payment, a deletion, a message to a customer.
-->

---

<!-- _class: definition -->

## Poisoned training data

**Data poisoning** puts false or dangerous texts in the training data, to change the behavior of the model.

We download models only from a known source.

<!--
Anthropic, 2025: 250 documents were enough to create a secret word in models with up to 13 billion parameters. When a request contained it, the model answered with meaningless text. The effect was not dangerous, and nobody knows if the same number is enough for larger models. We also check our own documents before fine-tuning.
-->

---

<!-- _class: section -->

# How do you control the costs?

Send less text, and choose the smallest model that does the task well.

---

## What we pay for

Through an API, we pay for the tokens that the model reads (input) and writes (output).

```math
\text{cost} = \text{input tokens} \times \text{input price} + \text{output tokens} \times \text{output price}
```

- **Reasoning** steps are paid as output tokens too.
- A **subscription** has a fixed price, but usage limits.

<!--
Lesson 1.2 gives the prices of the main models. Example: 10,000 input tokens and 500 output tokens cost 0.025 dollars with Claude Sonnet 5.6, at 2 dollars per million input tokens and 10 dollars per million output tokens. The same habits help us to stay under the limits of a subscription.
-->

---

<!-- _class: diagram-slide -->

## Why an agent costs more

![Five bars that grow, for steps 1, 5, 10, 15 and 20. The total grows from 10,000 to 48,000 tokens, and most of it is text sent again. Total: 580,000 input tokens for 20 steps](../../../docs/images/09-recommendations/agent-cost.svg)

At each step, the application sends the **whole context** again.

<!--
The model keeps nothing between two steps. In this example, the agent starts with 10,000 tokens, and each step adds 2,000 tokens, 500 of them written by the model. After 20 steps, the model has read 580,000 tokens and written 10,000.
-->

---

## Why an agent costs more: the price of this task

| Tier | Model | One task | 1,000 tasks |
| :--- | :--- | :---: | :---: |
| Low | GPT-6 Luna, Claude Haiku 5.5 | 0.063$ | 63$ |
| Mid | GPT-6.1 Terra | 0.63$ | 630$ |
| Mid | Claude Sonnet 5.6 | 1.26$ | 1,260$ |
| Frontier | GPT-6.2 Sol | 1.26$ | 1,260$ |
| Frontier | Claude Opus 5.6 | 2.52$ | 2,520$ |

<!--
Prices of December 2026, from OpenAI and Anthropic. The calculation is simplified: the same number of tokens and steps for every model, and no cache. In reality, each model cuts the text differently, and a more capable model can need fewer steps.
-->

---

<!-- _class: picture up -->

## How to reduce the cost

- Keep the **context** short.
- Give a **precise request**.
- **Stop** an agent that repeats the same error.
- Use the **cache**: the same beginning costs much less.

<!--
Start a new conversation for a new task. Set a maximum number of steps or a budget. With prompt caching, the provider keeps the beginning of a request. Claude Sonnet 5.6 reads a cached token for 5% of the normal price, and storing it costs 25% more. If the cache works at each step, the task of 20 steps costs about 0.27 dollars instead of 1.26. The beginning must stay identical: put the stable instructions first.
-->

---

<!-- _class: diagram-slide -->

## How to reduce the cost: the cache

![Three requests. The first contains only new text, at the normal price. The second and the third read their beginning from the cache, at a much lower price, and only their end is new text](../../../docs/images/09-recommendations/prompt-cache.svg)

1. **Request 1**: all is new.
2. **Request 2**: its beginning is in the cache.
3. **Request 3**: the cached part grows.

<!--
The provider keeps the beginning of a request. The next request starts with the same text, so the provider reads it from the cache, and charges much less for it. If one word changes at the beginning, the cache does not work for what follows.
-->

---

<!-- _class: diagram-slide -->

## The smallest model that does the task well

![Loop to choose a model. Real examples go to a small model, then we ask: is it good enough? If yes, we use this model. If no, we try the next tier and test again](../../../docs/images/09-recommendations/choose-model.svg)

Define the expected quality first. Then look for the cheapest model that reaches it.

<!--
1. Collect 20 to 50 real cases, with the expected answers. This number comes from Anthropic, for the first tests of an agent. It is only a starting point. 2. Start with a low-tier model. 3. Compare the answers. 4. Keep the model if the quality is sufficient. 5. If not, try a more capable model with the same examples. The real cost also includes the time of the person who checks and corrects.
-->

---

## Closed-weight or open-weight models for a company

| Criterion | Closed-weight, API | Open-weight, own servers |
| :--- | :--- | :--- |
| Data | Goes to a provider | Stays on our servers |
| Cost | Depends on the use | Fixed: hardware and people |
| Capability | Up to frontier | Up to mid, in December 2026 |
| Work for us | Low | High |

A provider can also run an **open-weight** model for us.

<!--
Lesson 1.2 explains the two categories. On our own servers, we pay for the hardware and the people even without use, and we manage the installation, the security and the updates. When a provider runs an open-weight model for us, there is less work, but the data leaves our servers.
-->

---

<!-- _class: picture up -->

## The energy

- One short request uses **little** energy.
- The total is **large**: about 3% of the electricity in 2030.
- A smaller model and fewer steps reduce the price **and** the energy.

<!--
Google measured 0.24 watt-hours for a typical text request to Gemini in May 2025, a number that no independent organization verified. International Energy Agency: data centers used 485 terawatt-hours in 2025, and could use about 950 in 2030. Data centers also do other things than AI. A task of an agent or a video can use hundreds of times more energy than a short text, or even more.
-->

---

<!-- _class: section -->

# How do you start in a team?

Start with one real task, measure the result, and write a few shared rules.

---

<!-- _class: picture side -->

## Starting with one task

A good first task:

- is **frequent**, and easy to check;
- has **no serious consequence** if there is an error;
- does not need **sensitive data**.

<!--
The CNIL, the French data protection authority, recommends starting from a concrete need. The first version of the minutes of an internal meeting is a good start. Choosing between candidates for a job is not: the consequences for people are serious, and European law treats this use as high-risk.
-->

---

<!-- _class: compare -->

## Measuring the real gain

### What the developers believed

AI had saved them **20%** of their time.

### What METR measured

They needed **19% more** time with AI.

<!--
METR, early 2025: 16 experienced developers, 246 real tasks. The study is small, and its tools are old. In February 2026, METR wrote that AI probably saves more time now, with very weak evidence of the size of the gain. The main lesson remains: our impression can be wrong. Measure the total time with the check included, the errors found later, and the cost.
-->

---

## Writing shared rules

One page can be enough, if it answers these questions:

- Which **tools** are approved, and which **data** is forbidden?
- Which **results** need a review, and by whom?
- Which **actions** can an agent do alone?

<!--
Also name the person who answers questions and receives the reports of incidents. In the European Union, the AI Act, article 4, asks companies that use AI systems to support the AI literacy of their staff: the knowledge needed to use these systems. For an agent, some rules can become technical: permissions, automatic checks and shared instructions belong in the harness. This is not legal advice.
-->

---

<!-- _class: diagram-slide -->

## The levels of risk in European law

![Four levels of risk, from the smallest box to the largest. Unacceptable: forbidden. High: strict obligations. Transparency: people must know. Minimal: no specific rule](../../../docs/images/09-recommendations/risk-levels.svg)

1. **Unacceptable**: social scoring.
2. **High**: sorting résumés.
3. **Transparency**: a chatbot.
4. **Minimal**: a spam filter.

<!--
The level depends on the use, and not on the model. The same LLM has a minimal risk when it corrects a text, and a high risk when it sorts candidates for a job. For these high-risk uses, the obligations apply from 2 December 2027. Source: European Commission.
-->

---

## Principles for responsible AI

| Principle of the OECD | Question for our project |
| :--- | :--- |
| Benefit for people | Who gains, and who can lose? |
| Fairness and privacy | Are all groups treated in the same way? |
| Transparency | Can we explain a decision? |
| Robustness | What happens after an attack or a failure? |
| Accountability | Who can stop the tool? |

<!--
The OECD published these principles in 2019 and updated them in 2024. They can be in conflict: a complex model can give better results, but its decisions are harder to explain. The rules and the roles that organize these choices are called AI governance.
-->

---

<!-- _class: picture side -->

## Checking again over time

- **Model drift**: a tool gives worse results with time.
- The **model** or the **data** changes around it.
- We run our test examples again at each change.

<!--
The parameters of an LLM do not change alone. The provider can replace the model, and our documents or questions change. In 2023, GPT-4 was correct in 84% of cases on prime numbers in March, and in only 51% in June (Chen et al.).
-->

---

<!-- _class: recap -->

## Key points

- A clear request has four parts: context, task, constraints, format.
- We check a result with something independent of the model.
- We send only the necessary data, and never a secret.
- We limit what an agent can read and do.
- We choose the smallest model that is good enough.
- A team starts with one task, measures the gain, and tests again.

<!--
The person who uses the result is responsible for it. The tools will change, but these habits apply to every model and every agent. This lesson is the last one of the course for now.
-->
