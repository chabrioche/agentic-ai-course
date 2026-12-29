<h1><img alt="Lab: Run and choose an LLM" src="../../../docs/images/01-2-run-and-choose-an-llm/lab-header.svg" width="100%"></h1>

**Ask questions to a small LLM on your own computer, and observe how it works.**

<table>
  <tr>
    <th align="left" width="230">Time</th>
    <th align="left" width="230">Level</th>
    <th align="left" width="540">You need</th>
  </tr>
  <tr>
    <td>45 min, plus the downloads</td>
    <td>Beginner, no code to write</td>
    <td>A computer with 8 GB of memory, about 8 GB of free disk space, and a terminal. No account, no cost, no graphics
      card</td>
  </tr>
</table>

## Goal

A company measures the vibration of its machines. It wants to know if a model can run on its own computers, so that its 
measurement reports stay there. You test this with a small [open-weight model](../README.md#closed--and-open-weight-models), in two applications:

- **Ollama** downloads a model and runs it on your computer.
- **OpenCode** is a coding agent for the terminal. It shows how many tokens a conversation uses.

Read [lesson 1.1](../../01-1-what-is-an-llm/README.md) and [lesson 1.2](../README.md) first. Each step of this lab links to the
part that explains what you observe.

You only need three ideas about signals:

- A **signal** is a quantity that changes over time, such as a sound or a vibration. Its **frequency** is the number of
  vibrations per second, in hertz (Hz).
- The **sampling rate** is the number of values that we record per second.
- **Noise** is the part of the signal that we do not want. A **filter** reduces some frequencies, for example to remove noise.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Install [Ollama](https://ollama.com/download), then open it.
2. Install OpenCode with the instructions for your system on [opencode.ai/docs](https://opencode.ai/docs/). If you
   already have Node.js, this command works too: `npm install -g @opencode/cli`.
3. Download this repository, and open a terminal in the folder `courses/01-2-run-and-choose-an-llm/lab/starter`.
4. Download the model, then create the two versions used in this lab:

```bash
ollama pull qwen2.5:1.5b
ollama create course-llm -f Modelfile
ollama create course-llm-small -f Modelfile-small
ollama list
```

The model is Qwen2.5 1.5B, the first model of the [table in the lesson](../README.md#the-memory-that-a-model-needs). The two
versions use the same file, with different settings.

**Check:** `ollama list` shows `course-llm` and `course-llm-small`.

> [!WARNING]
> Always start OpenCode from the `starter/` folder. Its file `opencode.json` allows only the models of your computer. In 
> another folder, OpenCode can choose a model on the internet, and your text then leaves your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: ask your first questions

*In lesson 1.2: [the role of each part](../README.md#the-role-of-each-part) and
[the memory that a model needs](../README.md#the-memory-that-a-model-needs).*

Start a conversation with the model:

```bash
ollama run course-llm
```

Ollama is the application, and Qwen2.5 is the model. Ask three questions about a subject that you know well. For example:

```text
What is a low-pass filter? Answer in two sentences.
```

A low-pass filter keeps the low frequencies and reduces the high ones. Compare this definition with the answer.

Then turn off your internet connection, and ask another question. Turn it on again, and type `/show info` to see the
characteristics of the model.

**Check:** the model still answers without internet. `/show info` displays `parameters 1.5B`, and a `quantization` that
starts with `Q4`: the parameters are stored in about 4 bits.

> [!NOTE]
> This model is very small, so it makes many mistakes, even when its text looks correct. Do not use its answers without
> checking them.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: change the temperature

*In lesson 1.1: [from scores to probabilities](../../01-1-what-is-an-llm/README.md#from-scores-to-probabilities).*

In the same conversation, set the temperature to 0. The command `/clear` removes the previous messages, so that each
test starts from the same point.

```text
/set parameter temperature 0
/clear
Suggest a name for a noise filter. Answer with the name only.
```

Repeat the last two lines three times. Then type `/set parameter temperature 1.5`, and do the same.

**Check:** the answers are the same, or almost, at temperature 0, and they vary at 1.5. We obtained "NoiseXpert" three
times at 0, then "NoiseX Shield", "SoundGuard" and "DigitalEchoFilter" at 1.5.

<details>
<summary>Hint</summary>

If the answers do not vary at 1.5, check that you typed `/clear` before each question. Without it, the model reads its
previous answers.

</details>

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: count the tokens

*In lesson 1.1: [tokenization](../../01-1-what-is-an-llm/README.md#tokenization). In lesson 1.2: [why it is difficult on a PC](../README.md#why-it-is-difficult-on-a-pc).*

Ollama can display the number of tokens after each answer:

```text
/set parameter temperature 0
/set verbose
/clear
The signal is noisy, so it needs a filter.
```

Three lines are important:

- `prompt eval count`: the tokens that the model `reads`.
- `eval count`: the tokens that the model `writes`.
- `eval rate`: the number of tokens written per second.

Type `/clear`, then send the same sentence in another language. Compare the two numbers of tokens that the model reads.

**Check:** the two numbers are different. We obtained 40 tokens in English and 43 in French, at about 20 tokens per second
without a graphics card.

<details>
<summary>Hint</summary>

About 30 tokens are not in your message. Ollama adds a short instruction for the model, and marks that separate the
messages. They are the same in both tests.

`prompt eval cached` counts the tokens that Ollama already processed. It reuses these calculations to save time.

</details>

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 4: test the memory

*In lesson 1.2: [a model without memory](../README.md#a-model-without-memory).*

Keep the token counter on. Send these two messages, one after the other, as in the example of the lesson:

```text
/clear
The main frequency of my recording is 25 Hz.
What is the main frequency of my recording?
```

Look at the `prompt eval count` of each answer. Then type `/clear`, and ask only the second question again.

**Check:** the second message makes the model read more tokens, because Ollama sends the whole conversation again. We
obtained 41 tokens, then 157. After `/clear`, the model reads 38 tokens and does not know the frequency.

Type `/bye` to leave Ollama.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 5: watch the context window

*In lesson 2: [what is a context window?](../../02-characteristics-of-an-llm/README.md#what-is-a-context-window)*

The **context window** is the text that the model can read at one time. Its size is limited, and counted in tokens. For
`course-llm`, we set it to 8,192 tokens.

In the `starter/` folder, start OpenCode:

```bash
opencode
```

The line under the text field must show `Chat · course-llm:latest`. Then do three tests:

1. **A short question.** Ask `What is a token in a language model? Answer in one sentence.` The number of tokens and the
   percentage of the window appear at the bottom of the screen.
2. **A question with a document.** Type `@vibration`, and press Enter to attach the file `vibration.txt`, a fictional
   report of about 700 words on the vibration of a pump. In the same message, ask `Which filter does the team prefer, and
   why?`
3. **The same short question, with an agent.** Type `/new` to start a new conversation, and press Shift+Tab until the line
   shows `Build`. Ask the first question again. The answer can take one minute.

The image shows the second test on our computer. The number of tokens is highlighted at the bottom.

<div align="center">

![A session in OpenCode. With the report, the conversation uses 1,200 tokens, 15% of the window](../../../docs/images/01-2-run-and-choose-an-llm/lab-opencode-tokens.svg#gh-light-mode-only)
![A session in OpenCode. With the report, the conversation uses 1,200 tokens, 15% of the window](../../../docs/images/01-2-run-and-choose-an-llm/lab-opencode-tokens-dark.svg#gh-dark-mode-only)

</div>

> [!NOTE]
> The image comes from a real session. We changed the colors, so your screen looks different.
> Here, the answer is correct: the report prefers the low-pass filter.

`Build` is the coding agent of OpenCode. With each request, it sends long instructions and the description of its tools.
`Chat` is a simple agent that we made for this lab, without tools.

<table>
  <tr>
    <th align="left" width="400">Test</th>
    <th align="center" width="300">Our result</th>
    <th align="center" width="300">Your result</th>
  </tr>
  <tr>
    <td>1. Chat, short question</td>
    <td align="center">195 tokens, 2%</td>
    <td></td>
  </tr>
  <tr>
    <td>2. Chat, with the report</td>
    <td align="center">about 1,200 tokens, 15%</td>
    <td></td>
  </tr>
  <tr>
    <td>3. Build, short question</td>
    <td align="center">about 4,500 tokens, 55%</td>
    <td></td>
  </tr>
</table>

**Check:** the short question uses much more of the window with `Build` than with `Chat`.

> [!NOTE]
> If the model asks for permission to do something, refuse. A model this small does not use tools reliably.

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Step 6: fill the context window

Use the second version of the model, with a window of only 2,048 tokens. In OpenCode:

1. Type `/new`, and press Shift+Tab until the line shows `Chat`.
2. Type `/models`, and choose `course-llm-small:latest`.
3. Send these four messages, one after the other. For the second and the third, attach the report with `@vibration`:

```text
My name is Lina.
@vibration.txt What was the sampling rate?
@vibration.txt What is the main risk?
What is my name?
```

Look at the percentage after each message. Then do the same with `course-llm:latest`, in a new conversation. The diagram
shows the difference.

<div align="center">

![In the large window, the name and two reports fit, with free space. In the small window, only the last report fits. The name and the first report are left out](../../../docs/images/01-2-run-and-choose-an-llm/lab-context-window.svg#gh-light-mode-only)
![In the large window, the name and two reports fit, with free space. In the small window, only the last report fits. The name and the first report are left out](../../../docs/images/01-2-run-and-choose-an-llm/lab-context-window-dark.svg#gh-dark-mode-only)

</div>

1. **Large window**: all the messages fit, so the model can read the name.
2. **Small window**: the messages do not fit. Ollama leaves out the oldest ones, and does not show a warning.

**Check:** the small version does not find the name, and the large version finds it. With the small version, we saw 9%, 57%,
59%, then 60%. The third message adds a whole report, but the percentage stays almost the same, because Ollama leaves out the
oldest messages.

<details>
<summary>Hint</summary>

Attach the file with Enter, and do not only type its name. OpenCode then displays `file vibration.txt` under your
message.

</details>

> [!TIP]
> **Go further**
>
> - Compare with a [base model](../../01-1-what-is-an-llm/README.md#pre-training), which had no post-training. Run `ollama run qwen2.5:0.5b-base`
>   (398 MB), and ask `What is the capital of France?` It continues the text, and it does not always stop. Press Ctrl+C to
>   interrupt it. This model is also smaller, so the training is not the only difference.
> - Open `Modelfile`, change `num_ctx` to `4096`, and create the model again. Change the `context` value in
>   `opencode.json` too. Then compare the percentages.
>
> To remove a model from your computer, use `ollama rm`, followed by its name.

<p>
  <img alt="" src="../../../docs/images/sections/section-8.svg" width="100%">
</p>

## Key points

- A small open-weight model runs on a PC, without internet and without a graphics card. Its answers are often wrong.
- The same question can receive different answers, because the model draws each token. A low temperature reduces this.
- The memory of a conversation comes from the application, which sends the earlier messages again.
- The instructions, the documents and the messages share the context window. When it is full, a part of the text is lost,
  and the model does not say so.

## Sources

- [Ollama for Windows](https://docs.ollama.com/windows), [macOS](https://docs.ollama.com/macos) and
  [Linux](https://docs.ollama.com/linux), checked on 2026-12-27
- [Context length, by Ollama](https://docs.ollama.com/context-length), checked on 2026-12-27
- [Qwen2.5 on Ollama](https://ollama.com/library/qwen2.5/tags), checked on 2026-12-27
- [OpenCode documentation: installation](https://opencode.ai/docs/), [providers](https://opencode.ai/docs/providers/) and
  [agents](https://opencode.ai/docs/agents/), checked on 2026-12-27
