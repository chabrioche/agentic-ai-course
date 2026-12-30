// Draw the example sessions of a lesson: node draw.mjs scenes/04-what-is-an-agent.json [name-of-one-picture]
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const here = dirname(fileURLToPath(import.meta.url))
const xterm = dirname(createRequire(import.meta.url).resolve('@xterm/xterm/package.json'))

// The colors of OpenCode 2.7.0 with its default dark theme
const C = {
  back: '080808', block: '141414', field: '202020', text: 'ffffff', answer: 'eeeeee', gray: '808080', number: '8f8f8f',
  agent: '7699fe', strong: 'f5a742', bullet: 'fab283', code: '7fd88f', chip: '93a2b7', choice: '23344b',
  minus: 'e26a75', minusSide: '2d1f26', minusLine: '37222c', plus: 'b8db87', plusSide: '1b2b34', plusLine: '20303b',
}

const seg = (text, fg = C.text, bg = C.back, bold = false) => ({ text, fg, bg, bold })
const width = (segments) => segments.reduce((sum, part) => sum + [...part.text].length, 0)
const fill = (segments, size, bg) => [...segments, seg(' '.repeat(Math.max(0, size - width(segments))), C.text, bg)]

function wrap(text, size) {
  const lines = []
  for (const paragraph of text.split('\n')) {
    let line = ''
    for (const word of paragraph.split(' ')) {
      if (line && (line + ' ' + word).length > size) { lines.push(line); line = word } else line = line ? line + ' ' + word : word
    }
    lines.push(line)
  }
  return lines
}

// **strong** and `code` in an answer
function inline(text, fg = C.answer, bg = C.back) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter(Boolean).map((part) =>
    part.startsWith('**') ? seg(part.slice(2, -2), C.strong, bg, true)
      : part.startsWith('`') ? seg(part.slice(1, -1), C.code, bg) : seg(part, fg, bg))
}

// Wrap a text with marks: the marks do not count in the length of a line
function wrapInline(text, size) {
  const plain = (line) => line.replace(/\*\*|`/g, '')
  const lines = []
  for (const paragraph of text.split('\n')) {
    let line = ''
    let open = ''
    for (const word of paragraph.split(' ')) {
      if (line && plain(line + ' ' + word).length > size) {
        lines.push(line + open)
        line = open + word
      } else line = line ? line + ' ' + word : word
      for (const mark of word.match(/\*\*|`/g) ?? []) open = open === mark ? '' : mark
    }
    lines.push(line)
  }
  return lines
}

