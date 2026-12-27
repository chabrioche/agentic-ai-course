# Lab: What is an LLM?

**Ask questions to a small LLM on your own computer, and observe how it works.**

| Time | Level | You need |
| --- | --- | --- |
| 45 min, plus the downloads | Beginner, no code to write | A computer with 8 GB of memory, about 8 GB of free disk space, and a terminal. No account, no cost, no graphics card |

## Goal

A company wants to know if a model can run on its own computers, so that its documents stay there. You test this with a 
small open-weight model. You talk to it in two applications:

- **Ollama** downloads a model and runs it on your computer. We use it to ask questions and change the temperature.
- **OpenCode** is a coding agent for the terminal. We use it because it shows how many tokens a conversation uses.

At the end, you can explain why the answers vary, what a token count means, and why a model seems to remember or forget.

## Set up

1. Install [Ollama](https://ollama.com/download), then open it.
2. Install OpenCode with the instructions for your system on [opencode.ai/docs](https://opencode.ai/docs/). If you 
   already have Node.js, this command works too: `npm install -g @opencode/cli`.
3. Download this repository, and open a terminal in the folder `courses/01-what-is-an-llm/lab/starter`.
4. Download the model, then create the two versions used in this lab:

```bash
ollama pull qwen2.5:1.5b
ollama create course-llm -f Modelfile
ollama create course-llm-small -f Modelfile-small
ollama list
```

The model is Qwen2.5 1.5B, from Alibaba. It has 1.5 billion parameters, and its file takes 986 MB. The two versions use the 
same file, with different settings.

**Check:** `ollama list` shows `course-llm` and `course-llm-small`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the models of your computer. In 
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

## Step 1: ask your first questions

Start a conversation with the model:

```bash
ollama run course-llm
```

The diagram shows where your question goes.

<div align="center">

![Inside your computer, your question goes to Ollama, then to the model. The answer comes back by the same path](../../../docs/images/01-what-is-an-llm/lab-local-model.svg#gh-light-mode-only)
![Inside your computer, your question goes to Ollama, then to the model. The answer comes back by the same path](../../../docs/images/01-what-is-an-llm/lab-local-model-dark.svg#gh-dark-mode-only)

</div>

1. **You**: write a question in the terminal.
2. **Ollama**: the application. It sends your text to the model, and displays the answer.
3. **Model**: writes the answer, one token at a time. This is why the words appear little by little.

Ask three questions about a subject that you know well. For example:

```text
What is a neural network? Answer in two sentences.
```

Then turn off your internet connection, and ask another question. Turn it on again, and type `/show info` to see the characteristics
of the model.

**Check:** the model still answers without internet, and `/show info` displays `parameters 1.5B`.

> [!NOTE]
> This model is very small, so it makes many mistakes, even when its text looks correct. Do not use its answers without
> checking them.

## Step 2: change the temperature

The model draws each token from probabilities. The **temperature** changes these probabilities, as in this example from
the lesson.

<div align="center">

![Probabilities of three tokens at three temperatures. At 0.5: report 87%, file 12%, invoice 2%. At 1: 67%, 24%, 9%. At 2: 51%, 31%, 19%](../../../docs/images/01-what-is-an-llm/lab-temperature.svg#gh-light-mode-only)
![Probabilities of three tokens at three temperatures. At 0.5: report 87%, file 12%, invoice 2%. At 1: 67%, 24%, 9%. At 2: 51%, 31%, 19%](../../../docs/images/01-what-is-an-llm/lab-temperature-dark.svg#gh-dark-mode-only)

</div>

In the same conversation, set the temperature to 0. The command `/clear` removes the previous messages, so that each
test starts from the same point.

```text
/set parameter temperature 0
/clear
Suggest a name for a coffee shop. Answer with the name only.
```

Repeat the last two lines three times, and write the answers in the table. Then type `/set parameter temperature 1.5`,
and do the same.

<table>
  <tr>
    <th align="left" width="190">Temperature</th>
    <th align="left" width="270">Answer 1</th>
    <th align="left" width="270">Answer 2</th>
    <th align="left" width="270">Answer 3</th>
  </tr>
  <tr>
    <td>0</td>
    <td></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>1.5</td>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</table>

**Check:** the answers are the same, or almost, at temperature 0. They vary at temperature 1.5.

<details>
<summary>Hint</summary>

If the answers do not vary at 1.5, check that you typed `/clear` before each question. Without it, the model reads its
previous answers.

</details>

## Step 3: count the tokens

Ollama can display the number of tokens after each answer:

```text
/set parameter temperature 0
/set verbose
/clear
The report is late because it needs a signature.
```

Two lines are important:

- `prompt eval count`: the tokens that the model `reads`.
- `eval count`: the tokens that the model `writes`.

Type `/clear`, then send the same sentence in another language. Compare the two numbers of tokens that the model reads.

**Check:** the two numbers are different, and both are higher than the number of words that you wrote.

<details>
<summary>Hint</summary>

About 30 tokens are not in your message. Ollama adds a short instruction for the model, and marks that separate the
messages. They are the same in both tests.

</details>

## Step 4: test the memory

Keep the token counter on. Send these two messages, one after the other:

```text
/clear
My name is Lina and I work in the finance team.
What is my name, and which team do I work in?
```

Write down the `prompt eval count` of each answer. Then type `/clear`, and ask only the second question again.

<div align="center">

![Request 1 contains message 1. Request 2 contains message 1, answer 1 and message 2. The model answers each request](../../../docs/images/01-what-is-an-llm/lab-conversation.svg#gh-light-mode-only)
![Request 1 contains message 1. Request 2 contains message 1, answer 1 and message 2. The model answers each request](../../../docs/images/01-what-is-an-llm/lab-conversation-dark.svg#gh-dark-mode-only)

</div>

1. **Request 1**: the model reads your first message, and answers.
2. **Request 2**: the application sends the `whole conversation` again. The model finds the name in this text.

The model itself keeps nothing between two requests. After `/clear`, the application has no earlier message to send.

**Check:** the second message makes the model read more tokens than the first one. After `/clear`, the model does not
know the name.

Type `/bye` to leave Ollama.

## Step 5: watch the context window

The **context window** is the maximum number of tokens that a model can use in one conversation. It contains the
instructions, all the messages and the answers. For `course-llm`, we set it to 8,192 tokens.

In the `starter/` folder, start OpenCode:

```bash
opencode
```

The line under the text field must show `Chat · course-llm:latest`. Then do two tests:

1. Ask `What is a token in a language model? Answer in one sentence.` The number of tokens and the
   percentage of the window appear at the bottom of the screen.
2. Type `@quarterly`, and press Enter to attach the file `quarterly.txt`. It is a fictional report of about 650 words. In
   the same message, ask `Which ticket tool does the team prefer, and why?`

The image shows the second test on our computer. The number of tokens is highlighted at the bottom.

<div align="center">

![A session in OpenCode. With the report, the conversation uses 1,200 tokens, 15% of the window](../../../docs/images/01-what-is-an-llm/lab-opencode-tokens.svg#gh-light-mode-only)
![A session in OpenCode. With the report, the conversation uses 1,200 tokens, 15% of the window](../../../docs/images/01-what-is-an-llm/lab-opencode-tokens-dark.svg#gh-dark-mode-only)

</div>

> [!NOTE]
> The images of OpenCode come from real sessions. We changed the colors, so your screen looks different.

Now compare with an agent. Type `/new` to start a new conversation, and press Shift+Tab until the line shows `Build`.
Ask the first question again. The answer can take one minute, because the model must first read a long text.

<div align="center">

![The same short question with the agent Build. It uses 4,500 tokens, 55% of the window](../../../docs/images/01-what-is-an-llm/lab-opencode-build.svg#gh-light-mode-only)
![The same short question with the agent Build. It uses 4,500 tokens, 55% of the window](../../../docs/images/01-what-is-an-llm/lab-opencode-build-dark.svg#gh-dark-mode-only)

</div>

<table>
  <tr>
    <th align="left" width="500">Test</th>
    <th align="left" width="250">Tokens</th>
    <th align="left" width="250">Window used</th>
  </tr>
  <tr>
    <td>Chat, short question</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>Chat, with the report</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>Build, short question</td>
    <td></td>
    <td></td>
  </tr>
</table>

`Build` is the coding agent of OpenCode. With each request, it sends long instructions and the description of its tools.
`Chat` is a simple agent that we made for this lab, without tools.

**Check:** the short question uses about 2% of the window with `Chat`, and about half of it with `Build`.

> [!NOTE]
> If the model asks for permission to do something, refuse. A model this small does not use tools reliably.

## Step 6: fill the context window

Use the second version of the model, with a window of only 2,048 tokens. In OpenCode:

1. Type `/new`, and press Shift+Tab until the line shows `Chat`.
2. Type `/models`, and choose `course-llm-small:latest`.
3. Send these four messages, one after the other. For the second and the third, attach the report with `@quarterly`:

```text
My name is Lina.
@quarterly.txt What was the budget of the quarter?
@quarterly.txt What is the main risk?
What is my name?
```

Look at the percentage after each message. In our session, it went from 9% to 55%, then 101%, and fell to 51% after the
last question. The image shows the end.

<div align="center">

![The end of a session with the small window. The conversation uses 51% of the window, and the model does not find the name](../../../docs/images/01-what-is-an-llm/lab-opencode-small-window.svg#gh-light-mode-only)
![The end of a session with the small window. The conversation uses 51% of the window, and the model does not find the name](../../../docs/images/01-what-is-an-llm/lab-opencode-small-window-dark.svg#gh-dark-mode-only)

</div>

Then do the same with `course-llm:latest`, in a new conversation. The diagram shows the difference.

<div align="center">

![In the large window, the name and two reports fit, with free space. In the small window, only the last report fits. The name and the first report are left out](../../../docs/images/01-what-is-an-llm/lab-context-window.svg#gh-light-mode-only)
![In the large window, the name and two reports fit, with free space. In the small window, only the last report fits. The name and the first report are left out](../../../docs/images/01-what-is-an-llm/lab-context-window-dark.svg#gh-dark-mode-only)

</div>

1. **Large window**: all the messages fit, so the model can read the name.
2. **Small window**: the messages do not fit. Ollama leaves out the oldest ones, and does not show a warning.

**Check:** with the small version, the percentage falls after the last question, and the model does not find the name. The
large version finds it.

<details>
<summary>Hint</summary>

Attach the file with Enter, and do not only type its name. OpenCode then displays `file quarterly.txt` under your
message.

</details>

## What did you notice?

1. Why can the same question receive two different answers?
2. In step 4, what gave the model its "memory": the model or the application?
3. A colleague says that the model "forgot" an instruction in a long conversation. What can you check first?

## Go further

- Compare with a **base model**, which had no post-training. Run `ollama run qwen2.5:0.5b-base` (398 MB), and ask `What is
  the capital of France?` It continues the text, and it does not always stop. Press Ctrl+C to interrupt it. This model 
  is also smaller, so the training is not the only difference.
- Open `Modelfile`, change `num_ctx` to `4096`, and create the model again. Change the `context` value in `opencode.json` 
  too. Then compare the percentages.

To remove a model from your computer, use `ollama rm`, followed by its name.

## Solution

Try each step before you look at the [`solution/`](solution) folder. It contains the results that we obtained, and
their explanation.

## Sources

- [Ollama for Windows](https://docs.ollama.com/windows), [macOS](https://docs.ollama.com/macos) and
  [Linux](https://docs.ollama.com/linux), checked on 2026-12-27
- [Context length, by Ollama](https://docs.ollama.com/context-length), checked on 2026-12-27
- [Qwen2.5 on Ollama](https://ollama.com/library/qwen2.5/tags), checked on 2026-12-27
- [OpenCode documentation: installation](https://opencode.ai/docs/), [providers](https://opencode.ai/docs/providers/) and
  [agents](https://opencode.ai/docs/agents/), checked on 2026-12-27
