// The animated pictures of the main README: a desk in big flat pixels, from the morning to the night.
//   npm run banner
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { designFolder, ROOT } from './design.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WORDS = JSON.parse(readFileSync(join(designFolder('dither'), 'banner-words.json'), 'utf8'))
const CELL = 10
const WIDTH = 1280
const BAR = 60
const INK = '#18181b'
const SECONDS = 32
// The banner starts when the sun is already up.
const START = '-4s'

// What changes color during the day: the room, and the city behind the window.
const DAY = {
  wall: '#dfeeff', shade: '#cce2ff', words: INK, frame: '#ffffff', sill: '#a9c6f5', sky: '#b8dcff',
  far: '#8fc0fb', near: '#2f81f7', side: '#0550ae', glass: '#cce2ff', desk: '#ff8204', front: '#fa500f', edge: '#d63f06', arm: INK, cloud: '#ffffff',
}
const EVENING = {
  wall: '#ffe0c2', shade: '#ffd0a3', words: INK, frame: '#fff4e6', sill: '#f0a870', sky: '#ffb057',
  far: '#ff8a4c', near: '#d6420c', side: '#9c2c0a', glass: '#ffe08a', desk: '#f57a08', front: '#dd4409', edge: '#b83606', arm: INK, cloud: '#ffe0c2',
}
const NIGHT = {
  wall: '#1b2145', shade: '#232a55', words: '#ffffff', frame: '#7f8ac6', sill: '#4f5a96', sky: '#0c1029',
  far: '#1a2350', near: '#27356f', side: '#1c2756', glass: '#ffc533', desk: '#b4531a', front: '#8c3212', edge: '#6e260d', arm: '#7480a8', cloud: '#3a4378',
}
const MORNING = {
  wall: '#ffece3', shade: '#ffdccd', words: INK, frame: '#ffffff', sill: '#f2b9a2', sky: '#ffd0bc',
  far: '#f7ab98', near: '#7f9fe0', side: '#5878c0', glass: '#ffe3d6', desk: '#ff8a24', front: '#fa5a1c', edge: '#d8480f', arm: INK, cloud: '#ffffff',
}
const TIMES = [[0, DAY], [34, DAY], [40, EVENING], [48, EVENING], [54, NIGHT], [84, NIGHT], [90, MORNING], [95, MORNING], [100, DAY]]

// A color starts with # or is the name of a color above.
const paint = (color) => (color[0] === '#' ? `fill="${color}"` : `class="${color}"`)
const cells = (x, y, width, height) => `M${x * CELL} ${y * CELL}h${width * CELL}v${height * CELL}h${-width * CELL}z`
const box = (x, y, width, height, color, more = '') => `<path ${paint(color)} ${more} d="${cells(x, y, width, height)}"/>`
const boxes = (color, list) => `<path ${paint(color)} d="${list.map((one) => cells(...one)).join('')}"/>`
const move = (x, y) => `transform:translate(${x * CELL}px,${y * CELL}px)`
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

// A drawing made of letters: each letter is a cell, and the palette gives its color.
function drawing(rows, palette, left = 0, top = 0) {
  return Object.entries(palette)
    .map(([letter, color]) => {
      const runs = rows.flatMap((row, y) =>
        [...row.matchAll(new RegExp(`${letter}+`, 'g'))].map((run) => [left + run.index, top + y, run[0].length, 1]),
      )
      return runs.length ? boxes(color, runs) : ''
    })
    .join('')
}

function round(x, y, radius, color) {
  const rows = Array.from({ length: radius * 2 }, (_, i) => {
    const half = Math.round(Math.sqrt(radius ** 2 - (i - radius + 0.5) ** 2))
    return [x - half, y - radius + i, half * 2, 1]
  })
  return boxes(color, rows)
}

function svg(height, label, css, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${label}"><style>${css}${STILL}</style>${content}</svg>\n`
}

