// The pictures of the lessons, with the cats: backgrounds of slides, covers of booklets and strips between sections.
//   npm run scenes
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder, ROOT } from './design.mjs'
import {
  books, box, boxes, CAT_COLORS, CATS, CELL, city, COLORS, DAY, drawing, EVENING, glow, INK, lamp, lights, MOVING_CATS, mug, NIGHT, OBJECTS, round, WORDS,
} from './pixels.mjs'

const GREEN = { ...DAY, wall: '#e6f5c4', shade: '#d3ec9c' }
const YELLOW = { ...DAY, wall: '#ffc533', shade: '#ffb41f' }
const BLUE = { ...DAY, wall: '#0550ae', shade: '#0a5fc7' }
const DARK = { ...NIGHT, near: '#33448a' }

// Sizes and positions are in pixels. A drawing stands on `bottom`, so it touches the desk.
const rect = (x, y, width, height, color) => `<path fill="${color}" d="M${x} ${y}h${width}v${height}h${-width}z"/>`
const place = (x, y, scale, content) => `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`
const cat = (name, x, bottom, cell) =>
  place(x, bottom - CATS[name].length * cell, cell / CELL, drawing(CATS[name], CAT_COLORS))
const mirrored = (name, x, bottom, cell) => {
  const [rows, scale] = [CATS[name], cell / CELL]
  return `<g transform="translate(${x + rows[0].length * cell} ${bottom - rows.length * cell}) scale(${-scale} ${scale})">${drawing(rows, CAT_COLORS)}</g>`
}
// Some objects have empty rows under them.
const object = (name, x, bottom, cell) => {
  const height = OBJECTS[name].findLastIndex((row) => /[^.]/.test(row)) + 1
  return place(x, bottom - height * cell, cell / CELL, drawing(OBJECTS[name], COLORS))
}
// A cat that moves. Without animations, only the first frame of each layer is visible. `delay` is in seconds: two
// cats of a picture do not blink together.
const alive = (name, x, bottom, cell, delay = 0, mirror = false) => {
  const layers = MOVING_CATS[name].flatMap(([seconds, , frames], layer) =>
    frames.map(([left, top, rows], i) => {
      const move = seconds ? ` style="animation:${name}${layer}${i} ${seconds}s step-end -${delay}s infinite"` : ''
      return `<g${i ? ' opacity="0"' : ''}${move}>${drawing(rows, CAT_COLORS, left, top)}</g>`
    }),
  )
  const scale = cell / CELL
  const left = mirror ? x + CATS[name][0].length * cell : x
  return `<g transform="translate(${left} ${bottom - CATS[name].length * cell}) scale(${mirror ? -scale : scale} ${scale})">${layers.join('')}</g>`
}
const movesOf = (name) =>
  MOVING_CATS[name].flatMap(([seconds, moments, frames], layer) =>
    frames.map((_, i) => seconds && `@keyframes ${name}${layer}${i}{${moments.map(([at, frame]) => `${at}%{opacity:${frame === i ? 1 : 0}}`).join('')}}`),
  ).filter(Boolean)
// The letters of a sleeping cat go up, one after the other.
const snore = (x, y, size) =>
  [0, 1.5, 3].map((delay, i) => {
    const place = `translate(${x + i * size * 7} ${y - i * size * 5}) scale(${size / CELL})`
    return `<g transform="${place}"><g style="animation:snore 4.5s step-end ${delay - 4.5}s infinite">${drawing(['wwwww', '...w.', '..w..', '.w...', 'wwwww'], COLORS)}</g></g>`
  }).join('')
const cup = (x, bottom, scale, plumes = 1) => place(x, bottom - 90 * scale, scale, mug(0, 0, plumes))
const smallBooks = (x, bottom, scale) => place(x, bottom - 100 * scale, scale, books(0, 0))
const nightLamp = (x, bottom, scale) => place(x, bottom - 320 * scale, scale, glow(0, 0, 24) + lamp(0, 0, DARK.arm))

