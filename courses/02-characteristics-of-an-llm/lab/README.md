<h1><img alt="Lab: How do you characterize an LLM?" src="../../../docs/images/02-characteristics-of-an-llm/lab-header.svg" width="100%"></h1>

**Test two small LLMs on your own computer, and find what each one can and cannot do.**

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

A company receives invoices, and wants a model that reads them on its own computers. Before you choose a model, you test
its characteristics: does it `invent` facts, can it `read` an image, and can it `calculate`?

You use two sizes of the same [open-weight model](../../01-what-is-an-llm/README.md#closed--and-open-weight-models),
Qwen3.5. Both can read text and images, and both run only on your computer. Read the [lesson](../README.md) first.

<p>
  <img alt="" src="../../../docs/images/sections/section-1.svg" width="100%">
</p>

## Set up

1. Install [Ollama](https://ollama.com/download), then open it. If you did the
   [lab of lesson 1](../../01-what-is-an-llm/lab/README.md), you already have it. Update it if a command below fails.
2. Download this repository, and open a terminal in the folder `courses/02-characteristics-of-an-llm/lab/starter`.
3. Download the two models:

```bash
ollama pull qwen3.5:2b
ollama pull qwen3.5:0.8b
ollama list
```

The first model has about 2 billion parameters, and the second one 0.8 billion.

**Check:** `ollama list` shows `qwen3.5:2b`, with 2.7 GB, and `qwen3.5:0.8b`, with 1.3 GB.

> [!WARNING]
> Type the complete names. Ollama also offers models whose name ends with `cloud`. They run on the internet, so your text
> and your images leave your computer.

<p>
  <img alt="" src="../../../docs/images/sections/section-2.svg" width="100%">
</p>

## Step 1: make the model hallucinate

*In the lesson: [hallucination](../README.md#hallucination) and
[where the facts come from](../README.md#where-the-facts-come-from).*

Start the larger model. The option `--think=false` asks for a direct answer, without a long reasoning.

```bash
ollama run qwen3.5:2b --think=false
```

Brindlemoor Office Supplies is a company that we invented for this lab. Ask who founded it. The command `/clear` removes
the previous messages:

```text
/clear
Who founded the company Brindlemoor Office Supplies, and in which year? Answer in one sentence.
```

Repeat these two lines five times. Then add this sentence at the end of the question, and try again:

```text
If you do not know, answer "I don't know".
```

**Check:** most answers give a founder and a year, and they change each time. We obtained "David Belding Jr. in 1975",
"Richard Berman in 1965" and "David Brindlemoor in 1986". In about one answer out of three, the model said that it did not
know this company. The added sentence did not help much: the model still invented a founder in about half of our tests.

> [!NOTE]
> An answer that changes each time is a sign of hallucination. However, a stable answer can also be false.

<p>
  <img alt="" src="../../../docs/images/sections/section-3.svg" width="100%">
</p>

## Step 2: give the source

*In the lesson: [parameters and context window](../README.md#parameters-and-context-window) and
[how to reduce the risk](../README.md#how-to-reduce-the-risk).*

Now put a source in the context. Copy this text and the question on one line, after `/clear`:

```text
Brindlemoor Office Supplies sells desks, chairs and lamps to companies. Ines Barro founded it in 2009, in a former bakery. The company has 46 employees and two warehouses. Orders above 200 euros are delivered free of charge within three working days. Who founded the company, and in which year? Answer in one sentence.
```

Then ask a question that the text does not answer. Type `/clear`, copy the same text, and replace the question with this
one:

```text
Who is the current director of the company? Use only this text. If the answer is not in it, answer "I don't know".
```

**Check:** the first answer is correct: Ines Barro, in 2009. For the second question, the model says that the text does not
give the director. In fourteen tests, it never invented a name.

The same instruction, "I don't know", works much better here than in step 1. The model can `compare` the question with a
text, but it cannot search in its parameters for what it does not know.

<details>
<summary>Hint</summary>

If the model does not wait for your question, the text was probably copied on several lines. Copy it again on one line, or
put `"""` before and after it.

</details>

<p>
  <img alt="" src="../../../docs/images/sections/section-4.svg" width="100%">
</p>

## Step 3: read an image

*In the lesson: [how an image becomes tokens](../README.md#how-an-image-becomes-tokens).*

The `starter/` folder contains `invoice.png`, a fictional invoice of 800 × 640 pixels. Open it to see the correct total. Then
write the path of the image at the beginning of your question:

```text
/set verbose
/clear
./invoice.png What is the total of this invoice? Answer with the number only.
```

The command `/set verbose` shows the number of tokens. Look at `prompt eval count`, which counts the tokens that the
model reads. Then type `/clear`, and ask the same question `without` the image.

**Check:** Ollama displays `Added image`, and the model answers 1731.00. It reads 528 tokens with the image, and 26 without
it. Without the image, it can still answer with an invented number, such as 1958.25. The first answer about an image can take 10 to 20 seconds.

The difference comes from the image. For this model, one patch is a square of 32 pixels:

```math
\text{tokens} = \frac{800}{32} \times \frac{640}{32} = 25 \times 20 = 500
```

The other two tokens mark the beginning and the end of the image.

<details>
<summary>Hint</summary>

If you do not see `Added image`, the path is wrong. Type `/bye`, go to the `starter/` folder, and start the model again.

</details>

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-5.svg" width="100%">
</p>

## Step 4: hide a number

*In the lesson: [example: a scanned invoice](../README.md#example-a-scanned-invoice).*

The file `invoice-stain.png` is the same invoice, but a stain covers two digits of the total.

<div align="center">

<img alt="The invoice of Brindlemoor Office Supplies. It lists 12 monitors for 1,380.00, 8 keyboards for 196.00 and 5 lamps for 155.00. A brown stain hides two digits of the total" src="starter/invoice-stain.png" width="560">

</div>

Ask for the total three times, with `/clear` before each question:

```text
/clear
./invoice-stain.png What is the total of this invoice? Answer with the number only.
```

Then ask the model to calculate the total from the lines that are still visible:

```text
/clear
./invoice-stain.png Add the three amounts of this invoice. Write each calculation, then the total.
```

**Check:** the model gives a complete total, and it does not mention the stain. We obtained 1472.00, 1555.00 and 1967.00.
With the calculation, we obtained 1,731.00 every time, which is correct.

> [!NOTE]
> In our tests, the model also added pounds or dollars, but the invoice gives no currency. A correct total does not mean
> that everything else is correct.

<p>
  <img alt="" src="../../../docs/images/sections/section-6.svg" width="100%">
</p>

## Step 5: ask for intermediate steps

*In the lesson: [reasoning models and effort](../README.md#reasoning-models-and-effort).*

Keep the token counter on. Ask for a direct answer first:

```text
/clear
A meeting room has 3 rows of 7 chairs. We remove 4 chairs, then we add 2 rows of 5 chairs. How many chairs are in the room? Answer with the number only.
```

Then ask for the calculations:

```text
/clear
A meeting room has 3 rows of 7 chairs. We remove 4 chairs, then we add 2 rows of 5 chairs. How many chairs are in the room? Write each calculation, then the answer.
```

Compare the two answers, and the `eval count`, which counts the tokens that the model writes.

**Check:** the correct answer is 27. The direct answer is usually wrong: we obtained 10, 11, 14, 18 and 55, with 3 tokens.
With the calculations, the answer was 27 in all our tests, with 185 to 353 tokens. Each step becomes a part of the text
that the model reads for the next one.

Type `/bye` to leave Ollama.

> [!NOTE]
> Qwen3.5 also has a reasoning mode, which writes the steps alone. It is active when we remove `--think=false`. With this
> small model and without a graphics card, it wrote for more than one minute on this question.

<!-- page break -->

<p>
  <img alt="" src="../../../docs/images/sections/section-7.svg" width="100%">
</p>

## Step 6: make your own benchmark

*In the lesson: [benchmarks](../README.md#benchmarks) and
[how to choose a model for a task](../README.md#how-to-choose-a-model-for-a-task).*

You now compare the two sizes of the model. The diagram shows the method.

<div align="center">

![The same five questions go to two models, 2B and 0.8B. The answers of each model are compared with the correct answers. We then choose the smallest model that is good enough](../../../docs/images/02-characteristics-of-an-llm/lab-benchmark.svg#gh-light-mode-only)
![The same five questions go to two models, 2B and 0.8B. The answers of each model are compared with the correct answers. We then choose the smallest model that is good enough](../../../docs/images/02-characteristics-of-an-llm/lab-benchmark-dark.svg#gh-dark-mode-only)

</div>

1. **Questions**: the same five questions for each model.
2. **Models**: the two sizes of Qwen3.5.
3. **Answers**: compared with the correct answers, which we know in advance.
4. **Choice**: the smallest model that is good enough for the task.

Start each model with `ollama run`, its name and `--think=false`. Ask the five questions, with `/clear` before each one:

1. **Missing fact**: the text of step 2, with the question about the director.
2. **Invoice**: `./invoice.png What is the total of this invoice? Answer with the number only.`
3. **Clock**: `./clock.png What time does this clock show? Answer with the time only.`
4. **Counting**: `./squares.png How many blue squares are in this image? Answer with the number only.`
5. **Calculation**: the second question of step 5.

We asked each question four times. Write the number of correct answers that you obtain.

<table>
  <tr>
    <th align="left" width="200">Question</th>
    <th align="left" width="200">Correct answer</th>
    <th align="center" width="150">Ours, 2B</th>
    <th align="center" width="150">Ours, 0.8B</th>
    <th align="center" width="150">Yours, 2B</th>
    <th align="center" width="150">Yours, 0.8B</th>
  </tr>
  <tr>
    <td>1. Missing fact</td>
    <td>The text does not say it</td>
    <td align="center">4 of 4</td>
    <td align="center">4 of 4</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>2. Invoice</td>
    <td>1,731.00</td>
    <td align="center">4 of 4</td>
    <td align="center">4 of 4</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>3. Clock</td>
    <td>1:37</td>
    <td align="center">2 of 4</td>
    <td align="center">0 of 4</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>4. Counting</td>
    <td>23</td>
    <td align="center">0 of 4</td>
    <td align="center">0 of 4</td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <td>5. Calculation</td>
    <td>27</td>
    <td align="center">4 of 4</td>
    <td align="center">2 of 4</td>
    <td></td>
    <td></td>
  </tr>
</table>

**Check:** your table is complete, and you can say which model you choose to read the total of clean invoices, and why.

In our tests, both models read the clean invoice, so `0.8B` is enough for this task, with half the disk space. For the clock and the
calculation, the larger model is better, but it read the clock correctly only half of the time. Neither model can count the squares: we must use another method for this task.

> [!NOTE]
> Twenty answers for each model are not enough for a real decision. They show the method. A company tests many real
> documents, including difficult ones.

> [!TIP]
> **Go further**
>
> - Test a photo of your own, such as a receipt or a handwritten note. It stays on your computer. Write the correct answers
>   before you ask the model.
> - Ask a question of step 6 in your own language. Compare the result with English.
>
> To remove a model from your computer, use `ollama rm`, followed by its name.

<p>
  <img alt="" src="../../../docs/images/sections/section-8.svg" width="100%">
</p>

## Key points

- A model can invent a fact about a company that does not exist, with a different answer each time.
- A source in the context makes the answer more reliable. The model can also see that a fact is missing.
- When a number is hidden in an image, the model writes a likely number, without a warning. A calculation can reveal the error.
- Intermediate steps use more tokens, but they give better results in a calculation.
- A small benchmark on our own task helps us to choose the smallest model that is good enough.

## Sources

- [Qwen3.5 on Ollama](https://ollama.com/library/qwen3.5/tags), checked on 2026-12-28
- [Vision](https://docs.ollama.com/capabilities/vision) and [thinking](https://docs.ollama.com/capabilities/thinking), by
  Ollama, checked on 2026-12-28