// The city: [left, top, width, side in the shade]. Each building goes down to the bottom of the window.
function city(buildings, bottom, color, shade) {
  const walls = boxes(color, buildings.map(([x, y, width]) => [x, y, width, bottom - y]))
  return shade ? walls + boxes(shade, buildings.map(([x, y, width]) => [x + width - 1, y, 1, bottom - y])) : walls
}
// Its windows, in groups that switch off at different moments.
function lights(buildings, bottom, attributes) {
  const groups = ['', '', '']
  buildings.forEach(([x, y, width], building) => {
    for (let row = y + 2; row < bottom - 1; row += 3) {
      for (let column = x + 1; column < x + width - 2; column += 2) {
        const chance = (building * 7 + row * 5 + column * 3) % 11
        if (chance > 2) groups[chance % 3] += cells(column, row, 1, 1)
      }
    }
  })
  return groups.map((d, i) => `<path ${attributes} id="g${i}" d="${d}"/>`).join('')
}

const MUG = ['ggggggggggg...', 'gggggggggggdd.', 'glggggggggg.dd', 'glggggggggg..d', 'glggggggggg..d', 'glggggggggg.dd', 'gggggggggggdd.', 'ggggggggggg...', '.ddddddddd....']
const MUG_COLORS = { g: '#78b900', d: '#5e9200', l: '#a5d63f' }
const STEAM = [['..w..', '.w...', '.w...', '..w..', '..w..', '.w...'], ['.w...', '..w..', '..w..', '.w...', '.w...', '..w..']]
const mug = (x, y) =>
  `${STEAM.map((rows, i) => `<g class="steam" style="animation-delay:-${i}s">${drawing(rows, { w: '#ffffff' }, x + 2, y - 8)}${drawing(rows, { w: '#ffffff' }, x + 5, y - 7)}</g>`).join('')}${drawing(MUG, MUG_COLORS, x, y)}`
const STEAM_CSS = '.steam{opacity:0;animation:steam 2s step-end infinite}@keyframes steam{0%{opacity:.75}50%,100%{opacity:0}}'

const books = (x, y) =>
  box(x + 1, y, 18, 3, '#ffffff') + box(x + 1, y + 1, 18, 1, '#cce2ff') + box(x + 1, y, 2, 3, '#fa500f') +
  box(x + 3, y + 3, 17, 3, '#ffc533') + box(x + 6, y + 3, 1, 3, '#ff8204') + box(x + 16, y + 3, 1, 3, '#ff8204') +
  box(x, y + 6, 21, 4, '#0550ae') + box(x + 3, y + 6, 1, 4, '#2f81f7') + box(x + 6, y + 7, 8, 1, '#80b8ff')

// A lamp with an arm in two parts. Its light is a wide shape of steps.
const lamp = (x, y, arm) =>
  boxes(arm, [
    [x, y + 30, 13, 2], [x + 5, y + 28, 3, 2],
    ...Array.from({ length: 7 }, (_, i) => [x + 5 - Math.floor(i / 2), y + 26 - i * 2, 2, 2]),
    ...Array.from({ length: 6 }, (_, i) => [x + 2 + i * 2, y + 12 - i * 2, 3, 2]),
  ]) +
  box(x + 1, y + 13, 3, 2, '#8e9bb5') +
  boxes('#fa500f', [[x + 13, y, 5, 2], [x + 12, y + 2, 8, 2], [x + 11, y + 4, 11, 3]]) +
  boxes('#ff8204', [[x + 13, y, 1, 2], [x + 12, y + 2, 2, 2], [x + 11, y + 4, 2, 3]])
const glow = (x, y, height) =>
  Array.from({ length: height / 3 }, (_, i) => box(x + 12 - i, y + 7 + i * 3, 9 + i * 2, 3, '#ffb84d', 'opacity=".34"')).join('') + box(x + 13, y + 7, 7, 1, '#fff4cf')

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

