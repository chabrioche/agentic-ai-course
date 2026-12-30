# Pictures of OpenCode

This script draws the pictures of OpenCode in the lessons and the labs: an example of a session, in a terminal window on macOS.

The sessions are examples that we write, not recordings. The interface is the one of OpenCode 2.7.0 with its default dark theme: the script
writes each screen in a real terminal ([xterm.js](https://xtermjs.org/)), with the same font, colors and layout as the application.

## Prepare

You need Node.js 20 or later, and the fonts [JetBrains Mono](https://www.jetbrains.com/lp/mono/) and [Inter](https://rsms.me/inter/).

```bash
cd design/opencode
npm install
npx playwright install chromium
```

## Draw the pictures of a lesson

Each lesson has one file in [`scenes/`](scenes). It lists the pictures of the lesson and of its lab.

```bash
node draw.mjs scenes/04-what-is-an-agent.json                 # All the pictures of lesson 4
node draw.mjs scenes/04-what-is-an-agent.json opencode-run    # Only one
```

The pictures go to `docs/images/04-what-is-an-agent/`. Each one has a transparent background.

## Describe a session

```json
"opencode-run": {
  "folder": "signals",
  "title": "Update signal status",
  "agent": "Agent",
  "context": "2.1K (51%) · 93% cache",
  "items": [
    { "user": "Read filters.txt, then update the status of the filtered signals in signals.txt." },
    { "tools": "1 edit, 2 reads", "open": true },
    { "step": "Explored: 2 reads" },
    { "edit": "signals.txt", "diff": [[3, "-", "S-101, microphone, 8000 Hz, status: raw"], [3, "+", "S-101, microphone, 8000 Hz, status: filtered"]] },
    { "answer": "The status of the filtered signals has been updated in `signals.txt`." },
    { "done": "38.6s · 15.1 tok/s" }
  ]
}
```

| Key | Effect |
| :--- | :--- |
| `folder` | The folder of the session, in the status line and in the title of the window. A lab uses `Desktop/agent-lab` |
| `title`, `tabs` | The name of the session in its tab, and the other open sessions before it |
| `agent`, `model` | The agent and the model under the text field. The model is `qwen3.5:2b` by default |
| `context` | The size of the context, on the right of the status line |
| `rows` | The height of the window, in lines. Without it, the window has the height of its content. A smaller window shows the end of the session |
| `busy` | `true` when the model is still writing |
| `permission` | A question of permission in place of the text field, with an `action` and a `diff` |
| `models` | The list of models, in place of a session |

| Item | Effect |
| :--- | :--- |
| `user`, `files` | A message, and the files attached to it |
| `tools`, `open` | The summary of the actions, closed or open |
| `step` | One action in an open summary, such as a reading or a skill |
| `pending` | An action that waits for a permission |
| `edit`, `diff` | A change in a file. Each line is a number, a sign (`-`, `+` or a space) and a text |
| `shell`, `output` | A command typed with `!`, and its result |
| `answer` | The text of the model. `**text**` is strong, `` `text` `` is code, and a line that starts with `- ` is a list item |
| `done` | The last line of an answer: the time and the speed |

## Rules

- Write a plausible example. Use the files and the requests of the lesson or of the `lab/starter/` folder, and realistic values for a small local model.
- Count what the picture claims: if a command counts 29 words, the text above it has 29 words.
- Keep 80 columns, so that all the pictures have the same text size.
- The rules for the text around a picture are in [`design/README.md`](../README.md#pictures-of-opencode).
