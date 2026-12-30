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
The session defines loop engineering, presents the parts of a loop, then shows with examples in OpenCode why the check decides the result. It ends with a first loop and its limits. Students should know what an agent and a harness are.
-->

---

<!-- _class: picture down -->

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
For example, a developer asks an agent to correct a program. The tests fail, so the developer copies the error message and asks again. After three exchanges, the tests pass. The person only carries messages between the tests and the agent.
-->

---

<!-- _class: diagram-slide -->

## Two loops, one inside the other

![Two loops, one inside the other. A goal enters the agent, which works in its inner loop: decide, act, observe. When the agent stops, a check reads the result. If it fails, the errors start a new round. If it passes, the result goes out](../../../docs/images/08-loop-engineering/two-loops.svg)

**Figure.** Two loops. The inner loop is inside the agent, and the outer loop goes from the check back to the agent.

<!--
Goal: the expected result. Agent: its own inner loop. Check: independent of the agent. Errors: start a new round. Result: the loop stops. The inner loop is the one of the lesson on agents: decide, act, observe. The outer loop is what we add. A round is one turn of the outer loop. The important difference is who decides that the work is finished. In the inner loop, it is the model. In the outer loop, it is the check.
-->

---

<!-- _class: diagram-slide -->

## What it adds to the harness: four levels

![Four levels, one inside the other. The prompt is one request. Around it, the context is what the model reads. Then the harness is what the agent can do. Outside, the loop decides when the agent starts and stops](../../../docs/images/08-loop-engineering/four-levels.svg)

**Figure.** Four levels, from the smallest to the largest. Each level contains the ones inside it.

<!--
Each level contains the ones before it. We go from the inside to the outside: the prompt, the context, the harness, then the loop. Each one has its own lesson in this course.
-->

---

<!-- _class: section -->

# What are the parts of a loop?

A trigger, an agent, a check, a memory and stop conditions.

---

<!-- _class: diagram-slide -->

## The five parts

![The five parts of a loop. The trigger starts the agent. The agent gives its result to the check. The check leads to the stop conditions, which end the loop or start a new round. Below, the memory keeps the progress between the rounds](../../../docs/images/08-loop-engineering/loop-parts.svg)

**Figure.** The five parts of a loop. The check and the stop rule write in the memory, and the next round reads it.

<!--
Trigger: starts the loop. Agent: does the work. Check: is the result correct?. Stop conditions: end or new round. Memory: files between the rounds. If one part is missing, the loop does not start, does not improve, or does not stop. The next slides explain each part, except the agent, which has its own lesson.
-->

---

<!-- _class: diagram-slide -->

## The memory between two rounds

![What the next round receives. Three inputs enter the model, whose context is empty: the goal, the last result, and the errors of the check. The model then writes a new result](../../../docs/images/08-loop-engineering/next-round.svg)

**Figure.** What a new round receives. The three texts on the left are all that the agent knows.

<!--
Goal: does not change. Last result: text or files. Errors: message of the check. New round: an empty context. If one conversation continues during the whole loop, its context grows. It costs more, and old attempts can disturb the model. For a long task, the loop also needs a progress file, saved outside the conversation: what is done, what remains, what failed. Limit of an empty context: the new round does not know what was already tried.
-->

---

<!-- _class: diagram-slide -->

## The stop conditions

![After each round, the loop looks at its stop conditions. Four ends are possible. Passed: the check accepts the result. Limit reached: rounds, tokens or time. No progress: the same result comes back. Blocked: a person must decide](../../../docs/images/08-loop-engineering/stops.svg)

**Figure.** The four ways a loop stops. If none of them happens, a new round starts.

<!--
A loop must be able to stop without a success, and say which end happened. 1. Passed: the check accepts the result. 2. Limit reached: maximum number of rounds, of tokens or of time. 3. No progress: two rounds give the same result, so another round is probably useless. 4. Blocked: the agent needs an access or a decision. "Finished" is not enough: a loop that reached its limit has produced a result, but this result is not correct.
-->

---

<!-- _class: section -->

# Why does the check decide the result?

A loop improves a result only if something recognizes a correct one.

---

<!-- _class: diagram-slide -->

## The request and its check

![An example of a session in OpenCode. We ask for 25 words or less. The agent edits the note and gives its new text. The command wc then counts 29 words](../../../docs/images/08-loop-engineering/opencode-check.png "393 1069")

**Example of a session.** The agent presents its work as finished. The command counts **29 words**.

<!--
The file note.txt describes the measurement of a vibration in 59 words. We ask for 25 words or less, with the sampling rate and the frequency of the peak. The agent presents its work as finished, but the command wc counts 29 words. The command uses no model: for the same file, it always gives the same number. An example with Qwen3.5 2B, a small model that runs on our own computer.
-->

---

<!-- _class: diagram-slide -->

## The error goes back to the agent

![The rest of the same session. We send the error to the agent. It edits the file again, and the command wc counts 19 words](../../../docs/images/08-loop-engineering/opencode-correction.png "623 1299")

**Example of a session.** After one round, the file has **19 words**: the check passes.

<!--
This is one round of a loop. The file now has 19 words, and the check passes. Here, a person carries the error. In one of our tests with the same messages, the second text still had 34 words.
-->

---

## Who checks the result?

- The model that made the error is a **weak check** of its own work.
- Without external information, a correction can make the result worse.
- The check must bring **new information**.

<!--
Source: Huang et al., 2023, on reasoning problems. New information is the result of a command, a test, or the opinion of a person.
-->

---

<!-- _class: section -->

# How do you build a first loop?

Take a task that we do by hand, write its check, then automate one part at a time.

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

<!-- _class: diagram-slide -->

## The loop in one request

![An example of a session in OpenCode. One request gives the task, the check and a limit of 5 attempts](../../../docs/images/08-loop-engineering/opencode-loop.png "0 480")

**Example of a session.** One request gives the **task**, the **check** and the **limit**.

<!--
The request contains the task, the check and the limit. The next slide shows what the agent does with it.
-->

---

<!-- _class: diagram-slide -->

## Automate one part at a time

![Four steps to build a loop. 1, by hand: we ask and we read. 2, check: a program finds the errors. 3, loop: the errors start a new round. 4, schedule: the loop starts alone](../../../docs/images/08-loop-engineering/start-small.svg)

**Figure.** Four steps to build a loop. At each step, a person does less, and the loop does more.

<!--
By hand: note the errors. Check: find them with a program. Loop: send them back. Schedule: only if somebody reads. Each step adds only one part. At step 3, we watch the rounds. Many useful loops stay at step 3. We go to step 4 when we trust the check and the limits, and only if somebody reads the results.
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
The products and the words will change, but a clear goal, an independent check and a limit stay useful in every loop. Next lesson: recommendations, the habits that help us to use LLMs and agents at work.
-->
