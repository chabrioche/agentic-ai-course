// Record a real session of OpenCode: node record.mjs <folder> <script.json> <recording.json>
// It saves everything that OpenCode sends to the terminal, with the time.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import pty from 'node-pty'
import { openTerminal } from './terminal.mjs'

const KEYS = { enter: '\r', escape: '\x1b', tab: '\t', 'shift+tab': '\x1b[Z', 'ctrl+j': '\n' }
const [folder, scriptFile, output] = process.argv.slice(2)
const { columns = 92, rows = 30, steps } = JSON.parse(readFileSync(scriptFile, 'utf8'))
const cwd = resolve(folder)
const sleep = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000))

// The parent folder is the home folder, so that OpenCode shows a short path, and starts without personal settings.
const opencode = pty.spawn(resolve(import.meta.dirname, 'node_modules/.bin/opencode'), ['--standalone'], {
  name: 'xterm-256color', cols: columns, rows, cwd,
  env: { ...process.env, HOME: dirname(cwd), TERM: 'xterm-256color', COLORTERM: 'truecolor' },
})
const terminal = await openTerminal({ columns, rows, onAnswer: (data) => opencode.write(data) })
const started = Date.now()
const now = () => (Date.now() - started) / 1000
const events = []
let queue = Promise.resolve()
opencode.onData((data) => {
  events.push([now(), data])
  queue = queue.then(() => terminal.write(data)).catch(() => {})
})
const screen = async () => {
  await queue
  return terminal.text()
}

// Wait until the answer is complete, or until OpenCode asks for a permission.
async function wait(limit) {
  const start = now()
  let previous = ''
  let changed = now()
  await sleep(2)
  while (now() - start < limit) {
    const text = await screen()
    if (text !== previous) [previous, changed] = [text, now()]
    if (text.includes('Allow once')) return 'permission'
    if (now() - changed > 2.5 && !text.includes('interrupt')) return 'done'
    await sleep(0.3)
  }
  return 'time limit'
}

const actions = {
  sleep,
  wait,
  async type(text) {
    for (const letter of text) {
      opencode.write(letter)
      await sleep(0.035)
    }
    await sleep(0.8)
  },
  async key(name) {
    opencode.write(KEYS[name])
    await sleep(0.6)
  },
  // Accept each permission, after the time to read it.
  async agree(limit) {
    while ((await wait(limit)) === 'permission') {
      await sleep(2.5)
      opencode.write(KEYS.enter)
      await sleep(1)
    }
  },
  // Click on each closed group of actions, such as "+ 2 edits, 1 read", to show its content.
  async open() {
    const lines = (await screen()).split('\n')
    for (let row = lines.length; row > 0; row--) {
      const group = lines[row - 1].match(/^\s+\+ (?=\d+ (edit|read|tool|command))/)
      if (!group) continue
      for (const button of 'Mm') opencode.write(`\x1b[<0;${group[0].length};${row}${button}`)
      await sleep(1.2)
    }
  },
  // Stop here if the session is not useful for the lesson.
  async expect(pattern) {
    if (new RegExp(pattern).test(await screen())) return
    console.error(`The screen does not contain ${pattern}`)
    process.exit(1)
  },
}

await sleep(7)
const start = now()
for (const [action, value] of steps) await actions[action](value)
writeFileSync(output, JSON.stringify({ columns, rows, start, end: now(), events }))
console.log(await screen())
opencode.kill()
await terminal.close()
process.exit(0)