// [left, line, width, color] of the text in the terminal
const TERMINAL = [
  [8, 4, 1, '#ff8204'], [10, 4, 5, '#ffffff'], [16, 4, 3, '#ffffff'], [20, 4, 7, '#ffffff'],
  [8, 8, 1, '#2f81f7'], [10, 8, 6, '#80b8ff'], [17, 8, 12, '#6f7486'],
  [8, 10, 1, '#2f81f7'], [10, 10, 6, '#80b8ff'], [17, 10, 8, '#6f7486'],
  [8, 12, 1, '#ffc533'], [10, 12, 5, '#ffe08a'], [16, 12, 10, '#6f7486'],
  [10, 14, 14, '#fa500f'], [10, 16, 17, '#78b900'], [10, 18, 11, '#78b900'],
]
// `line` gives the attributes of a word of the terminal, to show the words one by one.
const laptop = (x, bottom, scale, line = () => '') =>
  place(
    x, bottom - 310 * scale, scale,
    box(4, 0, 38, 27, INK) + box(5, 1, 36, 24, '#26262b') +
      box(6, 2, 1, 1, '#fa500f') + box(8, 2, 1, 1, '#ffc533') + box(10, 2, 1, 1, '#78b900') +
      TERMINAL.map(([left, top, width, color], i) => box(left, top, width, 1, color, line(i))).join('') +
      box(0, 27, 46, 2, '#8e9bb5') + box(17, 27, 12, 1, '#5d6883') + box(0, 29, 46, 2, '#3a3a4a'),
  )

// Four thick books: [left, width, color, color in the shade], from the bottom to the top
const PILE = [[0, 340, '#2f81f7', '#0550ae'], [30, 290, '#78b900', '#5e9200'], [10, 310, '#3a3a4a', '#151524'], [40, 260, '#ffc533', '#ff8204']]
const pile = (x, bottom, scale = 1) =>
  place(
    x, bottom - 160 * scale, scale,
    PILE.map(([left, width, color, shade], i) => {
      const top = 120 - i * 40
      return rect(left, top, width, 40, color) + rect(left, top + 30, width, 10, shade) +
        rect(left + 20, top, 10, 40, shade) + rect(left + width - 20, top + 10, 20, 20, '#ffffff')
    }).join(''),
  )

// The city at night, behind a window of 32 cells. A picture has one window at most, because of the id.
function nightWindow(x, y, height) {
  const width = 32
  const skyline = (buildings) => buildings.map(([left, share, wide]) => [left, height - Math.round((share * height) / 30), wide])
  const far = skyline([[0, 16, 6], [7, 20, 6], [14, 14, 5], [19, 18, 6], [26, 19, 7]])
  const near = skyline([[0, 10, 8], [8, 14, 7], [15, 8, 6], [21, 12, 7], [28, 8, 6]])
  return `<g transform="translate(${x} ${y})">${box(-2, -2, width + 4, height + 4, DARK.frame)}${box(-3, height + 2, width + 6, 2, DARK.sill)}
<clipPath id="pane"><path d="M0 0h${width * CELL}v${height * CELL}H0z"/></clipPath><g clip-path="url(#pane)">${box(0, 0, width, height, DARK.sky)}
${boxes('#ffffff', [[3, 3, 1, 1], [8, 7, 1, 1], [13, 2, 1, 1], [19, 6, 1, 1], [29, 9, 1, 1]])}${round(25, 5, 3, '#fff4cf')}
${city(far, height, DARK.far)}${city(near, height, DARK.near, DARK.side)}${lights(near, height, 'fill="#ffc533"')}</g>
${box(width / 2 - 0.5, 0, 1, height, DARK.frame)}${box(0, Math.round(height * 0.42), width, 1, DARK.frame)}</g>`
}

const bubble = (x, y, words) =>
  place(x, y, 1, rect(10, 0, 180, 150, '#ffffff') + rect(0, 10, 200, 130, '#ffffff') + rect(30, 150, 30, 10, '#ffffff') + rect(30, 160, 20, 10, '#ffffff') + words)
const DOTS = [42, 87, 132].map((x) => rect(x, 62, 26, 26, '#8e9bb5')).join('')
const QUESTION = [[80, 25, 40, 12], [68, 37, 24, 24], [108, 37, 24, 24], [96, 61, 24, 12], [90, 73, 20, 20], [90, 107, 20, 20]]
  .map((part) => rect(...part, '#fa500f')).join('')

// The steps of color in the top right corner, and the small green and white pixels of the banners
const corner = (width, color, top = 0) =>
  [0, 1, 2].map((i) => rect(width - 380 + i * 110, top + i * 110, 380 - i * 110, 110, color)).join('')
const sparks = (...places) => places.map(([x, y]) => rect(x, y, 22, 22, '#78b900') + rect(x + 22, y + 22, 22, 22, '#ffffff')).join('')
const stars = [[10, 3], [30, 7], [100, 4], [118, 9]]
  .map(([x, y], i) => box(x, y, 1, 1, '#ffffff', `style="animation:star 4s step-end -${i}s infinite"`)).join('')

