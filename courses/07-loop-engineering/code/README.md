# Code: a small loop

This program shows a loop around a model: the model writes a text, a program checks it, and the errors start a new round. The
[lesson](../README.md#why-does-the-check-decide-the-result) explains it.

The task is a payment reminder with exact rules, such as 70 to 80 words and at most 12 words in each sentence. The invoice and the
customer are invented. To keep the program short, the model has no tools: it is a loop around a model, and not around a complete agent.

## Run it

Everything runs on your computer: no account and no key. You need Python 3.9 or newer, and [Ollama](https://ollama.com/download). The default
model takes 3.4 GB on the disk. We tested the program on Linux, with 16 GB of memory.

```bash
ollama pull gemma3:4b
python loop.py                # one loop, with the errors of each round
python loop.py --compare 10   # four ways to work, with 10 runs of each
```

Without a graphics card, one loop takes from 1 to 3 minutes, and the comparison more than 30 minutes. Start with `--compare 2`.

To use another model, download it with `ollama pull`, then write its name in the environment variable `LLM_MODEL`. If the model does not fit in the
memory, Ollama stops with an error.

## Expected result

This is a real output of 28 December 2026. The model writes another text at each run, and more than half of the loops stop without a
correct text.

```text
Round 1: 4 error(s), 275 tokens in total
  - This sentence has 15 words. Cut it in two, because the maximum is 12: "Dear Karim Haddad of Bois et Fils, this is a friendly reminder regarding invoice F-102."
  - This sentence has 15 words. Cut it in two, because the maximum is 12: "The amount due was 850 EUR, and it was originally due on 2 November 2026."
  - This sentence has 14 words. Cut it in two, because the maximum is 12: "We would appreciate it if you could process this payment as soon as possible."
  - This sentence has 15 words. Cut it in two, because the maximum is 12: "Kindly review the invoice details and arrange for the full amount to be settled promptly."

Round 2: 2 error(s), 838 tokens in total
  - This sentence has 13 words. Cut it in two, because the maximum is 12: "Bois et Fils, regarding invoice F-102, we remind you of the outstanding amount."
  - The word "please" is forbidden.

Round 3: 0 error(s), 1279 tokens in total

Result: passed

Bois et Fils, we are writing to remind you about invoice F-102. The invoice amount was 850 EUR. It was due on 2 November 2026. Today is 28 December 2026. This payment is now considerably overdue. We require immediate attention to this outstanding balance. Kindly review invoice F-102. Ensure full payment is made promptly. We appreciate your cooperation in resolving this matter quickly. Maintaining efficient payment practices is vital for our business relationship.
```

The check accepts this text, but the name of Karim Haddad is missing. No rule of the check looks at it.

Here are the results of the comparison, with 10 runs of each way to work:

| Way to work | Correct texts | Average rounds | Average tokens |
| --- | --- | --- | --- |
| One request | 0 of 10 | 1.0 | 269 |
| Loop, the model checks | 0 of 10 | 6.0 | 2,644 |
| Loop, the program checks, vague message | 4 of 10 | 4.9 | 1,800 |
| Loop, the program checks, precise message | 4 of 10 | 4.5 | 1,823 |

The scores change when you start again. In 12 other runs of the last way, 5 texts were correct.

## Try something else

- Add a rule to `check` that asks for the name "Karim Haddad", and look at the new texts.
- Change `MAX_ROUNDS`, and compare the number of correct texts with the number of tokens.
- Remove one rule from `GOAL` and from `check`, and compare the scores.
