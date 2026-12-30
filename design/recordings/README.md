# Recordings of OpenCode

These scripts make the animations of OpenCode in the lessons. OpenCode really runs, in a real terminal
([xterm.js](https://xtermjs.org/)), with a local model. Nothing is drawn by hand.

## Prepare

You need Node.js 20 or later, Python with [Pillow](https://pillow.readthedocs.io/), [gifsicle](https://www.lcdf.org/gifsicle/), the font
[JetBrains Mono](https://www.jetbrains.com/lp/mono/), and [Ollama](https://ollama.com/) with the model:

```bash
cd design/recordings
npm install
npx playwright install chromium
ollama pull qwen3.5:2b
```

## Make an animation

1. Copy the `lab/starter/` folder of a lesson to a short path, in an empty folder. The example uses lesson 4. The parent folder becomes the home folder of OpenCode.
2. Write the steps of the session in a JSON file, like [`example.json`](example.json).
3. Record the session, draw its screens, then assemble them:

```bash
node record.mjs /tmp/demo/divider example.json session.json
node draw.mjs session.json /tmp/screens
python3 assemble.py /tmp/screens ../../docs/images/04-what-is-an-agent/opencode-run.gif
```

The last command writes the GIF, and a PNG of the last screen for the slides and the PDF. If the text of the PNG is too small on a slide, add two
numbers to keep only a part of its height, for example `470 1780`, in pixels. The animation always shows the full screen.

| Step | Effect |
| :--- | :--- |
| `["type", "text"]` | Writes a text, letter by letter |
| `["key", "enter"]` | Presses a key: `enter`, `escape`, `tab`, `shift+tab`, or `ctrl+j` for a new line |
| `["wait", 60]` | Waits for the end of the answer, 60 seconds at most |
| `["agree", 60]` | The same, and accepts each permission |
| `["open"]` | Opens the closed groups of actions, to show what the agent did |
| `["expect", "2 edits"]` | Stops without a recording if this text is not on the screen |
| `["sleep", 2]` | Leaves 2 seconds to read |

## Rules

- A small model gives another result at each session. Record again until the session shows the idea, then write in the lesson what it really
  shows, and how often it happens.
- Do not run another program at the same time: the model becomes slow.
- `draw.mjs` keeps at most 1.5 seconds of each wait where nothing new appears. The speed of the text is the real one.
- Choose the number of rows for the content, between 24 and 46. Keep 92 columns, so that all the animations have the same text size.
- Look at the last screen: it must be clear alone, because the slides and the PDF show only this one.
