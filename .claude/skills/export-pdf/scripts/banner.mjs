// The animated pictures of the main README: mountains in big flat pixels, from one day to the next.
//   npm run banner
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { designFolder, ROOT } from './design.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WORDS = JSON.parse(readFileSync(join(designFolder('dither'), 'banner-words.json'), 'utf8'))
const WIDTH = 1280
const BAR = 60
const INK = '#18181b'

// The same mountains at four times of the day. Each kind of rock has a side in the light and a side in the shade.
const DAY = {
  sky: '#dfeeff',
  far: ['#cce2ff', '#cce2ff'],
  snow: ['#ffffff', '#cce2ff'],
  blue: ['#2f81f7', '#0550ae'],
  orange: ['#ff8204', '#fa500f'],
  yellow: ['#ffc533', '#ff8204'],
  green: ['#78b900', '#5e9200'],
  meadow: ['#5e9200', '#4a7500'],
  water: ['#80b8ff', '#ffffff'],
}
const EVENING = {
  sky: '#ffd3a8',
  far: ['#ffbd85', '#ffbd85'],
  snow: ['#fff0dc', '#ffb48a'],
  blue: ['#6a5acd', '#3d3590'],
  orange: ['#fa500f', '#c4320a'],
  yellow: ['#ffa92e', '#e85d04'],
  green: ['#7d9a10', '#5a7410'],
  meadow: ['#5a7410', '#40560f'],
  water: ['#ffb48a', '#fff0dc'],
}
const NIGHT = {
  sky: '#151a3a',
  far: ['#1f2650', '#1f2650'],
  snow: ['#cfd6ff', '#8e97d8'],
  blue: ['#2b4a9e', '#1b2f70'],
  orange: ['#6a4a92', '#473270'],
  yellow: ['#7a80c8', '#4f559c'],
  green: ['#1f6b4a', '#154c38'],
  meadow: ['#154c38', '#0e3529'],
  water: ['#2f6fd0', '#cfd6ff'],
}
const MORNING = {
  sky: '#ffe3d6',
  far: ['#ffd0bc', '#ffd0bc'],
  snow: ['#ffffff', '#ffd0bc'],
  blue: ['#5b8fe0', '#3565b8'],
  orange: ['#ff8a5c', '#fa500f'],
  yellow: ['#ffc533', '#ff8a5c'],
  green: ['#86bd55', '#5f9a48'],
  meadow: ['#5f9a48', '#47793a'],
  water: ['#a9c6f5', '#ffffff'],
}

// Which rock is in each cell. Mountains go from the back to the front, and their ridge is not a straight line.
const RIDGE = [0, 0, 1, 1, 0, -1, -1, 0, 1, 2, 1, 0]
function rockAt(peaks, x, y) {
  let rock = null
  for (const { x: center, top, rock: kind, snow = 0, flat = 0, slope = 0.8, straight = false } of peaks) {
    const half = flat + Math.ceil((y - top + 1) * slope)
    if (y < top || x < center - half || x >= center + half) continue
    const ridge = straight ? 0 : RIDGE[(y - top) % RIDGE.length]
    // The snow ends in a zigzag.
    const isSnow = snow > 0 && y - top < snow + (x % 2 ? 1 : 0)
    rock = [isSnow ? 'snow' : kind, x < center + ridge ? 0 : 1]
  }
  return rock
}

