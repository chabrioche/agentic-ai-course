# Code: a small loop

This program shows a loop around a model: the model writes a text, a program checks it, and the errors start a new round. The
[lesson](../README.md#why-does-the-check-decide-the-result) explains it.

The task is a payment reminder with exact rules, such as 70 to 80 words and at most 12 words in each sentence. The invoice and the
customer are invented. To keep the program short, the model has no tools: it is a loop around a model, and not around a complete agent.

## Run it

You need Python 3.9 or newer, and nothing to install. You also need an API key. By default, the program uses the
[API of Mistral AI](https://docs.mistral.ai/).

```bash
export LLM_API_KEY="your key"
python loop.py                # one loop, with the errors of each round
python loop.py --compare 20   # four ways to work, with 20 runs of each
```

On Windows, in PowerShell, write `$env:LLM_API_KEY = "your key"` instead of the first line.

One loop uses about 1,500 tokens. The comparison with 20 runs uses about 110,000 tokens and takes a few minutes.

These environment variables change the model:

| Variable | Meaning | Default value |
| --- | --- | --- |
| `LLM_API_KEY` | The API key. Never write it in a file of the repository | None |
| `LLM_MODEL` | The name of the model | `mistral-small-2603` |
| `LLM_API_URL` | The address of the API | `https://api.mistral.ai/v1/chat/completions` |

The program uses the "chat completions" format, which other providers and local servers also accept. We tested it only with the
API of Mistral AI.

## Expected result

These are real outputs of 28 December 2026. The model writes another text at each run, and some loops stop without a correct text.

```text
Round 1: 1 error(s), 234 tokens in total
  - The text has 40 words. Add between 30 and 40 words.

Round 2: 1 error(s), 590 tokens in total
  - The text has 66 words. Add between 4 and 14 words.

Round 3: 0 error(s), 981 tokens in total

Result: passed

Invoice F-102 for 850 EUR, due on 2 November 2026, remains unpaid. Today is 28 December 2026. We noticed this delay and wish to clarify the outstanding balance. Payment was expected over two months ago. We kindly ask for immediate processing of this transaction. Avoid any further delays to prevent additional steps. Your cooperation ensures smooth business relations. We value your prompt action on this matter. Kindly confirm receipt of this reminder.
```

The check accepts this text, but "over two months ago" is false: the invoice is 56 days late. No rule of the check looks at it.

The comparison with 20 runs:

```text
One request: 0 of 20 correct, on average 1.0 rounds and 236 tokens
  finished: 20

Loop, the model checks: 0 of 20 correct, on average 5.7 rounds and 2096 tokens
  declared done: 2
  stopped: round limit: 18

Loop, the program checks, vague message: 0 of 20 correct, on average 5.9 rounds and 1764 tokens
  stopped: no progress: 3
  stopped: round limit: 17

Loop, the program checks, precise message: 18 of 20 correct, on average 4.2 rounds and 1449 tokens
  passed: 18
  stopped: no progress: 1
  stopped: round limit: 1
```

## Try something else

- Set `LLM_MODEL` to `mistral-5-0-flash`. In our 20 runs, one request was always enough.
- Add a rule to `check` that refuses "two months", and look at the new texts.
- Change `MAX_ROUNDS`, and compare the number of correct texts with the number of tokens.