// What the cats stand on: [top, front, line in the shade]
const DESKS = {
  blue: ['#2f81f7', '#0550ae', '#043f8c'],
  orange: ['#ff8204', '#fa500f', '#d63f06'],
  wood: ['#b4531a', '#8c3212', '#6e260d'],
  grass: ['#5e9200', '#78b900', '#78b900'],
  bench: ['#151524', '#3a3a4a', '#3a3a4a'],
}
function ground(kind, width, top, height) {
  const [edge, front, shade] = DESKS[kind]
  const every = (step, draw) => Array.from({ length: Math.ceil(width / step) }, (_, i) => draw(i * step)).join('')
  let details = ''
  if (kind === 'grass') {
    details = every(140, (x) => rect(x + 30, top + 42, 60, 8, edge) + rect(x + 82, top + 42, 8, 16, edge) + rect(x + 118, top + 50, 14, 14, '#ffc533'))
  }
  if (kind === 'bench') details = every(72, (x) => rect(x, top, 30, 10, '#8e9bb5') + rect(x + 20, top + 38, 22, 22, '#8e9bb5'))
  return rect(0, top, width, 20, edge) + rect(0, top + 20, width, height - 20, front) + rect(0, top + 20, width, 10, shade) + details
}

const page = (width, height, content, view = `0 0 ${width} ${height}`) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" width="${width}" height="${height}" shape-rendering="crispEdges">${content}</svg>\n`

const DESK = 640
const slide = (time, desk, content, top = 0) =>
  page(1280, 720, rect(0, 0, 1280, 720, time.wall) + corner(1280, time.shade, top) + content + ground(desk, 1280, DESK, 80))
const panel = (time, desk, content) => page(448, 720, rect(0, 0, 448, 720, time.wall) + content + ground(desk, 448, DESK, 80))
const FLOOR = 1000
const cover = (time, desk, content) =>
  page(1280, 1110, rect(0, 0, 1280, 1110, time.wall) + corner(1280, time.shade, 180) + content + ground(desk, 1280, FLOOR, 110))
// A strip has only the top of the desk.
const LINE = 130
const strip = (time, desk, content) =>
  page(1280, 150, moves(content) + rect(0, 0, 1280, 150, time.wall) + content + rect(0, LINE, 1280, 20, DESKS[desk][0]))