// One path for each color. Neighbors of the same color become one rectangle.
function mountains(peaks, columns, rows, cell, fill) {
  const paths = new Map()
  const nameAt = (x, y) => (x < columns ? (rockAt(peaks, x, y)?.join('') ?? '') : null)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; ) {
      const name = nameAt(x, y)
      let end = x + 1
      while (nameAt(end, y) === name) end++
      if (name) paths.set(name, `${paths.get(name) ?? ''}M${x} ${y}h${end - x}v1h${x - end}z`)
      x = end
    }
  }
  const drawn = [...paths].map(([name, d]) => `<path ${fill(name.slice(0, -1), name.at(-1))} d="${d}"/>`)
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
  const [height, cell, seconds] = [680, 20, 32]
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
  const tones = Object.keys(DAY)
    .filter((rock) => rock !== 'sky')
    .flatMap((rock) => [0, 1].map((side) => cycle(`${rock}${side}`, (time) => time[rock][side])))
  const words = cycle('w', (time) => (time === NIGHT ? '#ffffff' : INK))

  // The sun and the moon rise and set behind the mountains, one step at a time.
  const arc = (name, from, to, start) => {
    const steps = 26
    const at = (i) => {
      const t = i / steps
      return move(Math.round((200 + 860 * t) / cell) * cell, Math.round((620 - 330 * Math.sin(Math.PI * t) ** 0.8) / cell) * cell)
    }
    const frames = Array.from({ length: steps + 1 }, (_, i) => `${(from + ((to - from) * i) / steps).toFixed(2)}%{${at(i)}}`)
    return `#${name}{${start};animation:${name} ${seconds}s step-end infinite}@keyframes ${name}{0%{${move(250, 700)}}${frames.join('')}${(to + 0.5).toFixed(1)}%,100%{${move(1110, 700)}}}`
  }
  // The day begins in the morning of the loop before, so the sun uses a delay.
  const sun = arc('sun', 4, 62, move(720, 300)).replace(`${seconds}s step-end`, `${seconds}s step-end -${seconds * 0.16}s`)
  const moon = arc('moon', 48, 92, move(250, 700))
  // The first position is the one that people see when they turned animations off.
  const drift = (name, still, duration, delay) =>
    `#${name}{${move(still, 0)};animation:drift ${duration}s steps(79) ${-delay}s infinite}`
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
    `#fall{animation:fall 1.2s steps(4) infinite}@keyframes fall{0%{${move(0, -4 * cell)}}100%{${move(0, 0)}}}`,
    '.s{animation:blink 3s step-end infinite}@keyframes blink{0%,100%{opacity:1}60%{opacity:.25}80%{opacity:1}}',
  ].join('')

  const peaks = [
    { x: 23, top: 18, rock: 'far', slope: 1.2, straight: true },
    { x: 38, top: 16, rock: 'far', slope: 1.1, straight: true },
    { x: 61, top: 11, rock: 'far', slope: 1, straight: true },
    { x: 50, top: 11, rock: 'blue', slope: 0.8, snow: 5 },
    { x: 10, top: 14, rock: 'blue', slope: 0.8, snow: 4 },
    { x: 61, top: 19, rock: 'yellow', slope: 0.9 },
    { x: 25, top: 19, rock: 'orange', slope: 0.9, snow: 3 },
    { x: 41, top: 22, rock: 'yellow', slope: 1 },
    { x: 2, top: 23, rock: 'green', slope: 1.4 },
    { x: 53, top: 26, rock: 'green', slope: 1.7 },
    { x: 17, top: 26, rock: 'green', slope: 1.6 },
    { x: 64, top: 29, rock: 'meadow', slope: 2 },
    { x: 6, top: 30, rock: 'meadow', slope: 2.4 },
    { x: 34, top: 31, rock: 'meadow', slope: 4 },
  ]
  // A stream comes down between two hills. Its light cells move down, and the pattern repeats every 4 rows.
  const stream = [[33, 27, 2, 2], [32, 29, 3, 2], [32, 31, 5, 3]].map(([x, y, w, h]) => `M${x * cell} ${y * cell}h${w * cell}v${h * cell}h${-w * cell}z`).join('')
  const foam = Array.from({ length: 16 }, (_, i) => `M${(32 + [1, 4, 2, 0][i % 4]) * cell} ${(22 + i) * cell}h${cell}v${cell}h${-cell}z`)
  const stars = Array.from({ length: 34 }, (_, i) => {
    const x = Math.floor((i * 0.618034 * 128) % 128) * 10
    const y = 70 + Math.floor((i * 0.7548777 * 27) % 27) * 10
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
<g id="sun">${disc(4, cell, 'fill="#ffc533"')}</g><g id="moon" transform="translate(250 700)">${disc(3, cell, 'fill="#fff4cf"')}</g>
<g id="clouds"><g transform="translate(0 240)"><g id="c0">${cloud(CLOUDS[0], cell)}</g></g><g transform="translate(0 340)"><g id="c1">${cloud(CLOUDS[1], cell)}</g></g><g transform="translate(0 220)"><g id="c2">${cloud(CLOUDS[1], cell)}</g></g></g>
${mountains(peaks, WIDTH / cell, height / cell, cell, (rock, side) => `class="${rock}${side}"`)}
<clipPath id="bed"><path d="${stream}"/></clipPath><path class="water0" d="${stream}"/><g clip-path="url(#bed)"><path id="fall" class="water1" d="${foam.join('')}"/></g></g>
<path class="w" transform="translate(40 176)" d="${title.path}"/>
${box(0, 0, WIDTH, BAR, `fill="${INK}"`)}${box(nameEnd, 0, 1, BAR, 'fill="#3a3a40"')}${box(noteStart - 28, 0, 1, BAR, 'fill="#3a3a40"')}
<g shape-rendering="crispEdges" transform="translate(24 16) scale(4)">${icon.join('')}</g><path fill="#fff" transform="translate(72 38)" d="${name.path}"/><path fill="#fff" transform="translate(${noteStart} 37)" d="${note.path}"/>`
  return svg(height, 'Agentic AI Course. A day passes over a mountain range: the sun crosses the sky, evening comes, then the moon and the stars.', css, content)
}

// The last banner: a quiet night, with a shooting star from time to time.
function footer() {
  const [height, cell] = [360, 20]
  const peaks = [
    { x: 30, top: 8, rock: 'far', slope: 1.3, straight: true },
    { x: 60, top: 6, rock: 'far', slope: 1.2, straight: true },
    { x: 14, top: 4, rock: 'blue', slope: 0.9, snow: 4 },
    { x: 42, top: 6, rock: 'blue', slope: 0.9, snow: 3 },
    { x: 25, top: 9, rock: 'orange', slope: 1 },
    { x: 57, top: 9, rock: 'yellow', slope: 1, snow: 2 },
    { x: 3, top: 11, rock: 'green', slope: 1.6 },
    { x: 36, top: 13, rock: 'green', slope: 2 },
    { x: 64, top: 13, rock: 'green', slope: 1.8 },
    { x: 18, top: 15, rock: 'meadow', slope: 3.4 },
    { x: 51, top: 15, rock: 'meadow', slope: 3 },
  ]
  const css = [
    '.s{animation:blink 4s step-end infinite}@keyframes blink{0%,100%{opacity:1}55%{opacity:.2}75%{opacity:1}}',
    `#shoot{opacity:0;animation:shoot 9s step-end infinite}@keyframes shoot{0%{opacity:0;${move(0, 0)}}${Array.from({ length: 9 }, (_, i) => `${60 + i}%{opacity:1;${move(-40 * i, 20 * i)}}`).join('')}69%,100%{opacity:0;${move(0, 0)}}}`,
    `#fog{animation:fog 70s steps(79) -30s infinite}@keyframes fog{0%{${move(-300, 0)}}100%{${move(1280, 0)}}}`,
  ].join('')
  const stars = Array.from({ length: 40 }, (_, i) => {
    const x = Math.floor((i * 0.618034 * 128) % 128) * 10
    const y = 10 + Math.floor((i * 0.7548777 * 20) % 20) * 10
    return box(x, y, i % 4 ? 5 : 10, i % 4 ? 5 : 10, `class="s" style="animation-delay:-${(i % 7) * 0.6}s" fill="${i % 5 ? '#fff' : '#ffc533'}"`)
  })
  const trail = [0, 1, 2, 3].map((i) => box(i * 20, -i * 10, 20, 10, `fill="#fff" opacity="${1 - i * 0.25}"`)).join('')
  const fill = (rock, side) => `fill="${NIGHT[rock][side]}"`
  const content = `<g shape-rendering="crispEdges">${box(0, 0, WIDTH, height, `fill="${NIGHT.sky}"`)}${stars.join('')}
<g transform="translate(1040 90)">${disc(3, cell, 'fill="#fff4cf"')}</g><g transform="translate(860 40)"><g id="shoot" opacity="0">${trail}</g></g>
<g opacity=".12" transform="translate(0 110)"><g id="fog">${cloud(CLOUDS[0], cell)}</g></g>
${mountains(peaks, WIDTH / cell, height / cell, cell, fill)}</g>`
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
const pictures = { 'mountains.svg': hero(), 'night.svg': footer() }
LESSONS.forEach((view, i) => (pictures[`lesson-0${i + 1}.svg`] = lesson(view)))
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, name), picture)
  console.log(`Wrote docs/images/readme/${name}`)
}
