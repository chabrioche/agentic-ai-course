// Drawings in big flat pixels, shared by the banner of the README and the pictures of the lessons.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder } from './design.mjs'

// The words of the black bar, drawn as shapes.
export const WORDS = JSON.parse(readFileSync(join(designFolder(DEFAULT_DESIGN), 'banner-words.json'), 'utf8'))
export const CELL = 10
export const INK = '#18181b'

// What changes color during the day: the room, and the city behind the window.
export const DAY = {
  wall: '#dfeeff', shade: '#cce2ff', words: INK, frame: '#ffffff', sill: '#a9c6f5', sky: '#b8dcff',
  far: '#8fc0fb', near: '#2f81f7', side: '#0550ae', glass: '#cce2ff', desk: '#ff8204', front: '#fa500f', edge: '#d63f06', arm: INK, cloud: '#ffffff',
}
export const EVENING = {
  wall: '#ffe0c2', shade: '#ffd0a3', words: INK, frame: '#fff4e6', sill: '#f0a870', sky: '#ffb057',
  far: '#ff8a4c', near: '#d6420c', side: '#9c2c0a', glass: '#ffe08a', desk: '#f57a08', front: '#dd4409', edge: '#b83606', arm: INK, cloud: '#ffe0c2',
}
export const NIGHT = {
  wall: '#1b2145', shade: '#232a55', words: '#ffffff', frame: '#7f8ac6', sill: '#4f5a96', sky: '#0c1029',
  far: '#1a2350', near: '#27356f', side: '#1c2756', glass: '#ffc533', desk: '#b4531a', front: '#8c3212', edge: '#6e260d', arm: '#7480a8', cloud: '#3a4378',
}
export const MORNING = {
  wall: '#ffece3', shade: '#ffdccd', words: INK, frame: '#ffffff', sill: '#f2b9a2', sky: '#ffd0bc',
  far: '#f7ab98', near: '#7f9fe0', side: '#5878c0', glass: '#ffe3d6', desk: '#ff8a24', front: '#fa5a1c', edge: '#d8480f', arm: INK, cloud: '#ffffff',
}

// A color starts with # or is the name of a color above.
const paint = (color) => (color[0] === '#' ? `fill="${color}"` : `class="${color}"`)
export const cells = (x, y, width, height) => `M${x * CELL} ${y * CELL}h${width * CELL}v${height * CELL}h${-width * CELL}z`
export const box = (x, y, width, height, color, more = '') => `<path ${paint(color)} ${more} d="${cells(x, y, width, height)}"/>`
export const boxes = (color, list) => `<path ${paint(color)} d="${list.map((one) => cells(...one)).join('')}"/>`

// A drawing made of letters: each letter is a cell, and the palette gives its color.
export function drawing(rows, palette, left = 0, top = 0) {
  return Object.entries(palette)
    .map(([letter, color]) => {
      const runs = rows.flatMap((row, y) =>
        [...row.matchAll(new RegExp(`${letter}+`, 'g'))].map((run) => [left + run.index, top + y, run[0].length, 1]),
      )
      return runs.length ? boxes(color, runs) : ''
    })
    .join('')
}

export function round(x, y, radius, color) {
  const rows = Array.from({ length: radius * 2 }, (_, i) => {
    const half = Math.round(Math.sqrt(radius ** 2 - (i - radius + 0.5) ** 2))
    return [x - half, y - radius + i, half * 2, 1]
  })
  return boxes(color, rows)
}

