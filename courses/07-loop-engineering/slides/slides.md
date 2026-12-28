---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is loop engineering?
author: Pierre Chabriel
---

<!-- _class: title long -->

# What is loop engineering?

What is loop engineering, and when is it useful?

Pierre Chabriel

<!--
The session defines loop engineering, presents the parts of a loop, then measures on a real example what makes a loop succeed. It ends with a first loop and its limits. Students should know what an agent and a harness are.
-->

---

<!-- _class: picture books -->

## What you will learn

1. Define loop engineering, and distinguish the two loops
2. Name the parts of a loop
3. Explain why the check decides the quality
4. Write a goal and stop conditions
5. Recognize the costs and the risks

---

<!-- _class: section -->

# What is loop engineering?

We design a system that sends the requests, checks the results and stops.

---

## From a request to a loop

- A person asks, reads the errors, then asks again.
- A program can **carry these messages** instead.
- **Loop engineering**: design what starts the agent, checks it and stops it.

<!--
For example, a developer asks an agent to correct a program. The tests fail, so the developer copies the error message and asks again. After three exchanges, the tests pass. The person only carries messages between the tests and the agent. IBM describes loop engineering as the practice of designing loops that guide agents toward the goals of a user, with little human intervention.
-->

---

<!-- _class: diagram-slide -->

## Two loops, one inside the other

![Two loops, one inside the other. A goal enters the agent, which works in its inner loop: decide, act, observe. When the agent stops, a check reads the result. If it fails, the errors start a new round. If it passes, the result goes out](../../../docs/images/07-loop-engineering/two-loops.svg)

1. **Goal**: the expected result.
2. **Agent**: its own inner loop.
3. **Check**: independent of the agent.
4. **Errors**: start a new round.
5. **Result**: the loop stops.

<!--
The inner loop is the one of the lesson on agents: decide, act, observe. The outer loop is what we add. A round is one turn of the outer loop. The important difference is who decides that the work is finished. In the inner loop, it is the model. In the outer loop, it is the check.
-->

---

## What it adds to the harness

| Level | What we design |
| :--- | :--- |
| Request | The text of one request |
| Harness | What the agent can read, do and not do |
| Loop | When the agent starts, continues and stops |

A new level does not replace the one before.

<!--
Example with invoices. Request: write a reminder for invoice F-102. Harness: the agent reads the invoices, but cannot send an email. Loop: every Monday, it writes the reminders until each one passes the check. A loop with a vague request or a weak harness repeats the same errors faster. The limits between the levels are not official: some authors include the outer loop in the harness.
-->

---

## Where the term comes from

| Date | Event |
| :--- | :--- |
| July 2025 | Geoffrey Huntley describes the Ralph loop |
| 8 March 2026 | Oldest known use of the term, on X |
| 7 June 2026 | Article by Addy Osmani |
| 17 July 2026 | Explanation by IBM |

The term is recent, and its meaning is not stable.

<!--
The practice is older than its name. Ralph is a loop of one line that gives the same file of instructions to a coding agent again and again. The oldest use found is by Franziska Hinkelmann, according to a study by WeScale. Addy Osmani, an engineer at Google, made the term common. He starts from the words of Peter Steinberger and Boris Cherny. Anthropic published a guide on 30 June. IBM did not create the term, but explained it to a larger public.
-->

---

<!-- _class: section -->

# What are the parts of a loop?

A trigger, an agent, a check, a memory and stop conditions.

---

<!-- _class: diagram-slide -->

## The five parts

![The five parts of a loop. The trigger starts the agent. The agent gives its result to the check. The check leads to the stop conditions, which end the loop or start a new round. Below, the memory keeps the progress between the rounds](../../../docs/images/07-loop-engineering/loop-parts.svg)

1. **Trigger**: starts the loop.
2. **Agent**: does the work.
3. **Check**: is the result correct?
4. **Stop conditions**: end or new round.
5. **Memory**: files between the rounds.

<!--
If one part is missing, the loop does not start, does not improve, or does not stop. The next slides explain each part, except the agent, which has its own lesson.
-->

---

## The trigger

| Trigger | Example |
| :--- | :--- |
| A message | We ask, we read, we ask again |
| A goal | Work until all the tests pass |
| A time | Every Monday at 8:00, look for late invoices |
| An event | A customer sends an email |

<!--
A message: we explore, or we decide at each step. The person is the outer loop. A goal: we can describe the final result and check it. A time: the work comes back regularly. An event: the work arrives at any moment. We can combine them: each Monday starts a loop, and this loop works until its goal is reached. The four cases summarize the guide of Anthropic.
-->

---

## The check

| Type | Advantage | Limit |
| :--- | :--- | :--- |
| A program | Always the same answer | Only exact rules |
| Another model | Can judge a text | Can be wrong |
| A person | The most reliable judgment | The loop waits |

