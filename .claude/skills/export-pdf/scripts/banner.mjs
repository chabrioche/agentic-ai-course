// The animated pictures of the main README: mountains in big pixels, from one day to the next.
//   npm run banner
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { designFolder, ROOT } from './design.mjs'
import { skyline } from './landscape.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WORDS = JSON.parse(readFileSync(join(designFolder('dither'), 'banner-words.json'), 'utf8'))
const WIDTH = 1280
const BAR = 60
const INK = '#18181b'

// The same mountains at four times of the day. Ramps go from the front to the back, and from dark to light.
const DAY = {
  sky: '#dfeeff',
  ramps: [
    ['#0a3069', '#0550ae', '#2f81f7', '#80b8ff'],
    ['#3d6b00', '#5e9200', '#78b900', '#b5e05a'],
    ['#ff8204', '#ffa92e', '#ffc533', '#ffe08a'],
  ],
}
const EVENING = {
  sky: '#ffd3a8',
  ramps: [
    ['#1b1b45', '#2d2f7a', '#5a4fb0', '#a06cc0'],
    ['#2f4d12', '#557a10', '#a08a1c', '#f0b13a'],
    ['#c4320a', '#fa500f', '#ff8204', '#ffc533'],
  ],
}
const NIGHT = {
  sky: '#151a3a',
  ramps: [
    ['#0b0e22', '#0a2350', '#0b3f86', '#2f6fd0'],
    ['#0b0e22', '#0d3326', '#1b5a34', '#3f8f4a'],
    ['#1a1d45', '#2b2f66', '#454a92', '#7a80c8'],
  ],
}
const MORNING = {
  sky: '#ffe3d6',
  ramps: [
    ['#132a5c', '#2458a8', '#5b8fe0', '#a9c6f5'],
    ['#2f6b3a', '#4f9448', '#86bd55', '#c6e08a'],
    ['#fa500f', '#ff8a5c', '#ffb48a', '#ffd9b8'],
  ],
}

// Ordered dithering, as in dither.mjs: each cell compares its value with a repeated 4 x 4 grid.
const GRID = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
function pick(value, last, x, y) {
  const isAbove = value % 1 > (GRID[(y % 4) * 4 + (x % 4)] + 0.5) / 16
  return Math.min(last, Math.floor(value) + (isAbove ? 1 : 0))
}

// One path for each tone. Neighbors of the same tone become one rectangle.
function mountains({ light, distance }, columns, rows, cell, fill) {
  const paths = new Map()
  const tone = (x, y) => {
    const i = y * columns + x
    if (x >= columns || distance[i] === -1) return null
    return `${pick(Math.max(0, distance[i]) * 2, 2, x + 2, y + 1)}${pick(light[i] * 3, 3, x, y)}`
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; ) {
      const name = tone(x, y)
      let end = x + 1
      while (end < columns && tone(end, y) === name) end++
      const run = `M${x} ${y}h${end - x}v1h${x - end}z`
      if (name) paths.set(name, (paths.get(name) ?? '') + run)
      x = end
    }
  }
  const drawn = [...paths].sort().map(([name, d]) => `<path ${fill(name)} d="${d}"/>`)
  return `<g transform="scale(${cell})">${drawn.join('')}</g>`
}

const box = (x, y, width, height, attributes) => `<path ${attributes} d="M${x} ${y}h${width}v${height}h${-width}z"/>`
const move = (x, y) => `transform:translate(${x}px,${y}px)`

// A round shape in pixels: the sun or the moon.
function disc(radius, cell, attributes, bite = () => false) {
  let d = ''
  for (let y = -radius; y < radius; y++) {
    for (let x = -radius; x < radius; x++) {
      if (Math.hypot(x + 0.5, y + 0.5) <= radius && !bite(x, y)) d += `M${x * cell} ${y * cell}h${cell}v${cell}h${-cell}z`
    }
  }
  return `<path ${attributes} d="${d}"/>`
}

const CLOUDS = [
  ['....####......', '..########....', '.############.', '##############'],
  ['...###....', '.#######..', '##########'],
]
const cloud = (rows, cell) =>
  `<path fill="#fff" d="${rows.flatMap((row, y) => [...row.matchAll(/#+/g)].map((run) => `M${run.index * cell} ${y * cell}h${run[0].length * cell}v${cell}h${-run[0].length * cell}z`)).join('')}"/>`