function screen(scene) {
  const cols = scene.cols ?? 80
  const inner = cols - 5 // Width of a block, after its bar
  const agent = scene.agent ?? 'Agent'
  const model = scene.model ?? 'qwen3.5:2b'
  const row = (...segments) => fill(segments.flat(), cols, C.back)
  const blank = () => row()
  const block = (bar, bg, ...segments) => row(seg('  '), seg('┃', bar, bg), fill(segments.flat(), inner, bg), seg('  '))
  const diff = (lines, indent, size) => lines.flatMap(([number, sign, text]) => {
    const indent0 = text.match(/^ */)[0] // A line of code keeps its indentation
    const pieces = wrap(text.trimStart(), size - indent0.length).map((piece) => indent0 + piece)
    if (sign === ' ') return pieces.map((piece, index) => [seg(' '.repeat(indent + 1) + (index ? ' ' : number), C.number, C.block), seg('   ' + piece, C.text, C.block)])
    const [mark, side, line] = sign === '-' ? [C.minus, C.minusSide, C.minusLine] : [C.plus, C.plusSide, C.plusLine]
    return pieces.map((piece, index) => [seg(' '.repeat(indent), C.text, C.block), seg(' ', C.text, side),
      seg(index ? ' ' : String(number), C.number, side), seg(index ? '  ' : ' ' + sign, mark, side), seg(' ', C.text, side),
      seg(piece.padEnd(size), C.text, line), seg('   ', C.text, C.block)])
  })

  const body = []
  for (const item of scene.items ?? []) {
    if (item.user) {
      body.push(block(C.agent, C.block))
      for (const line of wrap(item.user, inner - 4)) body.push(block(C.agent, C.block, seg('  ' + line, C.text, C.block)))
      if (item.files) {
        const lines = [[]]
        for (const file of item.files) {
          if (width(lines.at(-1)) + file.length + 9 > inner - 4) lines.push([])
          lines.at(-1).push(seg(' file ', C.block, C.chip, true), seg(` ${file} `, C.gray, C.field), seg(' ', C.text, C.block))
        }
        for (const chips of lines) body.push(block(C.agent, C.block), block(C.agent, C.block, seg('  ', C.text, C.block), chips))
      }
      body.push(block(C.agent, C.block), blank())
    } else if (item.tools) {
      body.push(item.open ? row(seg(`     − ${item.tools}`)) : row(seg('     '), seg(`+ ${item.tools}`, C.gray)), blank())
    } else if (item.step) {
      body.push(row(seg('     '), seg(`→ ${item.step}`, C.gray)), blank())
    } else if (item.pending) {
      body.push(row(seg('     '), seg(`← ${item.pending}`, C.strong)), blank())
    } else if (item.edit) {
      body.push(block(C.back, C.block), block(C.back, C.block, seg(`  ← Edit ${item.edit}`, C.gray, C.block)), block(C.back, C.block))
      for (const line of diff(item.diff, 3, inner - 11)) body.push(block(C.back, C.block, line))
      body.push(block(C.back, C.block), blank())
    } else if (item.shell) {
      body.push(block(C.back, C.block), block(C.back, C.block, seg(`  $ ${item.shell}`, C.text, C.block)), block(C.back, C.block))
      for (const line of item.output.split('\n')) body.push(block(C.back, C.block, seg(`  ${line}`, C.gray, C.block)))
      body.push(block(C.back, C.block), blank())
    } else if (item.answer) {
      for (const paragraph of item.answer.split('\n')) {
        const isBullet = paragraph.startsWith('- ')
        const lines = wrapInline(isBullet ? paragraph.slice(2) : paragraph, cols - 7 - (isBullet ? 2 : 0))
        lines.forEach((line, index) => body.push(row(seg('     '), isBullet ? seg(index ? '  ' : '- ', C.bullet) : [], inline(line))))
      }
      body.push(blank())
    } else if (item.done) {
      body.push(row(seg('     '), seg(item.agent ?? agent, C.agent), seg(` · ${model} · ${item.done}`, C.gray)), blank())
    }
  }

  // The bottom of the screen: a question of permission, or the text field and the status line
  const bottom = []
  if (scene.permission) {
    const bar = C.choice
    bottom.push(block(bar, C.block), block(bar, C.block, seg('  ', C.text, C.block), seg('△', C.strong, C.block), seg(' Permission required', C.text, C.block)),
      block(bar, C.block, seg('    ', C.text, C.block), seg('→', C.gray, C.block), seg(` ${scene.permission.action}`, C.text, C.block)), block(bar, C.block))
    for (const line of diff(scene.permission.diff, 1, inner - 9)) bottom.push(block(bar, C.block, line))
    const keys = [...(cols < 90 ? [] : [seg('ctrl+f ', C.text, C.field), seg('fullscreen', C.gray, C.field), seg('  ', C.text, C.field)]), // A narrow window has less room
      seg('⇆ ', C.text, C.field), seg('select', C.gray, C.field), seg('  enter ', C.text, C.field), seg('confirm', C.gray, C.field), seg('   ', C.text, C.field)]
    const choices = [seg('  ', C.text, C.field), seg(' Allow once ', C.text, C.choice), seg('  Always allow   Reject', C.text, C.field)]
    bottom.push(block(bar, C.block), block(bar, C.block), block(bar, C.field),
      block(bar, C.field, fill(choices, inner - width(keys), C.field), keys), block(bar, C.field), blank())
  } else {
    const field = (...segments) => row(seg('  '), seg('┃', C.agent), fill(segments.flat(), inner, C.field), seg('  '))
    bottom.push(field(), field(seg('  ', C.text, C.field), seg(' ', C.text, C.text)), field(),
      field(seg('  ', C.text, C.field), seg(agent, C.agent, C.field), seg(' · ', C.gray, C.field), seg(`${model} `, C.text, C.field), seg('Ollama', C.gray, C.field)),
      row(seg('  '), seg('╹', C.agent), seg('▀'.repeat(inner), C.field), seg('  ')))
    const right = scene.busy
      ? [seg('shift+tab '), seg('agents', C.gray), seg('  ctrl+p '), seg('commands', C.gray), seg('  ')]
      : [seg(scene.context ?? '', C.gray), seg('  ctrl+p '), seg('commands', C.gray), seg('  ')]
    const left = scene.busy
      ? [seg('   '), ...['1c2234', '26304c', '374570', '5066a8', '7ba0e7', C.agent].map((color) => seg('■', color)), seg('⬝⬝', '3d4d7e'), seg(' esc '), seg('interrupt', C.gray)]
      : [seg('  '), seg(`~/${scene.folder}`, C.gray)]
    bottom.push([...fill(left, cols - width(right), C.back), ...right], blank())
  }

  // The tabs: the sessions that are open
  const tab = (title, isActive) => {
    if (!isActive) return [seg(('   ' + title).padEnd(32), C.gray)]
    const letters = [...title]
    if (letters.length <= 29) return [seg('   '), seg(title.padEnd(29), C.text, C.field, true)].map((part) => ({ ...part, bg: C.field }))
    const fade = ['d2d2d2', '9d9d9d', '676767', '323232']
    return [seg('   ', C.text, C.field), seg(letters.slice(0, 25).join(''), C.text, C.field, true),
      ...fade.map((color, index) => seg(letters[25 + index], color, C.field, true))]
  }
  const busyTab = [seg(' ', C.text, C.field), seg('⠙', C.chip, C.field), seg(' ', C.text, C.field), seg((scene.title ?? '').padEnd(29), C.text, C.field, true)]
  const top = [row(...(scene.tabs ?? []).map((title) => tab(title, false)), scene.busy ? busyTab : tab(scene.title ?? 'New session', true), seg(' + ', C.gray)), blank()]

  // A window that is too small shows the end of the conversation, like a terminal
  const rows = scene.rows ?? top.length + body.length + bottom.length
  const room = rows - top.length - bottom.length
  const visible = body.length > room ? body.slice(body.length - room) : [...body, ...Array.from({ length: room - body.length }, blank)]
  return { cols, rows, lines: [...top, ...visible, ...bottom] }
}