// One picture for each lesson, on 20 x 20 cells. The drawings of 16 rows have a margin of 2 cells.
const COLORS = { k: INK, l: '#ff6b2c', K: '#3a3a4a', n: '#8e9bb5', w: '#ffffff', s: '#cce2ff', o: '#ff8204', f: '#fa500f', y: '#ffc533', g: '#78b900', d: '#5e9200', b: '#2f81f7', B: '#0550ae' }
const OBJECTS = {
  // What is an LLM? A network of neurons, from its inputs to its outputs. It fills the 20 x 20 cells.
  network: ['....................', '........bbbB........', '........bbbB........', '.ooof...bbbB........', '.ooofnnnBBBBnn.gggd.', '.ooof....n....ngggd.', '.ffffn..n...n..gggd.', '....n.n......n.dddd.', '.....n.nbbbB.nn.n...', '......n.bbbBn.nn....', '......n.bbbB...n....', '.....n..BBBBnnngggd.', '.ooof.nn.....nngggd.', '.ooofn.........gggd.', '.ooof...n...n..dddd.', '.ffffnn.bbbB.nn.....', '.......nbbbBn.......', '........bbbB........', '........BBBB........', '....................'],
  // How do you characterize an LLM? A magnifier.
  magnifier: ['', '....kkkkk.......', '..kkssssskk.....', '..kswwsssssk....', '.kswwsssssssk...', '.kswssssssssk...', '.kssssssssssk...', '.kssssssssssk...', '..kssssssssk....', '..kkssssskkk....', '....kkkkk.kof...', '...........oof..', '............oof.', '.............oof', '..............of', ''],
  // What is an agent? The cat with a hard hat, as in the README of the harness: it does the work.
  agent: ['..l.....l.......', '..llgggll.......', '..ggdggg........', '..ggdgggg.......', '.ddddddddd......', '.ooooooooo......', '.okoooooko..ff..', '.okoooooko....f.', '.loowkwool....f.', '.fowwwwwof...ff.', '..ooooooooo..f..', '.ooowwwooolo.ff.', '.oowwwwwoolooo..', '.oowwwwwoooloof.', '.oowwwwwooolooff', '.oowwwwwoooloof.'],
  // What is a skill? One tool.
  wrench: ['', '..........kkkk..', '.........knnk...', '........knnk...k', '........knnk..kk', '........knnnkknk', '........knnnnnnk', '.......kooonnnk.', '......kooookkk..', '.....kooook.....', '....kooook......', '...kooook.......', '..kooook........', '..kofok.........', '...kkk..........', ''],
  // What is a harness? What surrounds the agent: instructions, commands, tools and checks.
  harness: ['wwwws..........kkkkk', 'wnnww..........kgkkk', 'wwwwwnnnnnnnnnnkkgkk', 'wnnnw..........kgkwk', 'wwwww..........kkkkk', '..n...l.....l....n..', '..n...llgggll....n..', '..n...ggdggg.....n..', '..n...ggdgggg....n..', '..n..ddddddddd...n..', '..n..ooooooooo...n..', '..n..okoooooko...n..', '..n..okoooooko...n..', '..n..loowkwool...n..', '..n...owwwwwo....n..', 'yyyyy..........ggggg', 'ykyky..........ggggw', 'ykkkynnnnnnnnnnwggwg', 'yykyy..........gwwgg', 'yykyy..........ggggg'],
  // Recommendations: a checklist.
  checklist: ['', '.....kkkkkk.....', '..yyykKKKKkyyy..', '..ywwkkkkkkwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnnwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnwwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywsswnnnnnwy..', '..ywsswwwwwwwy..', '..ywwwwwwwwwwy..', '..yyyyyyyyyyyy..', ''],
}
const object = (rows, margin = rows.length === 20 ? 0 : 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 200 200">${box(0, 0, 20, 20, DAY.wall)}${drawing(rows, COLORS, margin, margin)}</svg>\n`

mkdirSync(FOLDER, { recursive: true })
const pictures = { 'desk.svg': hero(), 'desk-night.svg': footer() }
for (const [name, rows] of Object.entries(OBJECTS)) pictures[`${name}.svg`] = object(rows)
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, name), picture)
  console.log(`Wrote docs/images/readme/${name}`)
}