const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

function svg(height, label, css, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${label}"><style>${css}${STILL}</style>${content}</svg>\n`
}

// The first banner: a whole day in 32 seconds.
function hero() {
  const [height, cell, seconds] = [680, 10, 32]
  const [columns, rows] = [WIDTH / cell, 38]
  const times = [
    [0, DAY],
    [34, DAY],
    [40, EVENING],
    [47, EVENING],
    [53, NIGHT],
    [84, NIGHT],
    [90, MORNING],
    [95, MORNING],
    [100, DAY],
  ]
  // Colors change in a few visible steps, like the rest.
  const cycle = (name, value) =>
    `.${name}{fill:${value(DAY)};animation:${name} ${seconds}s steps(5) infinite}@keyframes ${name}{${times.map(([at, time]) => `${at}%{fill:${value(time)}}`).join('')}}`
  const tones = [0, 1, 2].flatMap((ramp) => [0, 1, 2, 3].map((tone) => cycle(`t${ramp}${tone}`, (time) => time.ramps[ramp][tone])))
  const words = cycle('w', (time) => (time === NIGHT ? '#ffffff' : INK))

  // The sun and the moon rise and set behind the mountains, one step at a time.
  const arc = (name, from, to, start) => {
    const steps = 26
    const at = (i) => {
      const t = i / steps
      return move(Math.round((250 + 860 * t) / cell) * cell, Math.round((600 - 330 * Math.sin(Math.PI * t) ** 0.8) / cell) * cell)
    }
    const frames = Array.from({ length: steps + 1 }, (_, i) => `${(from + ((to - from) * i) / steps).toFixed(2)}%{${at(i)}}`)
    return `#${name}{${start};animation:${name} ${seconds}s step-end infinite}@keyframes ${name}{0%{${move(250, 700)}}${frames.join('')}${(to + 0.5).toFixed(1)}%,100%{${move(1110, 700)}}}`
  }
  // The day begins in the morning of the loop before, so the sun uses a delay.
  const sun = arc('sun', 4, 62, move(900, 270)).replace(`${seconds}s step-end`, `${seconds}s step-end -${seconds * 0.16}s`)
  const moon = arc('moon', 48, 92, move(250, 700))
  // The first position is the one that people see when they turned animations off.
  const drift = (name, still, duration, delay) =>
    `#${name}{${move(still, 0)};animation:drift ${duration}s steps(158) ${-delay}s infinite}`
  const css = [
    cycle('sky', (time) => time.sky),
    ...tones,
    words,
    sun,
    moon,
    `@keyframes drift{0%{${move(-300, 0)}}100%{${move(1280, 0)}}}`,
    drift('c0', 1040, 64, 48),
    drift('c1', 640, 88, 20),
    drift('c2', 180, 76, 70),
    `#clouds{animation:clouds ${seconds}s steps(4) infinite}@keyframes clouds{0%,40%{opacity:.95}50%,86%{opacity:.12}96%,100%{opacity:.95}}`,
    `#stars{opacity:0;animation:stars ${seconds}s steps(4) infinite}@keyframes stars{0%,47%{opacity:0}54%,83%{opacity:1}89%,100%{opacity:0}}`,
    '.s{animation:blink 3s step-end infinite}@keyframes blink{0%,100%{opacity:1}60%{opacity:.25}80%{opacity:1}}',
  ].join('')

  const view = skyline(columns, 66, rows, { seed: 7 })
  const stars = Array.from({ length: 34 }, (_, i) => {
    const x = Math.floor((i * 0.618034 * 128) % 128) * cell
    const y = 70 + Math.floor((i * 0.7548777 * 27) % 27) * cell
    if (x < 60 + WORDS.title.width && y < 220) return '' // Not behind the title.
    return box(x, y, i % 4 ? 5 : 10, i % 4 ? 5 : 10, `class="s" style="animation-delay:-${(i % 7) * 0.45}s" fill="${i % 5 ? '#fff' : '#ffc533'}"`)
  })
  const { title, name, note } = WORDS
  const nameEnd = 72 + name.width + 24
  const noteStart = WIDTH - 28 - note.width
  const peak = ['....w....', '...www...', '..ooowo..', '..ooooo..', '.gogoooo.', '.gggogoo.', 'ggggggggg']
  const icon = Object.entries({ w: '#fff', o: '#ff8204', g: '#78b900' }).map(
    ([key, color]) => `<path fill="${color}" d="${peak.flatMap((row, y) => [...row].map((c, x) => (c === key ? `M${x} ${y}h1v1h-1z` : ''))).join('')}"/>`,
  )
  const content = `<g shape-rendering="crispEdges">${box(0, 0, WIDTH, height, 'class="sky"')}<g id="stars">${stars.join('')}</g>
<g id="sun">${disc(6, cell, 'fill="#ffc533"')}${disc(4, cell, 'fill="#ffe08a"')}</g><g id="moon" transform="translate(250 700)">${disc(5, cell, 'fill="#fff4cf"', (x, y) => Math.hypot(x - 2, y + 2.5) < 4)}</g>
<g id="clouds"><g transform="translate(0 250)"><g id="c0">${cloud(CLOUDS[0], 14)}</g></g><g transform="translate(0 330)"><g id="c1">${cloud(CLOUDS[1], 12)}</g></g><g transform="translate(0 210)"><g id="c2">${cloud(CLOUDS[1], 16)}</g></g></g>
<g transform="translate(0 ${height - rows * cell})">${mountains(view, columns, rows, cell, (tone) => `class="t${tone}"`)}</g></g>
<path class="w" transform="translate(40 176)" d="${title.path}"/>
${box(0, 0, WIDTH, BAR, `fill="${INK}"`)}${box(nameEnd, 0, 1, BAR, 'fill="#3a3a40"')}${box(noteStart - 28, 0, 1, BAR, 'fill="#3a3a40"')}
<g shape-rendering="crispEdges" transform="translate(24 16) scale(4)">${icon.join('')}</g><path fill="#fff" transform="translate(72 38)" d="${name.path}"/><path fill="#fff" transform="translate(${noteStart} 37)" d="${note.path}"/>`
  return svg(height, 'Agentic AI Course. A day passes over a mountain range: the sun crosses the sky, evening comes, then the moon and the stars.', css, content)
}