// The list of models, above the first screen of OpenCode
function models(scene) {
  const cols = scene.cols ?? 80
  const rows = scene.rows ?? 22
  const dim = (color) => color.match(/../g).map((part) => Math.round(parseInt(part, 16) * 0.42).toString(16).padStart(2, '0')).join('')
  const [back, field, block] = ['030303', dim(C.field), dim(C.block)]
  const row = (...segments) => fill(segments.flat(), cols, back)
  const lines = Array.from({ length: rows }, () => row())
  const left = 8
  const size = cols - 2 * left
  const start = Math.floor(rows / 2) - 1
  const box = (bg, ...segments) => row(seg(' '.repeat(left), C.text, back), seg('┃', dim(C.agent), block), fill(segments.flat(), size - 1, bg), seg(' '.repeat(left), C.text, back))
  lines[start] = box(block)
  lines[start + 1] = box(block, seg('  Ask anything...', dim(C.gray), block))
  lines[start + 2] = box(block)
  lines[start + 3] = box(block, seg('  Chat', dim(C.agent), block))
  lines[start + 4] = row(seg(' '.repeat(left), C.text, back), seg('╹', dim(C.agent), back), seg('▀'.repeat(size - 1), block, back))
  const keys = [seg('shift+tab ', dim(C.text), back), seg('agents', dim(C.gray), back), seg('  ctrl+p ', dim(C.text), back), seg('commands', dim(C.gray), back), seg(' '.repeat(left), C.text, back)]
  lines[start + 5] = [...fill([seg(' '.repeat(left) + `~/${scene.folder}`, dim(C.gray), back)], cols - width(keys), back), ...keys]
  lines[rows - 2] = [...fill([], cols - 9, back), seg('2.7.0    ', dim(C.gray), back)]

  const from = 14
  const wide = cols - 2 * from
  const put = (index, segments) => {
    const line = lines[index]
    let text = []
    let position = 0
    for (const part of line) { // Keep what is on the left and on the right of the list
      const letters = [...part.text]
      const before = letters.slice(0, Math.max(0, from - position)).join('')
      const after = letters.slice(Math.max(0, from + wide - position)).join('')
      if (before) text.push({ ...part, text: before })
      if (position <= from && position + letters.length > from) text.push(...segments)
      if (after) text.push({ ...part, text: after })
      position += letters.length
    }
    lines[index] = text
  }
  const list = (bg, ...segments) => fill(segments.flat(), wide, bg)
  const first = start - 6
  const content = [list(C.block), list(C.block, fill([seg('    ', C.text, C.block), seg('S', C.block, C.gray), seg('earch models', C.gray, C.block)], wide - 7, C.block), seg('esc    ', C.gray, C.block)), list(C.block),
    list(C.block, seg('    Ollama', C.gray, C.block, true)),
    ...scene.models.map((name) => name === scene.model
      ? list(C.choice, seg('▌', C.agent, C.block), seg(' ', C.text, C.choice), seg('▪', C.agent, C.choice), seg(` ${name}`, C.text, C.choice))
      : list(C.block, seg(`    ${name}`, C.text, C.block))),
    list(C.block), list(C.field),
    list(C.field, fill([seg('    connect integration ', C.text, C.field), seg('ctrl+a', C.gray, C.field)], wide - 19, C.field), seg('favorite ', C.text, C.field), seg('ctrl+f', C.gray, C.field), seg('    ', C.text, C.field)),
    list(C.field)]
  content.forEach((segments, index) => put(first + index, segments))
  return { cols, rows, lines }
}

