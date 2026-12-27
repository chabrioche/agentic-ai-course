// The pictures of the lessons: backgrounds of slides, covers of booklets and strips between sections.
//   npm run scenes
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder, ROOT } from './design.mjs'
import { CAT_COLORS, CATS, CELL, drawing, MOVING_CATS } from './pixels.mjs'

const NIGHT = '#101a33'
const NIGHT_GRID = '#1a2643'
const PAPER = '#ffffff'
const WIRE = '#8492b0'
const SIGNAL = '#ffc533'
// From pale to dark blue. Yellow marks the small dots only.
const BLUES = ['#cfe1fb', '#8fb8f2', '#4d8fe8', '#2468cc', '#0b4fa8']
const SQUARE = 40

// Sizes and positions are in pixels.
const rect = (x, y, width, height, color, more = '') => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"${more}/>`
const page = (width, height, content, view = `0 0 ${width} ${height}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${width}" height="${height}" shape-rendering="crispEdges">${content}</svg>\n`
const steps = (length, step) => Array.from({ length: Math.floor(length / step) + 1 }, (_, i) => i * step + 0.5)
const grid = (x, y, width, height, step, color) =>
  `<path fill="none" stroke="${color}" d="${steps(width, step).map((at) => `M${x + at} ${y}v${height}`).join('')}${steps(height, step).map((at) => `M${x} ${y + at}h${width}`).join('')}"/>`
const night = (width, height, left = 0) => rect(0, 0, width, height, NIGHT) + grid(left, 0, width - left, height, SQUARE, NIGHT_GRID)

const wire = (d) => `<path d="${d}" fill="none" stroke="${WIRE}" stroke-width="2" stroke-dasharray="2 5"/>`
const dot = (x, y, more = '') => rect(x - 4, y - 4, 8, 8, SIGNAL, more)

// A cat at a position, with cells of `cell` pixels
const place = (x, y, cell, content) => `<g transform="translate(${x} ${y}) scale(${cell / CELL})">${content}</g>`
const still = (name) => drawing(CATS[name], CAT_COLORS)
// A cat that moves. Without animations, only the first frame of each layer is visible. `delay` is in seconds: two
// cats of a picture do not blink together.
const alive = (name, delay) =>
  MOVING_CATS[name].flatMap(([seconds, , frames], layer) =>
    frames.map(([left, top, rows], i) => {
      const move = seconds ? ` style="animation:${name}${layer}${i} ${seconds}s step-end -${delay}s infinite"` : ''
      return `<g${i ? ' opacity="0"' : ''}${move}>${drawing(rows, CAT_COLORS, left, top)}</g>`
    }),
  ).join('')

// The cat in its frame, on a grid with cells of its own size. (x, y) is the center.
function frame(name, x, y, width, height = width, delay) {
  const [columns, rows] = [Math.max(...CATS[name].map((row) => row.length)), CATS[name].length]
  const margin = height > 150 ? 100 : 28
  const cell = Math.floor(Math.min((width - margin) / columns, (height - margin) / rows))
  const [across, down] = [Math.floor((width - 24) / cell) * cell, Math.floor((height - 24) / cell) * cell]
  return rect(x - width / 2, y - height / 2, width, height, '#dfeafb', ' stroke="#c3cde0" stroke-width="2"') +
    grid(x - across / 2, y - down / 2, across, down, cell, '#ccdcf5') +
    place(x - Math.round((columns * cell) / 2), y - Math.round((rows * cell) / 2), cell, delay === undefined ? still(name) : alive(name, delay))
}

// What a model works with: one white sign on a square of color
const SIGNS = {
  code: ['..x..x..', '.x....x.', 'x......x', '.x....x.', '..x..x..'],
  document: ['xxxxx..', 'x...xx.', 'x....x.', 'x.xx.x.', 'x....x.', 'x.xx.x.', 'xxxxxx.'],
  action: ['...xx', '..xx.', '.xxxx', '..xx.', '.xx..'],
  numbers: ['.....x', '...x.x', '...x.x', '.x.x.x', '.x.x.x'],
  message: ['xxxxxxx', 'x.....x', 'x.x.x.x', 'x.....x', 'xxxxxxx', '.xx....'],
  key: ['.xxx...', 'x...x..', 'x...xxx', 'x...x.x', '.xxx...'],
}
function tile(sign, x, y, color, size = 56) {
  const rows = SIGNS[sign]
  const cell = Math.floor(size / 16)
  const [width, height] = [Math.max(...rows.map((row) => row.length)) * cell, rows.length * cell]
  return rect(x - size / 2, y - size / 2, size, size, color) +
    place(x - Math.round(width / 2), y - Math.round(height / 2), cell, drawing(rows, { x: '#ffffff' }))
}

// The cat in the middle of a circuit: two tiles on each side, `reach` pixels away from the frame
function circuit(name, x, y, size, reach) {
  const side = (direction, signs, colors) => {
    const edge = x + (direction * size) / 2
    const [start, turn, end] = [14, reach / 2, reach].map((distance) => edge + direction * distance)
    const arm = (way) => wire(`M${start} ${y + way * 24}H${turn}V${y + way * 90}H${end}`)
    return arm(-1) + arm(1) + wire(`M${start} ${y}H${end + direction * 56}`) +
      [-24, 0, 24].map((down) => dot(start, y + down)).join('') + dot(turn + direction * 26, y) +
      signs.map((sign, i) => tile(sign, end + direction * 28, y + (i ? 90 : -90), colors[i])).join('')
  }
  return side(-1, ['code', 'document'], [BLUES[3], BLUES[2]]) + side(1, ['numbers', 'message'], [BLUES[4], BLUES[3]]) + frame(name, x, y, size)
}

const ramp = (x, y, width, height) => [0, 1, 2, 3, 4].map((i) => rect(x + i * width, y, width, height, BLUES[i])).join('')

const section = (content) => page(1280, 720, night(1280, 720, 800) + content)
const panel = (content) => page(420, 720, night(420, 720, 10) + content)
const cover = (content) => page(1280, 1110, night(1280, 1110) + content)

const BACKGROUNDS = {
  icon: page(44, 44, place(24, 14, 4, still('head')), '20 8 44 44'),
  title: page(1280, 720, night(1280, 720) + wire('M0 500H274') + wire('M1006 500H1280') + dot(130, 500) + dot(1150, 500) + circuit('helmet', 640, 500, 260, 180)),
  'section-1': section(
    wire('M1040 0V230') + wire('M1040 490V720') + wire('M800 360H910') + wire('M1170 360H1280') + dot(1040, 110) + dot(1040, 610) +
      tile('document', 840, 360, BLUES[2]) + tile('message', 1240, 360, BLUES[4]) + frame('kitten', 1040, 360, 260),
  ),
  'section-2': section(
    wire('M860 0V180H1220V720') + wire('M860 720V540H1220') + wire('M800 360H930') + wire('M1150 360H1280') + dot(860, 90) + dot(1220, 630) +
      tile('message', 860, 540, BLUES[2]) + tile('code', 1220, 180, BLUES[3]) + frame('dark', 1040, 360, 220),
  ),
  'section-3': section(
    ramp(800, 560, 96, 160) + wire('M1040 420V560') + wire('M848 560V280H910') + wire('M1232 560V280H1170') +
      dot(1040, 490) + dot(848, 420) + dot(1232, 420) + frame('helmet', 1040, 280, 260),
  ),
  'section-4': section(
    `<circle cx="1040" cy="360" r="190" fill="none" stroke="${WIRE}" stroke-width="2" stroke-dasharray="2 5" shape-rendering="auto"/>` +
      tile('key', 1040, 170, BLUES[2], 64) + tile('numbers', 1230, 360, BLUES[3], 64) + tile('action', 1040, 550, BLUES[4], 64) + tile('code', 850, 360, BLUES[1], 64) +
      frame('sleep', 1040, 360, 280, 220),
  ),
  statement: page(
    1280, 720,
    rect(0, 0, 1280, 720, '#0b4fa8') + grid(0, 0, 1280, 720, SQUARE, '#1759b1') + rect(72, 560, 120, 8, SIGNAL),
  ),
  activity: page(
    1280, 720,
    rect(0, 0, 1280, 720, BLUES[0]) + rect(960, 0, 320, 720, NIGHT) + grid(960, 0, 320, 720, SQUARE, NIGHT_GRID) +
      wire('M1120 0V250') + wire('M1120 470V720') + dot(1120, 130) + dot(1120, 590) + frame('helmet', 1120, 360, 220),
  ),
  recap: page(
    1280, 720,
    rect(0, 0, 1280, 720, PAPER) + rect(0, 640, 1280, 80, NIGHT) + grid(0, 640, 1280, 80, SQUARE, NIGHT_GRID) + place(1100, 640 - CATS.helmet.length * 6, 6, still('helmet')),
  ),
  night: panel(wire('M210 0V250') + wire('M210 470V720') + dot(210, 120) + dot(210, 600) + frame('nap', 210, 360, 220)),
  books: panel(
    wire('M210 0V130') + wire('M210 350V720') + tile('document', 210, 530, BLUES[3], 64) + dot(210, 60) + dot(210, 400) + frame('kitten', 210, 240, 220),
  ),
  question: panel(
    wire('M0 250H100') + wire('M320 250H420') + wire('M210 360V480') + dot(210, 420) + tile('message', 210, 512, BLUES[4], 64) + frame('dark', 210, 250, 220),
  ),
  'cover-lesson': cover(circuit('helmet', 640, 820, 320, 190)),
  'cover-lab': cover(ramp(0, 1010, 256, 100) + circuit('kitten', 640, 790, 300, 190)),
}

// Strips move on GitHub. The dots of a wire light up one after the other, as if something traveled along it.
const HEIGHT = 150
const MIDDLE = HEIGHT / 2
const signal = (...places) => places.map((x, i) => dot(x, MIDDLE, ` style="animation:signal 4s step-end ${i * 0.5 - 4}s infinite"`)).join('')
const small = (sign, x, color) => tile(sign, x, MIDDLE, color)
const boxed = (name, x, delay = 0) => frame(name, x, MIDDLE, name === 'sleep' ? 200 : 124, 124, delay)
const strip = (content) => page(1280, HEIGHT, moves(content) + night(1280, HEIGHT) + wire(`M0 ${MIDDLE}H1280`) + content)
// The style of a strip has only the movements of what it shows.
function moves(content) {
  const css = Object.entries(MOVING_CATS).filter(([name]) => content.includes(`animation:${name}0`)).flatMap(([name, layers]) =>
    layers.flatMap(([seconds, moments, frames], layer) =>
      seconds ? frames.map((_, i) => `@keyframes ${name}${layer}${i}{${moments.map(([at, shown]) => `${at}%{opacity:${shown === i ? 1 : 0}}`).join('')}}`) : [],
    ),
  )
  css.push('@keyframes signal{0%{opacity:1}25%,100%{opacity:.35}}')
  return `<style>${css.join('')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
}

// Lessons share these strips, in this order.
const STRIPS = [
  strip(signal(80, 200, 520, 760, 1080, 1200) + small('document', 340, BLUES[2]) + boxed('kitten', 640) + small('message', 940, BLUES[4])),
  strip(signal(80, 160, 420, 520, 620) + boxed('dark', 290) + ramp(800, 55, 80, 40)),
  strip(signal(80, 760, 840, 1140, 1210) + ramp(160, 55, 96, 40) + boxed('helmet', 990)),
  strip(signal(80, 200, 500, 780, 1080, 1200) + small('key', 340, BLUES[1]) + boxed('sleep', 640) + small('action', 940, BLUES[4])),
  strip(ramp(0, 55, 80, 40) + signal(480, 800) + boxed('nap', 640) + ramp(880, 55, 80, 40)),
  strip(signal(100, 440, 540, 860, 1180) + boxed('helmet', 270, 1) + small('code', 700, BLUES[3]) + boxed('dark', 1010, 3)),
  strip(signal(80, 160, 420, 500) + boxed('stretch', 290) + ramp(600, 55, 96, 40) + signal(1160, 1220)),
  strip(ramp(80, 55, 80, 40) + signal(640, 740, 1120, 1200) + boxed('sleep', 930, 1)),
]

function write(folder, pictures) {
  mkdirSync(folder, { recursive: true })
  for (const [name, picture] of Object.entries(pictures)) writeFileSync(join(folder, `${name}.svg`), picture)
  console.log(`Wrote ${Object.keys(pictures).length} pictures in ${folder}`)
}

write(join(designFolder(DEFAULT_DESIGN), 'backgrounds'), BACKGROUNDS)
write(join(ROOT, 'docs/images/sections'), Object.fromEntries(STRIPS.map((picture, i) => [`section-${i + 1}`, picture])))