// The last banner: a quiet night, with a shooting star from time to time.
function footer() {
  const [height, cell] = [360, 10]
  const [columns, rows] = [WIDTH / cell, 24]
  const view = skyline(columns, 60, rows, { seed: 11 })
  const css = [
    '.s{animation:blink 4s step-end infinite}@keyframes blink{0%,100%{opacity:1}55%{opacity:.2}75%{opacity:1}}',
    `#shoot{opacity:0;animation:shoot 9s step-end infinite}@keyframes shoot{0%{opacity:0;${move(0, 0)}}${Array.from({ length: 9 }, (_, i) => `${60 + i}%{opacity:1;${move(-40 * i, 20 * i)}}`).join('')}69%,100%{opacity:0;${move(0, 0)}}}`,
    `#fog{animation:fog 70s steps(158) -30s infinite}@keyframes fog{0%{${move(-300, 0)}}100%{${move(1280, 0)}}}`,
  ].join('')
  const stars = Array.from({ length: 40 }, (_, i) => {
    const x = Math.floor((i * 0.618034 * 128) % 128) * cell
    const y = 10 + Math.floor((i * 0.7548777 * 20) % 20) * cell
    return box(x, y, i % 4 ? 5 : 10, i % 4 ? 5 : 10, `class="s" style="animation-delay:-${(i % 7) * 0.6}s" fill="${i % 5 ? '#fff' : '#ffc533'}"`)
  })
  const trail = [0, 1, 2, 3].map((i) => box(i * 20, -i * 10, 20, 10, `fill="#fff" opacity="${1 - i * 0.25}"`)).join('')
  const fill = ([ramp, tone]) => `fill="${NIGHT.ramps[ramp][tone]}"`
  const content = `<g shape-rendering="crispEdges">${box(0, 0, WIDTH, height, `fill="${NIGHT.sky}"`)}${stars.join('')}
<g transform="translate(1040 90)">${disc(5, cell, 'fill="#fff4cf"', (x, y) => Math.hypot(x - 2, y + 2.5) < 4)}</g><g transform="translate(860 40)"><g id="shoot" opacity="0">${trail}</g></g>
<g opacity=".12" transform="translate(0 110)"><g id="fog">${cloud(CLOUDS[0], 14)}</g></g>
<g transform="translate(0 ${height - rows * cell})">${mountains(view, columns, rows, cell, fill)}</g></g>`
  return svg(height, 'Night over the mountains, with the moon and a shooting star.', css, content)
}

