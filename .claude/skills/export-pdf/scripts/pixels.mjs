// Drawings in big flat pixels, shared by the banner of the README and the pictures of the lessons.
export const CELL = 10

const cells = (x, y, width, height) => `M${x * CELL} ${y * CELL}h${width * CELL}v${height * CELL}h${-width * CELL}z`
const boxes = (color, list) => `<path fill="${color}" d="${list.map((one) => cells(...one)).join('')}"/>`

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

// One picture for each lesson, on 20 x 20 cells. The drawings of 16 rows have a margin of 2 cells.
const COLORS = { k: '#101a33', K: '#3a3a4a', n: '#8e9bb5', w: '#ffffff', s: '#cce2ff', y: '#ffc533' }
const BLUE = { ...COLORS, o: '#4d8fe8', f: '#0b4fa8', l: '#2468cc', g: '#2468cc', d: '#0b4fa8', b: '#4d8fe8', B: '#0b4fa8' }
export const OBJECTS = {
  // What is AI? Fields one inside the other, on a chip.
  fields: ['', '...b..b..b..b...', '...b..b..b..b...', '..BBBBBBBBBBBB..', 'bbBwwwwwwwwwwBbb', '..BwyyyyyyyywB..', '..BwykkkkkkywB..', 'bbBwykggggkywBbb', '..BwykggggkywB..', '..BwykkkkkkywB..', 'bbBwyyyyyyyywBbb', '..BwwwwwwwwwwB..', '..BBBBBBBBBBBB..', '...b..b..b..b...', '...b..b..b..b...', ''],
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
  // What is loop engineering? Two arrows that go round a goal.
  loop: ['', '.....bbbbbb..k..', '...bbbbbbbbbkk..', '..bbbB....Bkkk..', '..bbB....kkkkk..', '.bbB............', '.bbB...yyyy.....', '.bb....yyyy..gg.', '.bb....yyyy..gg.', '.......yyyy.Ggg.', '............Ggg.', '..kkkkk....Ggg..', '..kkkG....Gggg..', '..kkggggggggg...', '..k..gggggg.....', ''],
  // Recommendations: a checklist.
  checklist: ['', '.....kkkkkk.....', '..yyykKKKKkyyy..', '..ywwkkkkkkwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnnwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywggwnnnnwwy..', '..ywggwwwwwwwy..', '..ywwwwwwwwwwy..', '..ywsswnnnnnwy..', '..ywsswwwwwwwy..', '..ywwwwwwwwwwy..', '..yyyyyyyyyyyy..', ''],
}

// The two cats of the author, one letter for each cell.
// The tabby cat uses o, l and f, and the black cat uses D, e, m, c and p.
const TABBY = { ...COLORS, o: '#a48c70', l: '#54453a', f: '#75614e', g: '#78b900', d: '#5e9200' }
export const CAT_COLORS = { ...TABBY, k: '#151524', w: '#f3ebdf', D: '#22242d', e: '#22242d', m: '#4a4e5e', c: '#363945', p: '#c08a8f' }
// In the network, yellow is what enters, blue is the main part and gray is the result, as in the diagrams.
const NETWORK = { ...BLUE, o: '#ffc533', f: '#d99a10', g: '#aebbd2', d: '#8492b0' }
export const paletteOf = (name) => ({ network: NETWORK, agent: TABBY, harness: TABBY })[name] ?? BLUE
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
