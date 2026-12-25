---
marp: true
theme: agentic-ai-course
paginate: true
footer: Agentic AI Course
title: What is an LLM?
---

<!-- _class: title -->

# What is an LLM?

What is a large language model, and how does it work?

<!--
Ask who used ChatGPT, Claude or Gemini this week. Then ask who can explain what happens after they press Enter.
Today we open the box. No mathematics and no code.
-->

---

<!-- _class: picture peaks -->

## What you will be able to do

- Explain what an LLM is
- Describe how it reads and writes
- Explain how it learns
- Tell a model from an application
- Decide when to check an answer

<!--
Read the goals. Tell students that the lesson contains everything on the slides, with more details, so they do not need to copy.
-->

---

<!-- _class: activity -->

## Your turn: guess my sentence

### 5 minutes, all together

1. I have a secret sentence
2. You guess the next letter
3. I show the correct letter, and we continue

<!--
Secret sentence: "Please find attached the report." Write one letter at a time on the board. Count the correct guesses.
Ask which letters were easy. The end of a word is often easier than its start.
In 1951, Claude Shannon published this experiment. One person found 89 letters out of 129, or 69%.
Conclusion: language follows habits, so we can guess it. An LLM uses the same habits.
-->

---

<!-- _class: section -->

# What is an LLM?

---

<!-- _class: definition -->

## Large language model

A program that learned from a lot of text to guess what comes next.

ChatGPT, Claude and Gemini all use one.

<!--
Your phone does something similar when it suggests the next word. An LLM learned from much more text, so it can also answer questions, translate and write code.
"Large": the largest Llama 3 model, from 2024, has 405 billion parameters. A parameter is a number that changes when the model learns.
-->

---

<!-- _class: diagram-slide -->

## An LLM is one small part of AI

![Four boxes, one inside the other: artificial intelligence, machine learning, deep learning, and large language models](../../../docs/images/01-what-is-an-llm/ai-family.svg)

<!--
Go from the outside to the inside, with one example for each box.
Machine learning: the program learns from examples, and a person does not write every rule.
Deep learning: machine learning with large neural networks, which are many connected calculations.
-->

---

<!-- _class: section -->

# How does it read and write?

---

<!-- _class: diagram-slide -->

## An LLM reads tokens, not words

![The word unbelievable is cut into three tokens: un, bel and ievable. Each token has its own number](../../../docs/images/01-what-is-an-llm/tokens.svg)

<!--
A token is a small piece of text: a word, a part of a word or a sign. Each token has a number, because a model only works with numbers.
In English, 100 tokens are about 75 words. It is an estimate, and each family of models cuts text in its own way.
At work, companies often pay for each token.
-->

---

<!-- _class: quiz -->

## “Hello” is one token. And “HELLO”?

1. 1 token
2. 2 tokens
3. 5 tokens

<!--
Vote by raising hands. Ask one person for each answer to explain their choice.
-->

---

<!-- _class: quiz -->

## Capital letters can change the count

1. 1 token
2. **2 tokens**
3. 5 tokens

Counted with the `o200k_base` vocabulary.

<!--
The two tokens are HEL and LO. "Hello" is more common, so it has its own token.
Another family of models can give another number.
-->

---

<!-- _class: diagram-slide -->

## It writes one token, then starts again

![The model reads the text, gives a probability to each token, and a rule chooses one. The new token joins the text and the loop starts again](../../../docs/images/01-what-is-an-llm/writing-loop.svg)

<!--
Follow the loop with your finger. The model gives a probability to every token. A simple rule chooses one. The token joins the text, and everything starts again.
The bars are an illustration, not real numbers.
-->

---

<!-- _class: diagram-slide -->

## Attention links words together

![In the sentence "The report is late because it", a strong link goes from "it" back to "report", and weak links go to the other words](../../../docs/images/01-what-is-an-llm/attention.svg)

<!--
Ask the room: what does "it" mean here? They answer "the report" at once. Attention helps the model make this link.
The model repeats this work in many layers. The largest Llama 3 model has 126. This design is the Transformer, presented by Google researchers in 2017.
Limit: a real model makes many links at the same time, and they are often hard to understand.
-->

---

<!-- _class: picture valley -->

## The same question can get two answers

