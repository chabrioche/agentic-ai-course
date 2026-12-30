// The terminal of the recordings: xterm.js, in Chromium. The same settings are used to record and to draw.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { chromium } from 'playwright'

const xterm = dirname(createRequire(import.meta.url).resolve('@xterm/xterm/package.json'))

export async function openTerminal({ columns, rows, onAnswer }) {
  const browser = await chromium.launch()
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1400, height: 1400 } })
  await page.setContent(`<style>${readFileSync(join(xterm, 'css/xterm.css'), 'utf8')}
    body { margin: 0; background: #0a0a0a } #terminal { display: inline-block; padding: 14px }</style>
    <span style="font-family: 'JetBrains Mono'">a<b>b</b></span><div id="terminal"></div>
    <script>${readFileSync(join(xterm, 'lib/xterm.js'), 'utf8')}</script>`)
  await page.exposeFunction('answer', onAnswer ?? (() => {}))
  await page.evaluate(async ([columns, rows]) => {
    await document.fonts.ready
    document.querySelector('span').remove()
    window.terminal = new Terminal({
      cols: columns, rows, fontFamily: 'JetBrains Mono', fontSize: 15, lineHeight: 1.15,
      cursorBlink: false, allowProposedApi: true, theme: { background: '#0a0a0a' },
    })
    terminal.open(document.getElementById('terminal'))
    terminal.focus()
    terminal.onData((data) => window.answer(data)) // OpenCode asks the terminal what it can do
  }, [columns, rows])

  return {
    write: (data) => page.evaluate((text) => new Promise((done) => terminal.write(text, done)), data),
    text: () => page.evaluate(() => {
      const { active } = terminal.buffer
      return Array.from({ length: terminal.rows }, (_, row) => active.getLine(active.viewportY + row).translateToString(true)).join('\n')
    }),
    picture: () => page.locator('#terminal').screenshot(),
    close: () => browser.close(),
  }
}
