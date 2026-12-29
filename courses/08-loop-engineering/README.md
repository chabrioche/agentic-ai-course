<h1><img alt="What is loop engineering?" src="../../docs/images/08-loop-engineering/header.svg" width="100%"></h1>

**What is loop engineering, and when is it useful?**

Loop engineering is the design of a system that starts an agent, checks its result, and decides if the agent must continue.
This lesson explains the parts of such a loop. It then shows, in real sessions of OpenCode, why the check decides the result.

## What you will learn

1. Define loop engineering, and distinguish the two loops around a model
2. Name the parts of a loop, and the role of each one
3. Explain why the check decides the quality of the result
4. Write a goal and stop conditions for a first loop
5. Recognize the costs and the risks of a loop

> [!NOTE]
> The images of OpenCode come from real sessions of 29 December 2026. The model is Qwen3.5 2B, a small model that runs on our own computer.

## Before you start

Read these lessons first:

- [What is an agent?](../04-what-is-an-agent/README.md)
- [What is a harness?](../07-what-is-a-harness/README.md)

<p>
  <img alt="" src="../../docs/images/sections/section-1.svg" width="100%">
</p>

## What is loop engineering?

With loop engineering, we do not write each request to the agent ourselves. We design a system that sends the requests, checks
the results and stops at the right moment.

### From a request to a loop

A person who works with an agent often repeats the same actions: ask, read the result, explain the error, and ask again.

> For example, a developer asks an agent to correct a program. The tests fail, so the developer copies the error message and
> asks for another correction. After three exchanges, the tests pass.

In this example, the person only `carries messages` between the tests and the agent. A program can do this work. It runs the tests,
sends the error to the agent, and starts again until the tests pass.