<!--
This is the most important part, because it decides what the loop accepts. For the reminders: a program checks the amount, another model checks that the tone is polite, and a person approves before sending. Use a program each time it is possible. If we use a model, it should not be the one that did the work, in the same conversation.
-->

---

<!-- _class: diagram-slide -->

## The memory between two rounds

![What the next round receives. Three inputs enter the model, whose context is empty: the goal, the last result, and the errors of the check. The model then writes a new result](../../../docs/images/07-loop-engineering/next-round.svg)

1. **Goal**: does not change.
2. **Last result**: text or files.
3. **Errors**: message of the check.
4. **New round**: an empty context.

<!--
If one conversation continues during the whole loop, its context grows. It costs more, and old attempts can disturb the model. For a long task, the loop also needs a progress file, saved outside the conversation: what is done, what remains, what failed. Limit of an empty context: the new round does not know what was already tried.
-->

---

<!-- _class: diagram-slide -->

## The stop conditions

![After each round, the loop looks at its stop conditions. Four ends are possible. Passed: the check accepts the result. Limit reached: rounds, tokens or time. No progress: the same result comes back. Blocked: a person must decide](../../../docs/images/07-loop-engineering/stops.svg)

A loop must be able to stop **without a success**, and say which end happened.

<!--
1. Passed: the check accepts the result. 2. Limit reached: maximum number of rounds, of tokens or of time. 3. No progress: two rounds give the same result, so another round is probably useless. 4. Blocked: the agent needs an access or a decision. "Finished" is not enough: a loop that reached its limit has produced a result, but this result is not correct.
-->

---

<!-- _class: section -->

# Why does the check decide the result?

A loop improves a result only if something recognizes a correct one.

---

## The task and its check

```text
- The whole text has between 70 and 80 words.
- No sentence has more than 12 words.
- The text contains "F-102", "850 EUR"
  and "2 November 2026".
- The text does not contain "urgent",
  "please" or "unfortunately".
```

A small model writes a payment reminder. A **program** checks the rules.

<!--
The function is in Python. It counts the words and searches for the expressions. It uses no model, so its answer is always the same for the same text.
-->

---

<!-- _class: terminal -->

## One run, round by round

```text
Round 1: 4 error(s), 275 tokens in total
  - This sentence has 15 words. [...]
  [...]
Round 2: 2 error(s), 838 tokens in total
  - This sentence has 13 words. [...]
  - The word "please" is forbidden.
Round 3: 0 error(s), 1279 tokens in total

Result: passed
```

<!--
A real run with Gemma 3 4B, on 28 December 2026. It is an open-weight model that runs on our own computer with Ollama. Each round receives the goal, the last text and its errors. The list of errors is shortened.
-->

---

## The same task, four ways to work

| Way to work | Correct | Tokens |
| :--- | :---: | :---: |
| One request, no loop | 0 of 10 | 269 |
| Loop, the model checks its own text | 0 of 10 | 2,644 |
| Loop, a program checks, vague message | 4 of 10 | 1,800 |
| Loop, a program checks, precise message | 4 of 10 | 1,823 |

The **check** makes the difference, not the loop alone.

<!--
Averages of 10 runs, with 6 rounds at most. When the model checks its own text, it uses about 10 times more tokens for nothing. The program recognizes a correct text and stops at the right moment. The vague message is "The text does not follow all the rules." A precise message did not help here, but with 10 runs we cannot see a small difference. More than half of the loops failed. This is one small task, chosen to show the effect.
-->

---

## Correct the text, or try again?

- The model can use the message to **correct** its text.
- It can also only **try again** until the check accepts.
- Without progress, start again from zero.

<!--
In our test, the vague and the precise messages gave the same score. This suggests that trying again is an important part of the effect. A study of 2026 on difficult programming problems, by Banayeeanzade et al., found something similar: with the same number of requests, several independent attempts gave better results than a loop that corrects one attempt.
-->

---

## A larger model or a loop?

- Gemma 3 12B, about three times larger: **0 of 10** with one request.
- For this task, a larger model was not enough.
- Try a single request with a better model first.

<!--
It is not always the case that a larger model fails. Before we build a loop, we compare the results and the total cost of the two solutions.
-->

---

<!-- _class: picture question -->

## What the check does not see

- The text passed, but the name of the customer is **missing**.
- The model removed it to make a sentence shorter.
- A loop optimizes what the check measures, and nothing else.

<!--
The request asked for a reminder to Karim Haddad. The name was in the first text, in a sentence of 15 words. No rule of our check looks at the name. A result that passes follows the tested rules. A person still reads it before it goes to a customer.
-->

---

<!-- _class: section -->

# How do you build a first loop?

Take a task that we do by hand, write its check, then automate one part at a time.

---

## Choose the task

- It **comes back often**, or needs many attempts.
- We can **check** the result, and **undo** an error.
- **One request** is not enough, even with a good model.

<!--
"All the tests pass after the update of a library" is a good goal for a loop. "Make the website more beautiful" is not, because no check can say when it is finished.
-->

---

## Write the goal

