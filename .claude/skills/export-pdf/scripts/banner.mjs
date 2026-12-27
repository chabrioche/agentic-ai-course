// The animated pictures of the main README: a desk in big flat pixels, from the morning to the night.
//   npm run banner
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './design.mjs'
import { books, box, boxes, CELL, cells, city, COLORS, DAY, drawing, EVENING, glow, INK, lamp, lights, MORNING, mug, NIGHT, OBJECTS, round, TABBY, WORDS } from './pixels.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WIDTH = 1280
const BAR = 60
const SECONDS = 32
// The banner starts when the sun is already up.
const START = '-4s'

const TIMES = [[0, DAY], [34, DAY], [40, EVENING], [48, EVENING], [54, NIGHT], [84, NIGHT], [90, MORNING], [95, MORNING], [100, DAY]]

const move = (x, y) => `transform:translate(${x * CELL}px,${y * CELL}px)`
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

function svg(height, label, css, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${label}"><style>${css}${STILL}</style>${content}</svg>\n`
}

const STEAM_CSS = '.steam{opacity:0;animation:steam 2s step-end infinite}@keyframes steam{0%{opacity:.75}50%,100%{opacity:0}}'

// The first banner: a day of work in 32 seconds, while the agent works in the terminal.
function hero() {
  const height = 680
  const cycle = (name) =>
    `.${name}{fill:${DAY[name]};animation:${name} ${SECONDS}s steps(5) ${START} infinite}@keyframes ${name}{${TIMES.map(([at, time]) => `${at}%{fill:${time[name]}}`).join('')}}`
  // Something that is there only from one moment of the day to another.
  const during = (name, from, to, shown = 1) =>
    `#${name}{opacity:0;animation:${name} ${SECONDS}s step-end ${START} infinite}@keyframes ${name}{0%{opacity:0}${from}%{opacity:${shown}}${to}%,100%{opacity:0}}`

  const [left, top, wide, high] = [91, 11, 32, 34]
  const bottom = top + high
  // The sun and the moon go across the window, one cell at a time.
  const cross = (name, from, to, still) => {
    const steps = 24
    const frames = Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps
      return `${(from + (to - from) * t).toFixed(2)}%{${move(Math.round(left - 6 + (wide + 12) * t), Math.round(top + 20 - 14 * Math.sin(Math.PI * t)))}}`
    })
    return `#${name}{${still};animation:${name} ${SECONDS}s step-end ${START} infinite}@keyframes ${name}{0%{${move(left - 12, top)}}${frames.join('')}${to + 0.5}%,100%{${move(left - 12, top)}}}`
  }

  // The terminal: [moment in seconds, left, line, width, color]. The agent reads, changes a file, then runs the tests.
  const WORK = 16
  const lines = [
    [0.6, 0, 0, 1, '#ff8204'], [1, 2, 0, 5, '#ffffff'], [1.3, 8, 0, 3, '#ffffff'], [1.6, 12, 0, 7, '#ffffff'], [1.9, 20, 0, 4, '#ffffff'],
    [3, 0, 2, 1, '#2f81f7'], [3, 2, 2, 6, '#80b8ff'], [3, 9, 2, 12, '#6f7486'],
    [4.2, 0, 3, 1, '#2f81f7'], [4.2, 2, 3, 6, '#80b8ff'], [4.2, 9, 3, 8, '#6f7486'],
    [5.6, 0, 4, 1, '#ffc533'], [5.6, 2, 4, 5, '#ffe08a'], [5.6, 8, 4, 10, '#6f7486'],
    [6.6, 2, 5, 14, '#fa500f'], [7.2, 2, 6, 17, '#78b900'], [7.8, 2, 7, 11, '#78b900'],
    [9.4, 0, 8, 1, '#2f81f7'], [9.4, 2, 8, 4, '#80b8ff'], [9.8, 7, 8, 5, '#78b900'], [10.2, 13, 8, 5, '#78b900'], [10.6, 19, 8, 5, '#78b900'], [11, 25, 8, 5, '#78b900'],
  ]
  const moments = [...new Set(lines.map(([at]) => at))]
  const [screenX, screenY] = [39, 29]
  const terminal = moments.map((at, i) => `<g class="l" id="l${i}">${lines.filter(([moment]) => moment === at).map(([, x, line, width, color]) => box(screenX + x, screenY + line * 2, width, 1, color)).join('')}</g>`)
  const typing = moments.map((at, i) => `#l${i}{animation:l${i} ${WORK}s step-end ${START} infinite}@keyframes l${i}{0%{opacity:0}${((at / WORK) * 100).toFixed(2)}%{opacity:1}97%,100%{opacity:0}}`)

  const css = [
    ...Object.keys(DAY).map(cycle),
    cross('sun', 2, 47, move(left + 9, top + 7)),
    cross('moon', 53, 88, move(left - 12, top)),
    during('stars', 52, 87),
    during('glow', 43, 91),
    `#lights{opacity:0;animation:lights ${SECONDS}s steps(3) ${START} infinite}@keyframes lights{0%,38%{opacity:0}46%,84%{opacity:1}89%,100%{opacity:0}}`,
    `#g1{animation:g1 ${SECONDS}s step-end ${START} infinite}@keyframes g1{0%{opacity:1}72%,100%{opacity:0}}`,
    `#g2{animation:g2 ${SECONDS}s step-end ${START} infinite}@keyframes g2{0%{opacity:1}79%,100%{opacity:0}}`,
    `#cloud{${move(left + 14, top + 5)};animation:cloud 40s steps(48) infinite}@keyframes cloud{0%{${move(left - 14, top + 5)}}100%{${move(left + wide + 2, top + 5)}}}`,
    STEAM_CSS,
    ...typing,
    '#cursor{animation:cursor 1s step-end infinite}@keyframes cursor{0%{opacity:1}50%,100%{opacity:0}}',
  ].join('')

  const far = [[91, 27, 6], [98, 23, 6], [105, 29, 5], [110, 25, 6], [117, 21, 6]]
  const near = [[91, 34, 8], [99, 29, 7], [106, 36, 6], [112, 31, 7], [119, 35, 6]]
  const stars = [[93, 14], [97, 19], [102, 13], [108, 17], [113, 13], [116, 18], [120, 15], [105, 21]]
  const view = `<clipPath id="pane"><path d="${cells(left, top, wide, high)}"/></clipPath>
${box(left - 2, top - 2, wide + 4, high + 4, 'frame')}${box(left - 3, bottom + 2, wide + 6, 2, 'sill')}
<g clip-path="url(#pane)">${box(left, top, wide, high, 'sky')}<g id="stars">${boxes('#ffffff', stars.map(([x, y]) => [x, y, 1, 1]))}</g>
<g id="sun">${round(0, 0, 4, '#ffc533')}</g><g id="moon">${round(0, 0, 3, '#fff4cf')}</g>
<g id="cloud">${boxes('cloud', [[3, 0, 5, 1], [1, 1, 10, 1], [0, 2, 13, 1]])}</g>
${city(far, bottom, 'far')}${city(near, bottom, 'near', 'side')}<g id="lights">${lights(near, bottom, 'fill="#ffc533"')}</g></g>
${box(left + wide / 2 - 0.5, top, 1, high, 'frame')}${box(left, top + 13, wide, 1, 'frame')}`

  const laptop = `${box(35, 25, 38, 27, INK)}${box(36, 26, 36, 24, '#26262b')}${boxes('#fa500f', [[37, 27, 1, 1]])}${boxes('#ffc533', [[39, 27, 1, 1]])}${boxes('#78b900', [[41, 27, 1, 1]])}
<g>${terminal.join('')}</g>${box(screenX, screenY + 19, 1, 1, '#ffffff', 'id="cursor"')}
${box(31, 52, 46, 2, '#8e9bb5')}${box(48, 52, 12, 1, '#5d6883')}${box(31, 54, 46, 2, '#3a3a4a')}`

  const { title, name, note } = WORDS
  const nameEnd = 72 + name.width + 24
  const noteStart = WIDTH - 28 - note.width
  const icon = drawing(['oooooooo', 'okkkkkko', 'okgkkkko', 'okkwwkko', 'okkkkkko', 'oooooooo', '........', 'wwwwwwww'], { o: '#ff8204', k: '#26262b', g: '#78b900', w: '#ffffff' })
  const content = `<g shape-rendering="crispEdges">${box(0, 0, 128, 68, 'wall')}${boxes('shade', [[0, 44, 128, 14]])}
${view}<g id="glow">${glow(6, 26, 24)}</g>
${box(0, 57, 128, 2, 'desk')}${box(0, 59, 128, 9, 'front')}${box(0, 59, 128, 1, 'edge')}
${lamp(6, 26, 'arm')}${laptop}${mug(80, 48)}${books(101, 47)}
<path fill="${INK}" d="M0 0h${WIDTH}v${BAR}H0zM0 0"/><path fill="#3a3a40" d="M${nameEnd} 0h1v${BAR}h-1zM${noteStart - 28} 0h1v${BAR}h-1z"/><g transform="translate(28 14) scale(.4)">${icon}</g></g>
<path class="words" transform="translate(40 176)" d="${title.path}"/><path fill="#fff" transform="translate(72 38)" d="${name.path}"/><path fill="#fff" transform="translate(${noteStart} 37)" d="${note.path}"/>`
  return svg(height, 'Agentic AI Course. An agent works in the terminal of a laptop, on a desk with a lamp, a mug and books. Behind the window, the city goes from day to night.', css, content)
}