const ansi = ({ lines }) => {
  const rgb = (color) => color.match(/../g).map((part) => parseInt(part, 16)).join(';')
  let text = '\x1b[?25l'
  lines.forEach((line, index) => {
    text += `\x1b[${index + 1};1H`
    for (const part of line) text += `\x1b[0;38;2;${rgb(part.fg)};48;2;${rgb(part.bg)}${part.bold ? ';1' : ''}m${part.text}`
  })
  return text + '\x1b[0m'
}

const [file, only] = process.argv.slice(2)
const { topic, pictures } = JSON.parse(readFileSync(file, 'utf8'))
const folder = join(here, '../../docs/images', topic)
mkdirSync(folder, { recursive: true })
const browser = await chromium.launch()
for (const [name, scene] of Object.entries(pictures)) {
  if (only && only !== name) continue
  const drawn = scene.models ? models(scene) : screen(scene)
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1200, height: 1600 } })
  await page.setContent(`<style>${readFileSync(join(xterm, 'css/xterm.css'), 'utf8')}
    body { margin: 0; background: transparent }
    #picture { display: inline-block; padding: 14px 26px 38px }
    #window { border-radius: 10px; overflow: hidden; background: #${C.back}; box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.8), 0 12px 26px rgba(0, 0, 0, 0.34) }
    #bar { position: relative; height: 28px; background: linear-gradient(#3a3a3c, #2c2c2e); border-bottom: 1px solid #000;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16); border-radius: 10px 10px 0 0 }
    #bar i { position: absolute; top: 8px; width: 12px; height: 12px; border-radius: 50%; box-sizing: border-box; border: 0.5px solid rgba(0, 0, 0, 0.25) }
    #bar b { display: block; text-align: center; font: 600 13px/28px Inter, sans-serif; color: #b9b9bd; letter-spacing: -0.1px }
    #terminal { padding: 4px 6px 2px }
    .xterm-viewport { overflow: hidden !important } .xterm .xterm-scrollable-element > .scrollbar { display: none !important }</style>
    <span style="font-family: 'JetBrains Mono'">a<b>b</b></span>
    <div id="picture"><div id="window"><div id="bar"><i style="left: 9px; background: #ff5f57"></i><i style="left: 29px; background: #febc2e"></i>
    <i style="left: 49px; background: #28c840"></i><b></b></div><div id="terminal"></div></div></div>
    <script>${readFileSync(join(xterm, 'lib/xterm.js'), 'utf8')}</script>`)
  await page.evaluate(async ([cols, rows, text, title]) => {
    await document.fonts.ready
    document.querySelector('span').remove()
    document.querySelector('#bar b').textContent = title
    const terminal = new Terminal({ cols, rows, fontFamily: 'JetBrains Mono', fontSize: 15, lineHeight: 1.15, scrollback: 0, cursorBlink: false,
      cursorInactiveStyle: 'block', allowProposedApi: true, theme: { background: '#080808', cursor: '#ffffff' } })
    terminal.open(document.getElementById('terminal'))
    await new Promise((done) => terminal.write(text, done))
    await new Promise((done) => setTimeout(done, 150))
  }, [drawn.cols, drawn.rows, ansi(drawn), `${basename(scene.folder)} — opencode — ${drawn.cols}×${drawn.rows}`])
  await page.locator('#picture').screenshot({ path: join(folder, `${name}.png`), omitBackground: true })
  await page.close()
  console.log(`${topic}/${name}.png: ${drawn.rows} lines`)
}
await browser.close()