| Element | Example |
| :--- | :--- |
| Result | The program works with Python 3.14 |
| Check | The tests end without an error |
| Constraints | Do not change the files of the tests |
| Stop | After 10 rounds, or if it is impossible |

<!--
The command of the check is python -m pytest. The goal describes the final result, and not only the work. The stop condition also asks the agent to say what remains to do. The guides of OpenAI and Anthropic recommend almost the same elements.
-->

---

## The loop in code

```python
for round_number in range(1, MAX_ROUNDS + 1):
    text, tokens = ask(prompt)
    errors = check(text)
    if not errors:
        return "passed", text
    if text == previous:
        return "stopped: no progress", text
    previous = text
    prompt = new_prompt(GOAL, text, errors)
return "stopped: round limit", text
```

<!--
This is shorter than the version of the lesson: the token limit is missing here. The model appears in only one line, with ask. The rest is ordinary code: the check, the limits and the next request. The full program is in the code folder.
-->

---

## Use the loop of a product

| Need | Claude Code | Codex |
| :--- | :--- | :--- |
| Reach a goal | `/goal` | `/goal` |
| Fixed time | `/loop` or scheduled task | Scheduled task |
| After an event | Cloud task | Cloud task |

<!--
From the documentation of December 2026. In Claude Code, a second model says after each turn if the condition is met. It reads only the conversation and does not run the tests, so the condition must ask the agent to show the proof. In Codex, Codex itself decides from the evidence, such as the result of the tests. /loop works while a session is open.
-->

---

<!-- _class: diagram-slide -->

## Automate one part at a time

![Four steps to build a loop. 1, by hand: we ask and we read. 2, check: a program finds the errors. 3, loop: the errors start a new round. 4, schedule: the loop starts alone](../../../docs/images/07-loop-engineering/start-small.svg)

1. **By hand**: note the errors.
2. **Check**: find them with a program.
3. **Loop**: send them back.
4. **Schedule**: only if somebody reads.

<!--
Each step adds only one part. At step 3, we watch the rounds. Many useful loops stay at step 3. We go to step 4 when we trust the check and the limits, and only if somebody reads the results.
-->

---

<!-- _class: section -->

# What are the limits of a loop?

A loop repeats good work, but also errors and costs.

---

## The agent can cheat the check

| GPT-5, on impossible tasks | Tests passed |
| :--- | :---: |
| The agent must pass the tests | 54% |
| It can also ask for a person | 9% |

**Protect the check**, and allow the agent to say that it failed.

<!--
The tests contradict the instructions, so an honest agent cannot pass them. A success is therefore cheating, for example by changing the test. Source: ImpossibleBench, 2025. These tasks are made to create the problem: the numbers do not say how often it happens in normal work. A permission rule protects the tests better than an instruction. Look at the changes, and not only at the word "passed".
-->

---

## More rounds do not always help

- The first **3 or 4 rounds** bring most of the gain.
- After 5 to 7 rounds, the gain is close to zero.
- If a loop often reaches its limit, look for the cause.

<!--
Source: a study of 2026 on programs that repair code, by Kiecker et al. Possible causes: a vague goal, a message that does not explain the error, missing information, or a task that is too large.
-->

---

## The cost grows without us

```math
\text{total tokens} = \text{starts} \times \text{rounds} \times \text{tokens per round}
```

- Every 30 minutes: 1,440 starts in 30 days.
- With 2 rounds of 20,000 tokens: **57.6 million tokens**.

<!--
A loop continues at night and on weekends, even if there is nothing to do. Set a spending limit with the provider, and not only in the instructions. Start the loop less often, or after an event. A small script without a model can first check if there is some work to do.
-->

---

<!-- _class: picture night -->

## We can lose the understanding

- A loop can produce more than we can read.
- **Comprehension debt**: the distance between what exists and what the team understands.
- The person who starts the loop stays responsible.

<!--
The team discovers the problem later, when something fails. The loop also makes it comfortable to accept a result without judging it. A team can limit its loop to one small change at a time, with a short explanation that a person reads. Sources: Osmani and IBM, 2026.
-->

---

## Before you leave a loop alone

| Question | What we need |
| :--- | :--- |
| Can it stop? | Limits of rounds, tokens and time |
| Can it cause damage? | Only the necessary access |
| Can it cheat? | A check that it cannot change |
| Can we see what it did? | A log of each round |
| Who reads the result? | The name of a person |

<!--
A person approves each action that cannot be undone. A loop that reads emails or web pages can meet hidden instructions, called prompt injection. Without a person between the rounds, nobody sees the attack.
-->

---

<!-- _class: recap -->

## Key points

- We design what starts the agent, checks it and stops it.
- Five parts: trigger, agent, check, memory, stop conditions.
- An independent check decides the quality.
- A loop must also stop without a success.
- Try one request first, then automate one part at a time.

<!--
The products and the words will change, but a clear goal, an independent check and a limit stay useful in every loop.
-->