// One small picture of a mountain for each lesson, on 20 x 20 cells. It is too small for dither, so the sides of
// a mountain are flat: one in the light, one in the shade. Mountains go from the back to the front.
const BLUE = ['#80b8ff', '#2f81f7']
const DEEP = ['#2f81f7', '#0550ae']
const GREEN = ['#78b900', '#5e9200']
const ORANGE = ['#ff8204', '#fa500f']
const YELLOW = ['#ffc533', '#ff8204']
const DUSK = ['#7a80c8', '#454a92']
const SNOW = ['#ffffff', '#cce2ff']
const LESSONS = [
  // One high peak.
  { sky: DAY.sky, mountains: [{ x: 10, top: 3, sides: DEEP, snow: 4 }, { x: 2, top: 14, sides: GREEN }, { x: 18, top: 13, sides: GREEN }] },
  // Three heights to compare.
  { sky: MORNING.sky, mountains: [{ x: 15, top: 3, sides: ORANGE, snow: 3 }, { x: 9, top: 8, sides: YELLOW }, { x: 3, top: 13, sides: GREEN }] },
  // The sun between two peaks.
  { sky: DAY.sky, round: [10, 7, 3, '#ffc533'], mountains: [{ x: 3, top: 5, sides: GREEN }, { x: 17, top: 5, sides: GREEN }, { x: 10, top: 14, sides: DEEP }] },
  // Flat mountains of a canyon, in the evening.
  { sky: EVENING.sky, mountains: [{ x: 14, top: 5, flat: 3, slope: 0.5, sides: YELLOW }, { x: 5, top: 9, flat: 3, slope: 0.5, sides: ORANGE }] },
  // A range that surrounds a lower peak.
  { sky: DAY.sky, mountains: [{ x: 4, top: 4, sides: BLUE, snow: 3 }, { x: 16, top: 4, sides: BLUE, snow: 3 }, { x: 10, top: 9, sides: YELLOW }, { x: 0, top: 15, sides: GREEN }, { x: 20, top: 15, sides: GREEN }] },
  // The night, once the walk is over.
  { sky: NIGHT.sky, round: [15, 5, 3, '#fff4cf'], mountains: [{ x: 7, top: 6, sides: DUSK, snow: 3 }, { x: 16, top: 13, sides: ['#1b5a34', '#0d3326'] }] },
]
function lesson({ sky, round, mountains: peaks }) {
  const size = 20
  const colorOf = (x, y) => {
    let color = sky
    if (round && Math.hypot(x + 0.5 - round[0], y + 0.5 - round[1]) <= round[2]) color = round[3]
    for (const { x: center, top, sides, snow = 0, flat = 0, slope = 0.8 } of peaks) {
      const half = flat + Math.ceil((y - top + 1) * slope)
      if (y < top || x < center - half || x >= center + half) continue
      // The snow ends in a zigzag.
      const isSnow = y - top < snow + (x % 2 ? 1 : 0)
      color = (isSnow && snow ? SNOW : sides)[x < center ? 0 : 1]
    }
    return color
  }
  const paths = new Map()
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; ) {
      const color = colorOf(x, y)
      let end = x + 1
      while (end < size && colorOf(end, y) === color) end++
      if (color !== sky) paths.set(color, `${paths.get(color) ?? ''}M${x} ${y}h${end - x}v1h${x - end}z`)
      x = end
    }
  }
  const drawn = [...paths].map(([color, d]) => `<path fill="${color}" d="${d}"/>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 ${size} ${size}">${box(0, 0, size, size, `fill="${sky}"`)}${drawn}</svg>\n`
}

mkdirSync(FOLDER, { recursive: true })
const pictures = { 'banner.svg': hero(), 'end.svg': footer() }
LESSONS.forEach((view, i) => (pictures[`lesson-0${i + 1}.svg`] = lesson(view)))
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, name), picture)
  console.log(`Wrote docs/images/readme/${name}`)
}