- A little chance helps to choose each token
- One different token changes what follows
- Temperature controls this chance
- Even at temperature 0, answers can change

<!--
Low temperature: more stable answers. High temperature: more varied answers.
Example: researchers sent the same question 1,000 times to one model at temperature 0. They got 80 different texts. The cause was the way the server groups the questions.
-->

---

<!-- _class: section -->

# How does it learn?

---

<!-- _class: diagram-slide -->

## It learns to guess, then to help

![Stage 1: raw text gives a base model, which continues a text. Stage 2: good examples and feedback give an assistant, which helps you](../../../docs/images/01-what-is-an-llm/training.svg)

<!--
Stage 1 is pre-training. The model guesses the next token, compares it with the real one, and changes its parameters a little. Nobody writes the answers, because the text contains them.
A base model continues a text. If you ask it a question, it may write more questions.
Stage 2 is post-training. The model studies good answers, then learns which answers are better.
-->

---

<!-- _class: quiz -->

## You correct a model. Does it learn?

1. It learned the correct answer
2. It did not learn from you
3. It learned, but only for you

<!--
The model makes a mistake, and you correct it. Tomorrow, you open a new chat. Let students discuss for one minute with their neighbor, then vote.
-->

---

<!-- _class: quiz -->

## It does not learn when you talk to it

1. It learned the correct answer
2. **It did not learn from you**
3. It learned, but only for you

Its parameters stop changing after training.

<!--
An application may save your correction and show it to the model again. That is the memory of the application, which comes in the next part.
Be careful: a company may keep conversations to train a future model. Check its rules and your settings before you share data from work.
-->

---

<!-- _class: section -->

# What does it know when you talk?

---

<!-- _class: diagram-slide -->

## It only sees its context window

![The context window contains the instructions, the earlier messages, the documents and your question. The model reads all of it](../../../docs/images/01-what-is-an-llm/context-window.svg)

<!--
What the model learned in training is like a book read last year. The context window is like a book open on the desk.
Limit of this comparison: a model can miss a detail in the open book, above all in a long one.
In December 2026, the main OpenAI and Anthropic models can use about 1 million tokens, or about 750,000 English words.
Advice for work: for a question about a contract, give the contract to the model.
-->

---

<!-- _class: diagram-slide -->

## ChatGPT is an application, not a model

![The application surrounds the model and adds instructions, memory and tools](../../../docs/images/01-what-is-an-llm/model-and-app.svg)

<!--
Think of a car and its engine. The model is the engine, and the application is the rest of the car. But an application can change its engine from one message to the next.
The model keeps nothing between two messages. The application usually sends the full conversation again each time.
-->

---

<!-- _class: section -->

# Can you trust it?

---

<!-- _class: statement -->

# Good writing is not proof.

It learned to write likely text, not to check it.

<!--
Likely text is often true, but not always. A false answer that looks true is called a hallucination. For example, a model can invent a law, a date or the title of a book.
-->

---

## Some models guess when they do not know

| Model | “I don’t know” | Right | Wrong |
| --- | --- | --- | --- |
| gpt-5-thinking-mini | 52% | 22% | 26% |
| o4-mini | 1% | 24% | 75% |

> [!NOTE]
> A test by OpenAI on difficult questions, published in 2025. It does not describe everyday use.

<!--
Think of a school test: an empty answer gives zero points, but a guess may give one. OpenAI says that models learn the same habit.
Ask the room: which model do you prefer for your work? The second one has a few more right answers, but many more wrong ones.
-->

---

<!-- _class: picture dunes -->

## Check when mistakes cost

- Numbers, names, dates and laws
- Recent events
- Anything you send to a client
- Ideas that it accepts too easily

<!--
Recent events: the knowledge of the model stops at a date, the knowledge cutoff.
Agreement: models often agree with you. In April 2025, OpenAI removed an update of ChatGPT for this reason. Ask "What is wrong with my idea?" instead of "Is my idea good?"
Use a source that is not the model itself.
-->

---

<!-- _class: recap -->

## Remember these points

- It guesses the next token, again and again
- It learns in training, not when you talk to it
- Good writing is not proof: check the facts

<!--
Ask one student to explain an LLM in two sentences, as if to a friend.
Then point to the questions at the end of the lesson. The next topic is prompts and context.
-->
