// The drawings of the design: the frame with its cat, the wires, the tiles and the strips.
// The backgrounds of the slides, the strips of the lessons and the pictures of the lessons use them.
import { CAT_COLORS, CATS, CELL, drawing, MOVING_CATS } from './pixels.mjs'

export const NIGHT = '#101a33'
export const NIGHT_GRID = '#1a2643'
export const PAPER = '#ffffff'
export const WIRE = '#8492b0'
export const SIGNAL = '#ffc533'
// From pale to dark blue. Yellow marks the small dots only.
export const BLUES = ['#cfe1fb', '#8fb8f2', '#4d8fe8', '#2468cc', '#0b4fa8']
export const SQUARE = 40

// Sizes and positions are in pixels.
export const rect = (x, y, width, height, color, more = '') => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"${more}/>`
export const page = (width, height, content, view = `0 0 ${width} ${height}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${width}" height="${height}" shape-rendering="crispEdges">${content}</svg>\n`
export const steps = (length, step) => Array.from({ length: Math.floor(length / step) + 1 }, (_, i) => i * step + 0.5)
export const grid = (x, y, width, height, step, color) =>
  `<path fill="none" stroke="${color}" d="${steps(width, step).map((at) => `M${x + at} ${y}v${height}`).join('')}${steps(height, step).map((at) => `M${x} ${y + at}h${width}`).join('')}"/>`
export const night = (width, height, left = 0) => rect(0, 0, width, height, NIGHT) + grid(left, 0, width - left, height, SQUARE, NIGHT_GRID)

export const wire = (d) => `<path d="${d}" fill="none" stroke="${WIRE}" stroke-width="2" stroke-dasharray="2 5"/>`
export const dot = (x, y, more = '') => rect(x - 4, y - 4, 8, 8, SIGNAL, more)
// A dot that lights up in its turn, as if something traveled along the wire
const signalDot = (x, y, turn) => dot(x, y, ` style="animation:signal 4s step-end ${turn * 0.5 - 4}s infinite"`)

// The light on what the signal of a strip passes, at `start` seconds. It is invisible without animations.
export const glow = (x, y, width, height, start) =>
  `<rect x="${x - width / 2}" y="${y - height / 2}" width="${width}" height="${height}" fill="none" stroke="${SIGNAL}" stroke-width="4" opacity="0" style="animation:glow 4s linear ${start - 4}s infinite"/>`

// A cat at a position, with cells of `cell` pixels
export const place = (x, y, cell, content) => `<g transform="translate(${x} ${y}) scale(${cell / CELL})">${content}</g>`
export const still = (name) => drawing(CATS[name], CAT_COLORS)
// A cat that moves. Without animations, only the first frame of each layer is visible. `delay` is in seconds: two
// cats of a picture do not blink together.
export const alive = (name, delay) =>
  MOVING_CATS[name].flatMap(([seconds, , frames], layer) =>
    frames.map(([left, top, rows], i) => {
      const move = seconds ? ` style="animation:${name}${layer}${i} ${seconds}s step-end -${delay}s infinite"` : ''
      return `<g${i ? ' opacity="0"' : ''}${move}>${drawing(rows, CAT_COLORS, left, top)}</g>`
    }),
  ).join('')

// The cat in its frame, on a grid with cells of its own size. (x, y) is the center.
export function frame(name, x, y, width, height = width, delay) {
  const [columns, rows] = [Math.max(...CATS[name].map((row) => row.length)), CATS[name].length]
  const margin = height > 150 ? 100 : 28
  const cell = Math.floor(Math.min((width - margin) / columns, (height - margin) / rows))
  const [across, down] = [Math.floor((width - 24) / cell) * cell, Math.floor((height - 24) / cell) * cell]
  return rect(x - width / 2, y - height / 2, width, height, '#dfeafb', ' stroke="#c3cde0" stroke-width="2"') +
    grid(x - across / 2, y - down / 2, across, down, cell, '#ccdcf5') +
    place(x - Math.round((columns * cell) / 2), y - Math.round((rows * cell) / 2), cell, delay === undefined ? still(name) : alive(name, delay))
}

// What a model works with: one white sign on a square of color
export const SIGNS = {
  code: ['..x..x..', '.x....x.', 'x......x', '.x....x.', '..x..x..'],
  document: ['xxxxx..', 'x...xx.', 'x....x.', 'x.xx.x.', 'x....x.', 'x.xx.x.', 'xxxxxx.'],
  action: ['...xx', '..xx.', '.xxxx', '..xx.', '.xx..'],
  numbers: ['.....x', '...x.x', '...x.x', '.x.x.x', '.x.x.x'],
  message: ['xxxxxxx', 'x.....x', 'x.x.x.x', 'x.....x', 'xxxxxxx', '.xx....'],
  key: ['.xxx...', 'x...x..', 'x...xxx', 'x...x.x', '.xxx...'],
}
export function tile(sign, x, y, color, size = 56) {
  const rows = SIGNS[sign]
  const cell = Math.floor(size / 16)
  const [width, height] = [Math.max(...rows.map((row) => row.length)) * cell, rows.length * cell]
  return rect(x - size / 2, y - size / 2, size, size, color) +
    place(x - Math.round(width / 2), y - Math.round(height / 2), cell, drawing(rows, { x: '#ffffff' }))
}

// The cat in the middle of a circuit: two tiles on each side, `reach` pixels away from the frame
export function circuit(name, x, y, size, reach, signs = ['code', 'document', 'numbers', 'message']) {
  const side = (direction, pair, colors) => {
    const edge = x + (direction * size) / 2
    const [start, turn, end] = [14, reach / 2, reach].map((distance) => edge + direction * distance)
    const arm = (way) => wire(`M${start} ${y + way * 24}H${turn}V${y + way * 90}H${end}`)
    return arm(-1) + arm(1) + wire(`M${start} ${y}H${end + direction * 56}`) +
      [-24, 0, 24].map((down) => dot(start, y + down)).join('') + dot(turn + direction * 26, y) +
      pair.map((sign, i) => tile(sign, end + direction * 28, y + (i ? 90 : -90), colors[i])).join('')
  }
  return side(-1, signs.slice(0, 2), [BLUES[3], BLUES[2]]) + side(1, signs.slice(2), [BLUES[4], BLUES[3]]) + frame(name, x, y, size)
}

export const ramp = (x, y, width, height) => [0, 1, 2, 3, 4].map((i) => rect(x + i * width, y, width, height, BLUES[i])).join('')

// Strips move on GitHub.
const HEIGHT = 150
const MIDDLE = HEIGHT / 2
const WIDTH = 1280
const LINE = `M0 ${MIDDLE}H${WIDTH}`
// The signal crosses a strip in 4 seconds, and lights up what it passes.
const CROSSING = `<path d="${LINE}" pathLength="100" fill="none" stroke="${SIGNAL}" stroke-width="4" stroke-dasharray="2 200" opacity="0" style="animation:cross 4s linear infinite"/>`
const passes = (x) => (x / WIDTH) * 4
export const signal = (...places) => places.map((x) => signalDot(x, MIDDLE, passes(x) * 2)).join('')
export const small = (sign, x, color) => tile(sign, x, MIDDLE, color) + glow(x, MIDDLE, 56, 56, passes(x))
export const boxed = (name, x, delay = 0) => {
  const width = name === 'sleep' ? 200 : 124
  return frame(name, x, MIDDLE, width, 124, delay) + glow(x, MIDDLE, width, 124, passes(x))
}
export const strip = (content) => {
  const all = wire(LINE) + CROSSING + content
  return page(WIDTH, HEIGHT, moves(all) + night(WIDTH, HEIGHT) + all)
}
// The style of a strip has only the movements of what it shows.
export function moves(content) {
  const css = Object.entries(MOVING_CATS).filter(([name]) => content.includes(`animation:${name}0`)).flatMap(([name, layers]) =>
    layers.flatMap(([seconds, moments, frames], layer) =>
      seconds ? frames.map((_, i) => `@keyframes ${name}${layer}${i}{${moments.map(([at, shown]) => `${at}%{opacity:${shown === i ? 1 : 0}}`).join('')}}`) : [],
    ),
  )
  const signals = {
    signal: '0%{opacity:1}25%,100%{opacity:.35}',
    cross: '0%{opacity:1;stroke-dashoffset:0}100%{opacity:1;stroke-dashoffset:-100}',
    glow: '0%{opacity:1}25%,100%{opacity:0}',
  }
  css.push(...Object.entries(signals).filter(([name]) => content.includes(`animation:${name} `)).map(([name, frames]) => `@keyframes ${name}{${frames}}`))
  return `<style>${css.join('')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
}
