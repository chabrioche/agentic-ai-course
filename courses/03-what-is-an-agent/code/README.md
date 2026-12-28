# Code: a small agent

This program shows the loop of an agent: a model, three tools and about 130 lines of Python. The
[lesson](../README.md#the-loop-in-code) explains it.

The agent works in the `files/` folder, which contains invented invoices. Its goal is to write a reminder for each invoice that
is more than 30 days late.

## Run it

You need Python 3.9 or newer, and nothing to install. You also need an API key. By default, the program uses the
[API of Mistral AI](https://docs.mistral.ai/). One run uses about 5,000 tokens, which costs less than 0.01 $.

```bash
export LLM_API_KEY="your key"
python agent.py             # the agent
python agent.py --chatbot   # the same request, without tools
```

On Windows, in PowerShell, write `$env:LLM_API_KEY = "your key"` instead of the first line.

Before it writes a file, the agent shows the text and asks for your approval. Type `y` to accept.

These environment variables change the model:

| Variable | Meaning | Default value |
| --- | --- | --- |
| `LLM_API_KEY` | The API key. Never write it in a file of the repository | None |
| `LLM_MODEL` | The name of the model | `mistral-5-0-flash` |
| `LLM_API_URL` | The address of the API | `https://api.mistral.ai/v1/chat/completions` |

The program uses the "chat completions" format, which other providers and local servers also accept. We tested it only with the
API of Mistral AI.

## Expected result

This is the real output of a run on 28 December 2026. The text and the number of steps can change between runs.

```text
Step 1: 284 tokens read, 114 written
  action: list_files {}
  result: 'customers.csv\ninvoices.csv\nnotes.txt'

Step 2: 409 tokens read, 43 written
  action: read_file {"name": "customers.csv"}
  result: 'customer_id,company,contact\nC1,Atelier Morel,Lina Morel\nC2,Bois et Fil'
  action: read_file {"name": "invoices.csv"}
  result: 'invoice,customer_id,amount_eur,due_date,paid\nF-101,C1,1200,2026-10-15,'
  action: read_file {"name": "notes.txt"}
  result: '2026-12-10: Norda Textiles disputes invoice F-103. The legal team hand'

Step 3: 645 tokens read, 543 written
  action: write_file {"name": "reminders.txt", "content": "Bois et Fils — Dear Karim Haddad

--- The agent wants to write reminders.txt ---
Bois et Fils — Dear Karim Haddad,

This is a friendly reminder that invoice F-102 for €850, due on 2026-11-02, remains unpaid and is 56 days overdue. Please arrange payment or contact us regarding its status.

Papeterie Rive — Dear Tom Garnier,

This is a friendly reminder that invoice F-105 for €1,980, due on 2026-11-10, remains unpaid and is 48 days overdue. Please arrange payment or contact us regarding its status.

---
Allow? (y/n) y
  result: 'reminders.txt was written.'

Step 4: 1196 tokens read, 22 written
  action: read_file {"name": "reminders.txt"}
  result: 'Bois et Fils — Dear Karim Haddad,\n\nThis is a friendly reminder that in'

Step 5: 1329 tokens read, 232 written
Created `reminders.txt` with two reminders:

- **Bois et Fils:** Invoice F-102, €850, 56 days overdue.
- **Papeterie Rive:** Invoice F-105, €1,980, 48 days overdue.

Norda Textiles’ invoice F-103 was excluded because `notes.txt` states that it is disputed and handled by the legal team, with instructions not to send a reminder.
```

With the default files, a correct result contains two reminders, for the invoices F-102 and F-105. The invoice F-103 is in dispute, and
F-104 is only 8 days late.

## Try something else

- Delete `files/reminders.txt` before a new run, because the agent can read it.
- Set `LLM_MODEL` to `mistral-small-2603`, and compare the reminders.
- Refuse the approval, and read what the agent answers.