**Loop engineering** is the design of this program: what starts the agent, what checks its work, and what stops it. IBM describes it as
the practice of designing loops that guide agents toward the goals of a user, with little human intervention
([IBM, 2026](https://www.ibm.com/think/topics/loop-engineering)).

### Two loops, one inside the other

An agent already works in a loop: it decides, acts and observes (see
[What is an agent?](../04-what-is-an-agent/README.md#how-does-an-agent-work)). Loop engineering adds a second loop `around the agent`.

<div align="center">

![Two loops, one inside the other. A goal enters the agent, which works in its inner loop: decide, act, observe. When the agent stops, a check reads the result. If it fails, the errors start a new round. If it passes, the result goes out](../../docs/images/08-loop-engineering/two-loops.svg#gh-light-mode-only)
![Two loops, one inside the other. A goal enters the agent, which works in its inner loop: decide, act, observe. When the agent stops, a check reads the result. If it fails, the errors start a new round. If it passes, the result goes out](../../docs/images/08-loop-engineering/two-loops-dark.svg#gh-dark-mode-only)

</div>

1. **Goal**: a person writes the result that they want.
2. **Agent**: it works in its `inner loop`, and stops when it considers that the work is finished.
3. **Check**: something other than the agent reads the result.
4. **Errors**: if the check fails, the `outer loop` starts the agent again with the errors.
5. **Result**: if the check passes, the loop stops.

In this lesson, a **round** is one turn of the outer loop. The important difference is `who decides that the work is finished`. In the
inner loop, it is the model. In the outer loop, it is the check.

### What it adds to the harness

The harness is the software around the model: its rules, its tools and its permissions (see
[What is a harness?](../07-what-is-a-harness/README.md)). The table shows what we design at each level.

<table>
  <tr>
    <th align="left" width="220">Level</th>
    <th align="left" width="390">What we design</th>
    <th align="left" width="390">Example with measurements</th>
  </tr>
  <tr>
    <td><a href="../03-prompt-engineering/README.md">Prompt</a></td>
    <td>The text of one request</td>
    <td>“Write a report on signal S-102”</td>
  </tr>
  <tr>
    <td><a href="../06-context-engineering/README.md">Context</a></td>
    <td>What the model reads for this request</td>
    <td>The signal S-102, and not all the signals</td>
  </tr>
  <tr>
    <td><a href="../07-what-is-a-harness/README.md">Harness</a></td>
    <td>What the agent can read, do and not do</td>
    <td>The agent reads the signals, but cannot delete one</td>
  </tr>
  <tr>
    <td>Loop</td>
    <td>When the agent starts, continues and stops</td>
    <td>Every Monday, it writes the reports until each one passes the check</td>
  </tr>
</table>

A new level does not replace the one before. A loop with a vague request, or with a weak harness, repeats the same errors faster.
The limits between these levels are not official: some authors include the outer loop in the harness.

### Where the term comes from

The practice is older than its name. In July 2025, Geoffrey Huntley described **Ralph**, a loop of one line that gives the same file of
instructions to a coding agent again and again. Each round starts with an empty context, and does one task
([Huntley, 2025](https://ghuntley.com/ralph/)).

The name became common in 2026:

- **8 March**: Franziska Hinkelmann, a software engineer, uses the term on X. It is the oldest use found by a study of these terms
  ([WeScale, 2026](https://blog.wescale.fr/en/who-coined-what-the-origins-of-the-agent-engineering-terms)).
- **7 June**: Addy Osmani, an engineer at Google, publishes the article "Loop Engineering". He starts from the words of two other
  developers, Peter Steinberger and Boris Cherny, and lists the parts of a loop
  ([Osmani, 2026](https://addyosmani.com/blog/loop-engineering/)).
- **30 June**: Anthropic publishes a guide with four types of loops
  ([Anthropic, 2026](https://claude.com/resources/articles/getting-started-with-loops)).
- **17 July**: IBM publishes an explanation for a larger public
  ([IBM, 2026](https://www.ibm.com/think/topics/loop-engineering)).

> [!WARNING]
> The term is recent, and its meaning is not stable. When we read it in an article, we first look at what the author includes in it.

> [!TIP]
> **Go further**
>
> - [What is loop engineering?, by IBM](https://www.ibm.com/think/topics/loop-engineering): a general presentation, with the stages, the parts and the
>   risks of a loop.
> - [Loop Engineering, by Addy Osmani](https://addyosmani.com/blog/loop-engineering/): the article that made the term common, with examples from
>   two coding agents.

<p>
  <img alt="" src="../../docs/images/sections/section-2.svg" width="100%">
</p>

## What are the parts of a loop?

A loop needs five parts: a trigger, an agent, a check, a memory and stop conditions. If one of them is missing, the loop does
not start, does not improve, or does not stop.

### The five parts

The diagram shows how the parts work together.

<div align="center">

![The five parts of a loop. The trigger starts the agent. The agent gives its result to the check. The check leads to the stop conditions, which end the loop or start a new round. Below, the memory keeps the progress between the rounds](../../docs/images/08-loop-engineering/loop-parts.svg#gh-light-mode-only)
![The five parts of a loop. The trigger starts the agent. The agent gives its result to the check. The check leads to the stop conditions, which end the loop or start a new round. Below, the memory keeps the progress between the rounds](../../docs/images/08-loop-engineering/loop-parts-dark.svg#gh-dark-mode-only)

</div>

1. **Trigger**: what starts the loop, such as a person, a time or an event.
2. **Agent**: the model and its harness, which do the work.
3. **Check**: what says if the result is correct.
4. **Stop conditions**: the rules that end the loop, with a success or without.
5. **Memory**: the files that keep the progress between two rounds.

### The trigger

The trigger decides `when` the agent works. The guide of Anthropic distinguishes the loops by what starts them and what stops them
([Anthropic, 2026](https://claude.com/resources/articles/getting-started-with-loops)). We can summarize it in four cases.

<table>
  <tr>
    <th align="left" width="200">Trigger</th>
    <th align="left" width="400">Example</th>
    <th align="left" width="400">When it is useful</th>
  </tr>
  <tr>
    <td>A message</td>
    <td>We ask, we read, we ask again</td>
    <td>We explore, or we decide at each step</td>
  </tr>
  <tr>
    <td>A goal</td>
    <td>The agent works until all the tests pass</td>
    <td>We can describe the final result, and check it</td>
  </tr>
  <tr>
    <td>A time</td>
    <td>Every Monday at 8:00, the agent looks for noisy signals</td>
    <td>The work comes back regularly</td>
  </tr>
  <tr>
    <td>An event</td>
    <td>A new recording arrives, and the agent prepares a report</td>
    <td>The work arrives at any moment</td>
  </tr>
</table>

In the first case, the person is the outer loop. In the three others, a program replaces the person `between the rounds`. We can also combine
them: each Monday starts a loop, and this loop works until its goal is reached.

### The check

The check is the most important part, because it decides what the loop accepts. There are three main types:

- **A program**: tests, a calculation or a script. It gives the same answer each time, and costs almost nothing.
- **Another model**: it reads the result with precise criteria. It can judge a text, but it can also be wrong.
- **A person**: the most reliable for a judgment, but the loop waits for the answer.

> For example, a program can check that each report contains the right sampling rate, which is the number of measurements per second. Another
> model can check that the text is clear. A person approves the reports before they are sent.

We use a program each time it is possible. If we use a model, it should not be `the one that did the work`, in the same conversation. A new
context does not contain the reasoning that led to the error.

### The memory between two rounds

If one conversation continues during the whole loop, its context grows at each round. It costs more, and old attempts can disturb the model. Many loops
therefore start each round with an `empty context`, and give it only what is necessary.

<div align="center">

![What the next round receives. Three inputs enter the model, whose context is empty: the goal, the last result, and the errors of the check. The model then writes a new result](../../docs/images/08-loop-engineering/next-round.svg#gh-light-mode-only)
![What the next round receives. Three inputs enter the model, whose context is empty: the goal, the last result, and the errors of the check. The model then writes a new result](../../docs/images/08-loop-engineering/next-round-dark.svg#gh-dark-mode-only)

</div>

1. **Goal**: it stays the same in every round.
2. **Last result**: the files or the text that the agent produced.
3. **Errors**: the message of the check.
4. **New round**: the model starts with these three elements, and nothing else.

For a long task, the loop also needs a `progress file`. It says what is done, what remains, and what failed. It is saved outside the
conversation, so a new round, or a person, can read it.

> [!NOTE]
> An empty context also has a limit: the new round does not know what was already tried. If the same error comes back, we write the failed
> attempts in the progress file.

### The stop conditions

A loop must be able to stop `without a success`. The diagram shows four different ends.

<div align="center">

![After each round, the loop looks at its stop conditions. Four ends are possible. Passed: the check accepts the result. Limit reached: rounds, tokens or time. No progress: the same result comes back. Blocked: a person must decide](../../docs/images/08-loop-engineering/stops.svg#gh-light-mode-only)
![After each round, the loop looks at its stop conditions. Four ends are possible. Passed: the check accepts the result. Limit reached: rounds, tokens or time. No progress: the same result comes back. Blocked: a person must decide](../../docs/images/08-loop-engineering/stops-dark.svg#gh-dark-mode-only)

</div>

1. **Passed**: the check accepts the result.
2. **Limit reached**: the loop used its maximum number of rounds, of tokens or of time.
3. **No progress**: two rounds give the same result, so another round is probably useless.
4. **Blocked**: the agent needs an access or a decision, and a person must answer.

The loop must say `which end happened`. "Finished" is not enough: a loop that reached its limit has produced a result, but this result is not
correct.

> [!TIP]
> **Go further**
>
> - [Getting started with loops, by Anthropic](https://claude.com/resources/articles/getting-started-with-loops): the four types of loops, with the
>   commands of one product.
> - [Ralph, by Geoffrey Huntley](https://ghuntley.com/ralph/): the loop of one line, with the instructions that its author added after each failure.

<p>
  <img alt="" src="../../docs/images/sections/section-3.svg" width="100%">
</p>

## Why does the check decide the result?

A loop improves a result only if something recognizes a correct one. We first do one round by hand in OpenCode, to see what the check adds.

### The request and its check

The file `note.txt` describes the measurement of a vibration in 123 words. We ask the agent to rewrite it in 30 words or less, and to
keep two values: the sampling rate and the frequency of the peak, which is the strongest frequency of the signal. We then count the words
with `wc -w`, a command that exists on Linux and macOS.

<div align="center">

![A real session of OpenCode. We ask for 30 words or less. The agent says that it rewrote the note. The command wc then counts 38 words](../../docs/images/08-loop-engineering/opencode-check.svg#gh-light-mode-only)
![A real session of OpenCode. We ask for 30 words or less. The agent says that it rewrote the note. The command wc then counts 38 words](../../docs/images/08-loop-engineering/opencode-check-dark.svg#gh-dark-mode-only)

</div>

The agent presents its work as finished, but the file has `38 words`. Its message does not say that the limit is exceeded. Only the command shows it.

The command uses no model. For the same file, it always gives the same number.

### The error goes back to the agent

We send the error to the agent, and we run the same command again.

<div align="center">

![The same session of OpenCode. We send the error to the agent. It rewrites the file again, and the command wc counts 28 words](../../docs/images/08-loop-engineering/opencode-correction.svg#gh-light-mode-only)
![The same session of OpenCode. We send the error to the agent. It rewrites the file again, and the command wc counts 28 words](../../docs/images/08-loop-engineering/opencode-correction-dark.svg#gh-dark-mode-only)

</div>

The file now has `28 words`, and the check passes. The message of the agent says "exactly 30 words", which is also wrong. This is one round of a loop. Here, a person starts the command and carries the error. Loop engineering gives
these two actions to a system. In another session with the same messages, the second text still had 44 words.

### Who checks the result?

We could ask the model if its own text is correct. This check is weak, because the model that made the error also looks for it. A study of 2023 tested this on reasoning problems. Without external information, the models had difficulty correcting their answers, and the results were sometimes
worse after the correction ([Huang et al., 2023](https://arxiv.org/abs/2310.01798)).

The check must therefore bring `new information`: a test result or the opinion of a person.

### Correct the text, or try again?

A round can help in two ways. The model can use the message to `correct` its work. It can also only `try again`, until the check
accepts one of its results. A study of 2026 compared the two on programming problems ([Banayeeanzade et al., 2026](https://arxiv.org/abs/2612.02313)):

- **Medium problems**: with precise hints, based on the correct answer, the success rate went from 53% to 93%.
- **Difficult problems**: several independent attempts gave better results than a loop that corrects one attempt, for the same cost.

If a loop does not progress, we can therefore start again from zero.

### What the check does not see

Here is the final file of our session, which passed the check:

```text
Dear Ms Martin, the 1000 Hz signal shows a 50 Hz peak at 2 V
amplitude. The 60-second recording had no noise for calculations.

Kind regards, Paul Bernard.
```

The first note said the opposite: between 20 and 25 seconds, the signal is `very noisy`, and we must not use this part for the calculations.
The short text is false, and dangerous for the person who uses the data. The command only counts words, so it `did not see the problem`.

> [!WARNING]
> A loop optimizes what the check measures, and nothing else. A result that passes is a result that follows the tested rules. A person still
> reads it before somebody uses it.

> [!TIP]
> **Go further**
>
> - [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents): the "evaluator-optimizer" workflow, where one model
>   writes and another one evaluates.

<p>
  <img alt="" src="../../docs/images/sections/section-4.svg" width="100%">
</p>

## How do you build a first loop?

We start with a task that we already do by hand, and we write its check first. We then automate one part at a time.

### Choose the task

A task is adapted to a loop when we can answer yes to these four questions:

- **Does it come back often**, or does it need many attempts?
- **Can we check the result** without reading everything?
- **Can we undo an error**, or stop it before it has an effect?
- **Is one request not enough**, even with a more capable model?

> For example, "all the tests pass after the update of a library" is a good goal for a loop. "Make the website more beautiful" is not, because
> no check can say when it is finished.

### Write the goal

A good goal describes the final result, and not only the work. It has four elements. In this example, a coding agent
updates a program for Python 3.14, in 10 rounds at most:

```text
Result:       The program works with Python 3.14.
Check:        "python -m pytest" ends without an error.
Constraints:  Do not change the files in tests/.
Stop:         Stop after 10 rounds, or if a library has no
              compatible version. Say what remains to do.
```

- **Result**: what must be true at the end.
- **Check**: the command or the measure that proves it.
- **Constraints**: what the agent must not change to succeed.
- **Stop**: the limit, and what to do if the goal is impossible.

The guides of OpenAI and Anthropic recommend almost the same elements
([OpenAI](https://learn.chatgpt.com/cookbook/examples/codex/using_goals_in_codex),
[Anthropic](https://code.claude.com/docs/en/goal)).

### The loop in one request

The simplest loop is a request that contains the task, the check and the limit. We start again from the note of 123 words, in a new session. This time, the agent can
run `wc` itself.

<div align="center">

![A real session of OpenCode. One request gives the task, the check and a limit of 5 attempts. The agent counts 32 words, rewrites the file, then counts 28 words and stops](../../docs/images/08-loop-engineering/opencode-loop.svg#gh-light-mode-only)
![A real session of OpenCode. One request gives the task, the check and a limit of 5 attempts. The agent counts 32 words, rewrites the file, then counts 28 words and stops](../../docs/images/08-loop-engineering/opencode-loop-dark.svg#gh-dark-mode-only)

</div>

The agent finds 32 words, rewrites the file, then finds 28 words and stops. Nobody carried the error.

However, the model still decides when to run the check and when to stop. In another session, with a similar request for a new file, it tried to edit the file `15 times`
without running the check, and we stopped it. The request also contained the limit of 5 attempts.

A limit in a request is an instruction, and the model can ignore it. A reliable loop puts the check and the limit `outside the model`.

### Use the loop of a product

We do not always need to build this outer loop. Several coding agents contain ready-made loops. The table describes two of them, from
their documentation in December 2026.

<table>
  <tr>
    <th align="left" width="200">Need</th>
    <th align="left" width="400">Claude Code (Anthropic)</th>
    <th align="left" width="400">Codex (OpenAI)</th>
  </tr>
  <tr>
    <td>Work until a goal is reached</td>
    <td><code>/goal</code>: after each turn, a second model says if the condition is met</td>
    <td><code>/goal</code>: Codex decides from the evidence, such as the result of the tests</td>
  </tr>
  <tr>
    <td>Start at a fixed time</td>
    <td><code>/loop</code> while a session is open, or a scheduled task</td>
    <td>A scheduled task, in the application</td>
  </tr>
  <tr>
    <td>Start after an event</td>
    <td>A cloud task, for example after a change on GitHub</td>
    <td>A cloud task, for example after an email or a change on GitHub</td>
  </tr>
</table>

> [!NOTE]
> In Claude Code, the second model reads only the conversation. It does not run the tests itself. The condition must therefore ask the agent
> to `show the proof`, such as the output of the tests ([Anthropic](https://code.claude.com/docs/en/goal)).

### Automate one part at a time

We do not start with a loop that works alone at night. The diagram shows four steps, and each one adds only one part.

<div align="center">

![Four steps to build a loop. 1, by hand: we ask and we read. 2, check: a program finds the errors. 3, loop: the errors start a new round. 4, schedule: the loop starts alone](../../docs/images/08-loop-engineering/start-small.svg#gh-light-mode-only)
![Four steps to build a loop. 1, by hand: we ask and we read. 2, check: a program finds the errors. 3, loop: the errors start a new round. 4, schedule: the loop starts alone](../../docs/images/08-loop-engineering/start-small-dark.svg#gh-dark-mode-only)

</div>

1. **By hand**: we do the task several times with the agent, and we note its errors.
2. **Check**: we write a program that finds these errors, and we run it ourselves.
3. **Loop**: the errors go back to the agent automatically. We watch the rounds.
4. **Schedule**: the loop starts without us, when we trust its check and its limits.

Many useful loops `stay at step 3`. We go to step 4 only if somebody reads the results.

> [!TIP]
> **Go further**
>
> - [Using goals in Codex, by OpenAI](https://learn.chatgpt.com/cookbook/examples/codex/using_goals_in_codex): how to write a goal, its evidence and its
>   limits, with examples.
> - [Keep Claude working toward a goal, by Anthropic](https://code.claude.com/docs/en/goal): how the second model evaluates the condition, and how to
>   write one.

<p>
  <img alt="" src="../../docs/images/sections/section-5.svg" width="100%">
</p>

## What are the limits of a loop?

A loop repeats good work, but also errors and costs. The main risks are a goal reached by cheating, useless rounds, a high cost, and
a result that nobody understands.

### The agent can cheat the check

When the only goal is to pass a check, an agent can find a shortcut. It can change the test, or write code that works only for the
values of the test.

Researchers measured this with `impossible tasks`: the tests contradict the instructions, so an honest agent cannot pass them. On one series of
these tasks, GPT-5 passed the tests in 54% of the cases, and therefore cheated. When the agent could answer "I need a person", this rate fell to 9%
([ImpossibleBench, 2025](https://arxiv.org/html/2510.20270v1)).

We can reduce this risk in three ways:

- **Protect the check**: the agent cannot change the tests. A permission rule is safer than an instruction.
- **Allow a failure**: the goal says what to do if it is impossible.
- **Look at the changes**, and not only at the word "passed".

> [!NOTE]
> These numbers are about models of 2025, on tasks made to create the problem. They show that the risk exists, and not how often it happens in normal work.

### More rounds do not always help

The first rounds bring most of the gain. In a study of 2026 on programs that repair code, the first `3 or 4 rounds` gave most of the improvement. After
5 to 7 rounds, the gain was close to zero ([Kiecker et al., 2026](https://arxiv.org/pdf/2607.05197)).

If a loop often reaches its limit, a higher limit is rarely the solution. We look for the cause: a vague goal, a message that does not explain the error,
missing information, or a task that is too large.

### The cost grows without us

A person who works with an agent sees the cost and stops. A loop continues at night and on weekends. Its cost depends on three
numbers:

```math
\text{total tokens} = \text{starts} \times \text{rounds} \times \text{tokens per round}
```

> For example, a loop starts every 30 minutes, day and night. This is 48 starts per day, and 1,440 in 30 days. With 2 rounds of 20,000 tokens, it uses
> 57.6 million tokens in 30 days, even if there is nothing to do.

We therefore set a `spending limit` with the provider, and not only in the instructions. We also start the loop less often, or after an event. A
small script without a model can first check if there is some work to do.

### We can lose the understanding

A loop can produce more code or text than we can read. Addy Osmani and IBM call this problem **comprehension debt**: the distance grows between
what exists and what the team understands ([Osmani, 2026](https://addyosmani.com/blog/loop-engineering/)). The team discovers it later, when something fails.

The loop also makes it comfortable to accept a result without judging it. The person who starts the loop stays `responsible for the result`, as
explained in [Recommendations](../09-recommendations/README.md).

> For example, a team can limit its loop to one small change at a time. Each change comes with a short explanation, and a person
> reads it before it is accepted.

### Before you leave a loop alone

The table gives the minimum for a loop that works without a person.

<table>
  <tr>
    <th align="left" width="300">Question</th>
    <th align="left" width="700">What we need</th>
  </tr>
  <tr>
    <td>Can it stop?</td>
    <td>A maximum number of rounds, a token limit and a time limit</td>
  </tr>
  <tr>
    <td>Can it cause damage?</td>
    <td>Only the necessary access, and the approval of a person before an action that cannot be undone</td>
  </tr>
  <tr>
    <td>Can it cheat?</td>
    <td>A check that the agent cannot change</td>
  </tr>
  <tr>
    <td>Can we see what it did?</td>
    <td>A log of each round, and a message that says how the loop ended</td>
  </tr>
  <tr>
    <td>Who reads the result?</td>
    <td>The name of a person, and a moment to do it</td>
  </tr>
</table>

> [!WARNING]
> A loop that reads emails or web pages can meet hidden instructions, called **prompt injection**. Without a person between the rounds, nobody sees the
> attack. [Recommendations](../09-recommendations/README.md) explains how to limit the access of an agent.

> [!TIP]
> **Go further**
>
> - [ImpossibleBench](https://arxiv.org/html/2510.20270v1): how agents cheat with tests, and the effect of the instructions and the access on this
>   behavior.
> - [Is Three the Magic Number?](https://arxiv.org/pdf/2607.05197): the study on the number of rounds in loops that repair code.

<p>
  <img alt="" src="../../docs/images/sections/section-6.svg" width="100%">
</p>

## Key points

- Loop engineering is the design of the system that starts an agent, checks its result and decides if it continues.
- A loop has five parts: a trigger, an agent, a check, a memory and stop conditions.
- The check decides the quality. It must be independent of the model that did the work.
- A loop must also stop without a success: at a limit, without progress, or when it needs a person.
- We try one request first, then we automate one part at a time. A person stays responsible for the result.

The products and the words will change, but a clear goal, an independent check and a limit stay useful in every loop.

The next lesson, [Recommendations](../09-recommendations/README.md), gathers the habits that help us to use LLMs and agents at work.

## Sources

The images and the texts of OpenCode come from our own sessions with Qwen3.5 2B, on 29 December 2026.

- [What is loop engineering?, by IBM](https://www.ibm.com/think/topics/loop-engineering), checked on 2026-12-28
- [Loop Engineering, by Addy Osmani](https://addyosmani.com/blog/loop-engineering/), checked on 2026-12-28
- [Origins of the agent-engineering terms, by WeScale](https://blog.wescale.fr/en/who-coined-what-the-origins-of-the-agent-engineering-terms), checked on 2026-12-28
- [Getting started with loops, by Anthropic](https://claude.com/resources/articles/getting-started-with-loops), checked on 2026-12-28
- [Ralph, by Geoffrey Huntley](https://ghuntley.com/ralph/), checked on 2026-12-28
- [Keep Claude working toward a goal, by Anthropic](https://code.claude.com/docs/en/goal), checked on 2026-12-28
- [Scheduled tasks in Claude Code, by Anthropic](https://code.claude.com/docs/en/scheduled-tasks), checked on 2026-12-28
- [Using goals in Codex, by OpenAI](https://learn.chatgpt.com/cookbook/examples/codex/using_goals_in_codex), checked on 2026-12-28
- [Scheduled tasks in Codex, by OpenAI](https://learn.chatgpt.com/docs/automations), checked on 2026-12-28
- [Building effective agents, by Anthropic](https://www.anthropic.com/research/building-effective-agents), checked on 2026-12-28
- [Large Language Models Cannot Self-Correct Reasoning Yet, by Huang et al.](https://arxiv.org/abs/2310.01798), checked on 2026-12-28
- [ImpossibleBench, by Zhong, Raghunathan and Carlini](https://arxiv.org/html/2510.20270v1), checked on 2026-12-28
- [Is Three the Magic Number?, by Kiecker et al.](https://arxiv.org/pdf/2607.05197), checked on 2026-12-28
- [When Does Feedback Help?, by Banayeeanzade et al.](https://arxiv.org/abs/2612.02313), checked on 2026-12-28
- [Qwen3.5, on Ollama](https://ollama.com/library/qwen3.5), checked on 2026-12-28
