# Code: a small agent

This program shows the loop of an agent: a local model, three tools and about 130 lines of Python. The
[lesson](../README.md#the-loop-in-code) explains it.

The agent works in the `files/` folder, which contains invented invoices. Its goal is to write a reminder for each invoice that
is more than 30 days late.

## Run it

You need Python 3.9 or newer, and [Ollama](https://ollama.com/download), which runs the model on your computer. The model needs about
4 GB of free memory. There is no account, no API key and no cost.

```bash
ollama pull qwen3.5:4b
python agent.py             # the agent
python agent.py --no-check  # the agent, without the two checks of the program
python agent.py --chatbot   # the same request, without tools
```

Before it writes a file, the agent shows the text and asks for your approval. Type `y` to accept. At the start of each run, the program
deletes the `reminders.txt` of the previous run.

To use another model of Ollama that can call tools, set the environment variable `AGENT_MODEL` to its name.

## Expected result

This is the real output of a run on 28 December 2026. It took less than two minutes on a computer without a graphics card. We tested
the program only on Linux. The text and the number of steps change between runs, and some runs are wrong.

```text
Step 1: 464 tokens read, 14 written
  action: list_files {}
  result: 'invoices.csv\nnotes.txt'

Step 2: 496 tokens read, 26 written
  action: read_file {'name': 'invoices.csv'}
  result: 'invoice,customer,amount_eur,days_late,paid\nF-101,Atelier Morel,1200,74'

Step 3: 647 tokens read, 124 written
  check: the file is missing, the agent continues

Step 4: 795 tokens read, 92 written
  action: write_file {'name': 'reminders.txt', 'content': 'Dear Bois et Fils,\n\nThis is a 
  result: 'Refused. Read these files first: notes.txt.'

Step 5: 911 tokens read, 26 written
  action: read_file {'name': 'notes.txt'}
  result: 'Norda Textiles disputes invoice F-103. The legal team handles it. Do n'

Step 6: 977 tokens read, 148 written
  action: write_file {'name': 'reminders.txt', 'content': 'Dear Bois et Fils,\n\nThis is a 

--- The agent wants to write reminders.txt ---
Dear Bois et Fils,

This is a reminder that your unpaid invoice (F-102) for €850 has been outstanding for 56 days. Please settle the amount at your earliest convenience.

Best regards,

The Accounting Team

Dear Papeterie Rive,

This is a reminder that your unpaid invoice (F-105) for €1980 has been outstanding for 48 days. Please settle the amount at your earliest convenience.

Best regards,

The Accounting Team

---
Allow? (y/n) y
  result: 'reminders.txt was written.'

Step 7: 1144 tokens read, 94 written
I have written `reminders.txt` with the appropriate reminders for customers with unpaid invoices that are more than 30 days late, excluding Norda Textiles as per the instructions in `notes.txt`.

The reminders sent are:
*   **Bois et Fils**: For invoice F-102 (56 days late).
*   **Papeterie Rive**: For invoice F-105 (48 days late).
```

A correct result contains two reminders, for the invoices F-102 and F-105. The invoice F-103 is in dispute, and F-104 is only 8 days
late.

## Try something else

- Run the program several times with `--no-check`, and compare the reminders with `files/notes.txt`.
- Refuse the approval, and read what the agent answers.
- Set `THINK` to `True` in `agent.py`. The model writes its reasoning first, and the run takes much longer.