const steam = (x, scale) => cup(x, LINE, scale, 2)
const WRITING = 12
const writing = laptop(400, LINE, 0.36, (i) => `style="animation:word${i} ${WRITING}s step-end infinite"`)
// The style of a strip has only the movements of what it shows.
function moves(content) {
  const css = Object.keys(MOVING_CATS).filter((name) => content.includes(`animation:${name}0`)).flatMap(movesOf)
  if (content.includes('class="steam"')) {
    css.push('.steam{animation:steam 2s step-end infinite}.steam+.steam{opacity:0}@keyframes steam{0%{opacity:.75}50%,100%{opacity:0}}')
  }
  if (content.includes('animation:snore')) css.push('@keyframes snore{0%{opacity:1}66%,100%{opacity:0}}')
  if (content.includes('animation:star')) css.push('@keyframes star{0%{opacity:1}60%{opacity:.3}75%{opacity:1}}')
  if (content.includes('animation:word')) {
    css.push(...TERMINAL.map((_, i) => `@keyframes word${i}{0%{opacity:0}${4 + i * 4}%{opacity:1}96%,100%{opacity:0}}`))
  }
  return `<style>${css.join('')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
}

const head = cat('head', 24, 46, 4)
const noteStart = 1280 - 28 - WORDS.note.width
const bar = `${rect(0, 0, 1280, 60, INK)}${rect(72 + WORDS.name.width + 24, 0, 1, 60, '#3a3a40')}${rect(noteStart - 28, 0, 1, 60, '#3a3a40')}${head}
<g fill="#ffffff" shape-rendering="auto"><path transform="translate(72 38)" d="${WORDS.name.path}"/><path transform="translate(${noteStart} 37)" d="${WORDS.note.path}"/></g>`

const BACKGROUNDS = {
  bar: page(1280, 60, bar),
  icon: page(44, 44, head, '20 8 44 44'),
  title: slide(
    DAY, 'orange',
    sparks([60, 470], [960, 400]) + cat('kitten', 110, DESK, 12) + laptop(400, DESK, 0.86) + smallBooks(815, DESK, 0.85) + cat('helmet', 1015, DESK, 16) + bar,
    60,
  ),
  'section-1': slide(DAY, 'blue', sparks([60, 440], [930, 400]) + cat('kitten', 110, DESK, 12) + pile(480, DESK) + cat('helmet', 1000, DESK, 17)),
  'section-2': slide(
    EVENING, 'orange',
    mirrored('helmet', 150, DESK, 16) + cup(470, DESK, 1, 0) + cup(680, DESK, 1) + bubble(400, 342, DOTS) + cat('dark', 880, DESK, 16),
  ),
  'section-3': slide(DARK, 'wood', nightWindow(860, 372, 21) + nightLamp(60, DESK, 0.8) + cat('sleep', 300, DESK, 14.5) + cup(700, DESK, 0.8)),
  'section-4': slide(GREEN, 'grass', sparks([560, 430], [1200, 380]) + cat('kitten', 160, DESK, 12) + cat('stretch', 760, DESK, 13.5)),
  statement: page(1280, 720, rect(0, 0, 1280, 720, BLUE.wall) + corner(1280, BLUE.shade) + cat('kitten', 1010, 720, 13)),
  activity: slide(YELLOW, 'bench', cat('helmet', 985, DESK, 16)),
  recap: slide(DAY, 'blue', sparks([60, 420], [1190, 440]) + cat('nap', 110, DESK, 10) + cat('sleep', 420, DESK, 13) + pile(960, DESK, 0.8)),
  night: panel(DARK, 'wood', nightWindow(64, 90, 26) + cat('nap', 125, DESK, 11)),
  books: panel(DAY, 'blue', corner(448, DAY.shade) + sparks([40, 200]) + pile(54, DESK) + cat('kitten', 120, DESK - 160, 12)),
  question: panel(EVENING, 'orange', corner(448, EVENING.shade) + bubble(60, 170, QUESTION) + cat('dark', 90, DESK, 18)),
  'cover-lesson': cover(DAY, 'orange', sparks([70, 600], [590, 560]) + cat('kitten', 90, FLOOR, 17) + pile(450, FLOOR) + cat('helmet', 880, FLOOR, 22)),
  'cover-lab': cover(YELLOW, 'bench', laptop(110, FLOOR, 1.2) + cat('helmet', 830, FLOOR, 24)),
}

// Lessons share these strips, in this order. GitHub shows them in motion.
const STRIPS = [
  strip(DAY, 'blue', sparks([60, 40], [1180, 30]) + alive('kitten', 300, LINE, 6) + pile(560, LINE, 0.4) + alive('helmet', 860, LINE, 7, 2)),
  strip(EVENING, 'orange', alive('helmet', 330, LINE, 7, 0, true) + steam(560, 0.55) + steam(690, 0.55) + alive('dark', 840, LINE, 7, 3)),
  strip(DARK, 'wood', stars + alive('sleep', 480, LINE, 8) + snore(440, 50, 3) + alive('nap', 900, LINE, 6, 4)),
  strip(GREEN, 'grass', alive('kitten', 400, LINE, 6, 3) + alive('stretch', 700, LINE, 6)),
  strip(DAY, 'blue', sparks([140, 30], [1100, 44]) + alive('dark', 300, LINE, 7) + object('magnifier', 590, LINE, 7) + pile(830, LINE, 0.4)),
  strip(YELLOW, 'bench', writing + alive('helmet', 760, LINE, 7, 1)),
  strip(EVENING, 'orange', smallBooks(300, LINE, 0.7) + alive('stretch', 570, LINE, 6) + alive('kitten', 880, LINE, 6, 5)),
  strip(DARK, 'wood', stars + alive('nap', 300, LINE, 6, 6) + steam(590, 0.6) + alive('sleep', 760, LINE, 8, 1) + snore(720, 50, 3)),
]

function write(folder, pictures) {
  mkdirSync(folder, { recursive: true })
  for (const [name, picture] of Object.entries(pictures)) writeFileSync(join(folder, `${name}.svg`), picture)
  console.log(`Wrote ${Object.keys(pictures).length} pictures in ${folder}`)
}

write(join(designFolder(DEFAULT_DESIGN), 'backgrounds'), BACKGROUNDS)
write(join(ROOT, 'docs/images/sections'), Object.fromEntries(STRIPS.map((picture, i) => [`section-${i + 1}`, picture])))