// The city: [left, top, width, side in the shade]. Each building goes down to the bottom of the window.
export function city(buildings, bottom, color, shade) {
  const walls = boxes(color, buildings.map(([x, y, width]) => [x, y, width, bottom - y]))
  return shade ? walls + boxes(shade, buildings.map(([x, y, width]) => [x + width - 1, y, 1, bottom - y])) : walls
}
// Its windows, in groups that switch off at different moments.
export function lights(buildings, bottom, attributes) {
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
// The banner makes its steam move. In a picture that does not move, one plume is enough.
export const mug = (x, y, plumes = 2) =>
  `${STEAM.slice(0, plumes).map((rows, i) => `<g class="steam" style="animation-delay:-${i}s">${drawing(rows, { w: '#ffffff' }, x + 2, y - 8)}${drawing(rows, { w: '#ffffff' }, x + 5, y - 7)}</g>`).join('')}${drawing(MUG, MUG_COLORS, x, y)}`

export const books = (x, y) =>
  box(x + 1, y, 18, 3, '#ffffff') + box(x + 1, y + 1, 18, 1, '#cce2ff') + box(x + 1, y, 2, 3, '#fa500f') +
  box(x + 3, y + 3, 17, 3, '#ffc533') + box(x + 6, y + 3, 1, 3, '#ff8204') + box(x + 16, y + 3, 1, 3, '#ff8204') +
  box(x, y + 6, 21, 4, '#0550ae') + box(x + 3, y + 6, 1, 4, '#2f81f7') + box(x + 6, y + 7, 8, 1, '#80b8ff')

// A lamp with an arm in two parts. Its light is a wide shape of steps.
export const lamp = (x, y, arm) =>
  boxes(arm, [
    [x, y + 30, 13, 2], [x + 5, y + 28, 3, 2],
    ...Array.from({ length: 7 }, (_, i) => [x + 5 - Math.floor(i / 2), y + 26 - i * 2, 2, 2]),
    ...Array.from({ length: 6 }, (_, i) => [x + 2 + i * 2, y + 12 - i * 2, 3, 2]),
  ]) +
  box(x + 1, y + 13, 3, 2, '#8e9bb5') +
  boxes('#fa500f', [[x + 13, y, 5, 2], [x + 12, y + 2, 8, 2], [x + 11, y + 4, 11, 3]]) +
  boxes('#ff8204', [[x + 13, y, 1, 2], [x + 12, y + 2, 2, 2], [x + 11, y + 4, 2, 3]])
export const glow = (x, y, height) =>
  Array.from({ length: height / 3 }, (_, i) => box(x + 12 - i, y + 7 + i * 3, 9 + i * 2, 3, '#ffb84d', 'opacity=".34"')).join('') + box(x + 13, y + 7, 7, 1, '#fff4cf')

// One picture for each lesson, on 20 x 20 cells. The drawings of 16 rows have a margin of 2 cells.
export const COLORS = { k: INK, l: '#ff6b2c', K: '#3a3a4a', n: '#8e9bb5', w: '#ffffff', s: '#cce2ff', o: '#ff8204', f: '#fa500f', y: '#ffc533', g: '#78b900', d: '#5e9200', b: '#2f81f7', B: '#0550ae' }
export const OBJECTS = {
  // What is an LLM? A network of neurons, from its inputs to its outputs. It fills the 20 x 20 cells.
  network: ['....................', '........bbbB........', '........bbbB........', '.ooof...bbbB........', '.ooofnnnBBBBnn.gggd.', '.ooof....n....ngggd.', '.ffffn..n...n..gggd.', '....n.n......n.dddd.', '.....n.nbbbB.nn.n...', '......n.bbbBn.nn....', '......n.bbbB...n....', '.....n..BBBBnnngggd.', '.ooof.nn.....nngggd.', '.ooofn.........gggd.', '.ooof...n...n..dddd.', '.ffffnn.bbbB.nn.....', '.......nbbbBn.......', '........bbbB........', '........BBBB........', '....................'],
  // How do you characterize an LLM? A magnifier.
  magnifier: ['', '....kkkkk.......', '..kkssssskk.....', '..kswwsssssk....', '.kswwsssssssk...', '.kswssssssssk...', '.kssssssssssk...', '.kssssssssssk...', '..kssssssssk....', '..kkssssskkk....', '....kkkkk.kof...', '...........oof..', '............oof.', '.............oof', '..............of', ''],
  // What is an agent? The cat with a hard hat, as in the README of the harness: it does the work.
  agent: ['..l.....l.......', '..olggglo.......', '..ggdggg........', '..ggdgggg.......', '.ddddddddd......', '.ooooooooo......', '.okoooooko..ff..', '.okoooooko....f.', '.loowkwool....f.', '.fowwwwwof...ff.', '..ooooooooo..f..', '.ooowwwooolo.ff.', '.oowwwwwoolooo..', '.oowwwwwoooloof.', '.oowwwwwooolooff', '.oowwwwwoooloof.'],
  // What is a skill? One tool.
  wrench: ['', '..........kkkk..', '.........knnk...', '........knnk...k', '........knnk..kk', '........knnnkknk', '........knnnnnnk', '.......kooonnnk.', '......kooookkk..', '.....kooook.....', '....kooook......', '...kooook.......', '..kooook........', '..kofok.........', '...kkk..........', ''],
  // What is a harness? What surrounds the agent: instructions, commands, tools and checks.
  harness: ['wwwws..........kkkkk', 'wnnww..........kgkkk', 'wwwwwnnnnnnnnnnkkgkk', 'wnnnw..........kgkwk', 'wwwww..........kkkkk', '..n...l.....l....n..', '..n...olggglo....n..', '..n...ggdggg.....n..', '..n...ggdgggg....n..', '..n..ddddddddd...n..', '..n..ooooooooo...n..', '..n..okoooooko...n..', '..n..okoooooko...n..', '..n..loowkwool...n..', '..n...owwwwwo....n..', 'yyyyy..........ggggg', 'ykyky..........ggggw', 'ykkkynnnnnnnnnnwggwg', 'yykyy..........gwwgg', 'yykyy..........ggggg'],
  // Recommendations: a checklist.
  checklist: ['', '.....kkkkkk.....', '..yyykKKKKkyyy..', '..ywwkkkkkkwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnnwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnwwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywsswnnnnnwy..', '..ywsswwwwwwwy..', '..ywwwwwwwwwwy..', '..yyyyyyyyyyyy..', ''],
}

// The two cats of the author, one letter for each cell.
// The tabby cat uses o, l and f, and the black cat uses D, e, m, c and p.
export const TABBY = { ...COLORS, o: '#a48c70', l: '#54453a', f: '#75614e' }
export const CAT_COLORS = { ...TABBY, k: '#151524', w: '#f3ebdf', D: '#22242d', e: '#22242d', m: '#4a4e5e', c: '#363945', p: '#c08a8f' }
export const CATS = {
  // The tabby cat, with a hard hat, does the work.
  helmet: ['.l.....l.......', '.olggglo.......', '.ggdggg........', '.ggdgggg.......', 'ddddddddd......', 'okoookooo...ff.', 'okoookooo..f.f.', 'loowkwool....l.', '.owwwwwo.....f.', '.olooloolo..ll.', 'loowwwoolol.f..', 'oowwwwwololol..', 'lowwwwwololoof.', 'oowwwwwololooff', 'lowwwwwololoof.'],
  // The black cat in a mug.
  kitten: ['..m......m........', '..mm....mm........', '..DDmDDmDD........', '..DyDDDDyD........', '..DyDppDyD........', '..mDccccDm........', 'DD..DDDD..DD......', 'ggggggggggggg.....', 'gggggggggggggddd..', 'gggggggggggggddddd', 'ggkgggggggggg...dd', 'gggkggggggggg...dd', 'ggggkgggggggg...dd', 'gggkggggggggg...dd', 'ggkggkkkkgggg.ddd.', 'gggggggggggggddd..', 'ggggggggggggg.....', 'ddddddddddddd.....', '.ddddddddddd......'],
  // The black cat asks questions.
  dark: ['.m.....m.......', '.mm...mm.......', '.mDDeDDm.......', 'mDDeDeDDm......', 'DDyDDDyDD...ee.', 'DDyDDDyDD..e.e.', 'mDDcpcDDm....e.', '.DcccccD.....e.', '.DDDDDDDDD..ee.', 'DDDcccDDDmD.e..', 'DDcccccDDmDDD..', 'DDcccccDDDmDDe.', 'DDcccccDDDmDDee', 'DDcccccDDDmDDe.'],
  // The tabby cat stretches.
  stretch: ['...................ff.', '..................f..f', '.....................f', '.....................f', '....................ff', '..............oooooff.', '............ooolooof..', '...........oolooloooff', '..........ooloolooooof', '.l.....l.oolooloooooof', '.ll...llooolooloooooff', '.loofooloooloolooooof.', 'loofofoolloolooooooof.', 'ookoookoooolooooofoof.', 'ookoookooooooooo.ooof.', 'loowkwooloooo....oof..', '.owwwwwooooo.....oof..', '.gggggggoooo.....ooof.', 'wwoo...wwoo.....wwoo..'],
  // The tabby cat sleeps.
  sleep: ['.l.....l...................', '.ll...ll....loooloool......', '.loofool..ooloooloooloo....', 'loofofoolooooooooooooooo...', 'oooooooooooooooooooffffoo..', 'okkoookkogoooooooofoooofof.', 'loowkwoolgooooooofoooooooff', '.owwwwwoogoooooooooooooffff', 'wwoooooooooffffffffffffffff'],
  // The black cat sleeps in its mug.
  nap: ['..m......m........', '..mm....mm........', '..DDmDDmDD........', '..DDDDDDDD........', '..mmDppDmm........', '..mDccccDm........', 'DD..DDDD..DD......', 'ggggggggggggg.....', 'gggggggggggggddd..', 'gggggggggggggddddd', 'ggkgggggggggg...dd', 'gggkggggggggg...dd', 'ggggkgggggggg...dd', 'gggkggggggggg...dd', 'ggkggkkkkgggg.ddd.', 'gggggggggggggddd..', 'ggggggggggggg.....', 'ddddddddddddd.....', '.ddddddddddd......'],
  // The head of the cat, for the black bars.
  head: ['.l.....l.', '.ll...ll.', '.loofool.', 'loofofool', 'ookoookoo', 'ookoookoo', 'loowkwool', '.owwwwwo.'],
}

// The same cats, when they move. A cat is a pile of layers: [seconds of the loop, moments, frames].
// A moment is [percentage of the loop, number of the frame], and a frame is [left, top, rows].
// A layer that does not move has one frame. The first frames give the still cat.
export const MOVING_CATS = {
  helmet: [
    [1.6, [[0, 0], [50, 1]], [
      [11, 5, ['.ff', 'f.f', '..l', '..f', '.ll', '.f.', 'ff.']],
      [11, 5, ['ff.', 'f.f', '..l', '.ff', '.l.', 'ff.', 'f..']],
    ]],
    [0, [], [
      [0, 0, ['.l.....l.......', '.olggglo.......', '.ggdggg........', '.ggdgggg.......', 'ddddddddd......', 'ooooooooo......', 'ooooooooo......', 'loowkwool......', '.owwwwwo.......', '.olooloolo.....', 'loowwwoolol....', 'oowwwwwololol..', 'lowwwwwololoof.', 'oowwwwwololooff', 'lowwwwwololoof.']],
    ]],
    [6, [[0, 0], [94, 1], [97, 0]], [
      [1, 5, ['k...k', 'k...k']],
      [2, 6, ['kk.kk']],
    ]],
  ],
  kitten: [
    [9, [[0, 0], [20, 1], [22, 0], [60, 2], [62, 3], [74, 2], [76, 0]], [
      [0, 0, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DyDDDDyD..', '..DyDppDyD..', '..mDccccDm..', 'DD..DDDD..DD']],
      [0, 0, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DDDDDDDD..', '..DyDppDyD..', '..mDccccDm..', 'DD..DDDD..DD']],
      [0, 2, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DyDDDDyD..', '..DyDppDyD..', '..mDccccDm..', 'DD..DDDD..DD']],
      [0, 4, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DyDDDDyD..', '..DyDppDyD..', '..mDccccDm..', 'DD..DDDD..DD']],
    ]],
    [0, [], [
      [0, 7, ['ggggggggggggg.....', 'gggggggggggggddd..', 'gggggggggggggddddd', 'ggkgggggggggg...dd', 'gggkggggggggg...dd', 'ggggkgggggggg...dd', 'gggkggggggggg...dd', 'ggkggkkkkgggg.ddd.', 'gggggggggggggddd..', 'ggggggggggggg.....', 'ddddddddddddd.....', '.ddddddddddd......']],
    ]],
  ],
  dark: [
    [2, [[0, 0], [50, 1]], [
      [11, 4, ['.ee', 'e.e', '..e', '..e', '.ee', '.e.', 'ee.']],
      [11, 4, ['ee.', 'e.e', '..e', '.ee', '.e.', 'ee.', 'e..']],
    ]],
    [0, [], [
      [0, 0, ['.m.....m.......', '.mm...mm.......', '.mDDeDDm.......', 'mDDeDeDDm......', 'DDDDDDDDD......', 'DDDDDDDDD......', 'mDDcpcDDm......', '.DcccccD.......', '.DDDDDDDDD.....', 'DDDcccDDDmD....', 'DDcccccDDmDDD..', 'DDcccccDDDmDDe.', 'DDcccccDDDmDDee', 'DDcccccDDDmDDe.']],
    ]],
    [7, [[0, 0], [94, 1], [97, 0]], [
      [2, 4, ['y...y', 'y...y']],
      [2, 5, ['mm.mm']],
    ]],
  ],
  stretch: [
    [1.6, [[0, 0], [50, 1]], [
      [0, 0, ['...................ff.', '..................f..f', '.....................f', '.....................f', '....................ff', '..............oooooff.', '............ooolooof..', '...........oolooloooff', '..........ooloolooooof', '.l.....l.oolooloooooof', '.ll...llooolooloooooff', '.loofooloooloolooooof.', 'loofofoolloolooooooof.', 'ookoookoooolooooofoof.', 'ookoookooooooooo.ooof.', 'loowkwooloooo....oof..', '.owwwwwooooo.....oof..', '.gggggggoooo.....ooof.', 'wwoo...wwoo.....wwoo..']],
      [0, 0, ['................ff....', '...............f..f...', '..................f...', '..................ff..', '...................ff.', '..............oooooff.', '............ooolooof..', '...........oolooloooff', '..........ooloolooooof', '.l.....l.oolooloooooof', '.ll...llooolooloooooff', '.loofooloooloolooooof.', 'loofofoolloolooooooof.', 'ookoookoooolooooofoof.', 'ookoookooooooooo.ooof.', 'loowkwooloooo....oof..', '.owwwwwooooo.....oof..', '.gggggggoooo.....ooof.', 'wwoo...wwoo.....wwoo..']],
    ]],
  ],
  sleep: [
    [4, [[0, 0], [12, 1], [28, 2], [72, 1], [88, 0]], [
      [6, 1, ['......loooloool......', '....ooloooloooloo....', '...ooooooooooooooo...', '..oooooooooooffffoo..', '.ooooooooooofoooofof.', 'ooooooooooofoooooooff', 'oooooooooooooooooffff', 'oooooooffffffffffffff']],
      [6, 0, ['......loooloool......', '....ooloooloooloo....', '...ooooooooooooooo...', '..ooooooooooooooooo..', '.ooooooooooooffffoof.', '.ooooooooooofoooofof.', 'ooooooooooofoooooooff', 'oooooooooooooooooffff', 'oooooooffffffffffffff']],
      [6, -1, ['.......ooolooo.......', '.....olooolooolo.....', '....ooloooooooloo....', '...ooooooooooooooo...', '..ooooooooooooooooo..', '.ooooooooooooffffoof.', '.ooooooooooofoooofof.', 'ooooooooooofoooooooff', 'oooooooooooooooooffff', 'oooooooffffffffffffff']],
    ]],
    [8, [[0, 0], [56, 1], [58, 0], [60, 1], [62, 0]], [
      [0, 0, ['.l.....l.', '.ll...ll.', '.loofool.', 'loofofool', 'ooooooooo', 'okkoookko', 'loowkwool', '.owwwwwo.']],
      [0, 0, ['.l.......', '.ll...lll', '.loofool.', 'loofofool', 'ooooooooo', 'okkoookko', 'loowkwool', '.owwwwwo.']],
    ]],
    [0, [], [
      [0, 5, ['.........g...', '.........g...', '.........g...', 'wwoooooo...ff']],
    ]],
  ],
  nap: [
    [12, [[0, 0], [70, 1], [76, 0], [78, 1], [86, 0]], [
      [0, 0, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DDDDDDDD..', '..mmDppDmm..', '..mDccccDm..', 'DD..DDDD..DD', 'cc..DDDD..cc']],
      [0, 0, ['..m......m..', '..mm....mm..', '..DDmDDmDD..', '..DDDDDDDD..', '..DyDppDyD..', '..mDccccDm..', 'DD..DDDD..DD', 'cc..DDDD..cc']],
    ]],
    [0, [], [
      [0, 7, ['ggggggggggggg.....', 'gggggggggggggddd..', 'gggggggggggggddddd', 'ggkgggggggggg...dd', 'gggkggggggggg...dd', 'ggggkgggggggg...dd', 'gggkggggggggg...dd', 'ggkggkkkkgggg.ddd.', 'gggggggggggggddd..', 'ggggggggggggg.....', 'ddddddddddddd.....', '.ddddddddddd......']],
    ]],
  ],
}