// The last banner: the work is done. The laptop is closed, and the city goes to sleep.
function footer() {
  const height = 400
  const [left, top, wide, high] = [40, 3, 80, 20]
  const bottom = top + high
  const far = [[40, 13, 9], [52, 10, 8], [63, 14, 9], [75, 9, 8], [86, 13, 10], [99, 11, 8], [110, 14, 10]]
  const near = [[40, 17, 8], [48, 14, 9], [58, 18, 9], [67, 15, 8], [77, 17, 10], [88, 13, 8], [97, 18, 9], [107, 15, 7], [114, 17, 6]]
  const stars = [[43, 6], [49, 9], [55, 5], [61, 8], [68, 5], [73, 10], [84, 6], [91, 9], [96, 5], [113, 7], [117, 11]]
  const css = [
    STEAM_CSS,
    '#g0{animation:g0 24s step-end infinite}@keyframes g0{0%{opacity:1}30%{opacity:.15}55%,100%{opacity:1}}',
    '#g1{animation:g1 24s step-end infinite}@keyframes g1{0%{opacity:.15}20%{opacity:1}70%,100%{opacity:.15}}',
    '#g2{animation:g2 24s step-end infinite}@keyframes g2{0%{opacity:1}45%{opacity:.15}85%,100%{opacity:1}}',
    '.s{animation:blink 4s step-end infinite}@keyframes blink{0%,100%{opacity:1}55%{opacity:.2}75%{opacity:1}}',
    '#led{animation:led 3s step-end infinite}@keyframes led{0%{opacity:1}50%,100%{opacity:.2}}',
  ].join('')
  const color = (name) => NIGHT[name]
  const content = `<g shape-rendering="crispEdges">${box(0, 0, 128, 40, color('wall'))}<g transform="translate(0 40)">
${box(left - 2, top - 2, wide + 4, high + 4, color('frame'))}${box(left - 3, bottom + 2, wide + 6, 1, color('sill'))}${box(left, top, wide, high, color('sky'))}
${stars.map(([x, y], i) => box(x, y, 1, 1, i % 4 ? '#ffffff' : '#ffc533', `class="s" style="animation-delay:-${(i % 5) * 0.8}s"`)).join('')}${round(105, 7, 3, '#fff4cf')}
${city(far, bottom, color('far'))}${city(near, bottom, color('near'), color('side'))}${lights(near, bottom, 'fill="#ffc533"')}
${boxes(color('frame'), [[66, top, 1, high], [93, top, 1, high]])}
${box(0, 30, 128, 2, color('desk'))}${box(0, 32, 128, 4, color('front'))}${box(0, 32, 128, 1, color('edge'))}
${glow(6, -2, 24)}${lamp(6, -2, color('arm'))}
${box(47, 27, 40, 1, '#8e9bb5')}${box(46, 28, 42, 2, '#5d6883')}${box(84, 28, 2, 1, '#78b900', 'id="led"')}${mug(91, 21)}${books(106, 20)}</g></g>`
  return svg(height, 'The desk at night: the laptop is closed, and the lights of the city go out one by one.', css, content)
}

const object = (rows, colors, margin = rows.length === 20 ? 0 : 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 200 200">${box(0, 0, 20, 20, DAY.wall)}${drawing(rows, colors, margin, margin)}</svg>\n`

mkdirSync(FOLDER, { recursive: true })
const pictures = { 'desk.svg': hero(), 'desk-night.svg': footer() }
for (const [name, rows] of Object.entries(OBJECTS)) {
  pictures[`${name}.svg`] = object(rows, name === 'agent' || name === 'harness' ? TABBY : COLORS)
}
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, name), picture)
  console.log(`Wrote docs/images/readme/${name}`)
}
