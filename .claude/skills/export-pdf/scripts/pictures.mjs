// Draw every picture of the design: the backgrounds of the slides, the covers of the booklets, the strips between
// sections, the headers of the lessons and labs, the pictures of the main README and the logo.
//   npm run pictures
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { DEFAULT_DESIGN, designFolder, lessonNumber, ROOT } from './design.mjs'
import { bands, gradient, NIGHT, ON_PAPER, PALETTES, PAPER, paletteOf, picture, QUIET, rect, rise } from './gradients.mjs'
import { LETTERS } from './letters.mjs'
import { GRID, logo, mark } from './logo.mjs'

const night = (width, height, options, label) => picture(width, height, rect(0, 0, width, height, NIGHT) + gradient({ width, height, ...options }), label)

// An opening keeps its left side empty for the title. The colors come from another side each time.
const opening = (seed, shape) => night(1280, 720, { x: 800, width: 480, seed, shape })
const panel = (seed, shape) => night(420, 720, { width: 440, cell: 40, seed, shape })

const BACKGROUNDS = {
  icon: picture(30, 30, [[0, 20, 6], [10, 20, 5], [20, 20, 4], [10, 10, 4], [20, 10, 3], [20, 0, 2]].map(([x, y, color]) => rect(x, y, 10, 10, ON_PAPER[color])).join('')),
  title: night(1280, 720, { seed: 3, shape: (u, v) => rise(v, 0.42 + 0.2 * (1 - u), 1.05) }),
  'section-1': opening(5, (u, v) => rise(u * 0.75 + v * 0.45, 0.2, 1.15)),
  'section-2': opening(8, (u, v) => rise(u * 0.75 + (1 - v) * 0.45, 0.2, 1.15)),
  'section-3': night(1280, 720, { x: 640, width: 640, seed: 13, shape: (u, v) => rise(v, 0.25 + 0.8 * (1 - u), 1.05 + 0.4 * (1 - u)) }),
  'section-4': opening(21, (u) => rise(u, 0.05, 1.05)),
  statement: picture(1280, 720, rect(0, 0, 1280, 720, QUIET[0]) + gradient({ width: 1280, height: 720, colors: QUIET, seed: 4, noise: 0.2, shape: (u, v) => rise(u * 0.5 + v * 0.6, 0.35, 1.05) })),
  activity: picture(1280, 720, rect(0, 0, 1280, 720, '#eef4fc') + rect(960, 0, 320, 720, NIGHT) + gradient({ x: 960, width: 320, height: 720, seed: 6, shape: (u, v) => rise(v, 0.15, 1.05) })),
  recap: picture(1280, 720, rect(0, 0, 1280, 720, PAPER) + gradient({ y: 560, width: 1280, height: 160, colors: ON_PAPER, seed: 9, shape: (u, v) => rise(v * 0.8 + u * 0.35, 0.1, 1.1) })),
  'panel-up': panel(2, (u, v) => rise(v, 0.15, 1.05)),
  'panel-down': panel(7, (u, v) => rise(1 - v, 0.15, 1.05)),
  'panel-side': panel(11, (u, v) => rise((1 - u) * 0.6 + v * 0.6, 0.2, 1.15)),
  'cover-lesson': night(1280, 1110, { height: 1120, seed: 3, shape: (u, v) => rise(v, 0.55 + 0.15 * (1 - u), 1.02) }),
  'cover-lab': night(1280, 1110, { height: 1120, seed: 17, shape: (u, v) => rise(v, 0.55 + 0.4 * Math.abs(u - 0.5), 1.02) }),
}

// Lessons share these strips, in this order. They are thin, because they only separate two sections.
const STRIP_SHAPES = [
  (u) => u, (u) => 1 - u, (u) => 1 - Math.abs(2 * u - 1), (u) => Math.abs(2 * u - 1),
  (u) => Math.min(1, u * 1.5), (u) => Math.min(1, (1 - u) * 1.5), (u) => 1 - Math.abs(3 * u - 1) / 2, (u) => 1 - Math.abs(3 * u - 2) / 2,
]
const strip = (shape, seed, height = 40) => night(1280, height, { cell: 20, seed, noise: 0.1, shape: (u) => 0.05 + 0.85 * Math.max(0, shape(u)) })

function letters(text, x, baseline, size, room = 1140) {
  let at = 0
  const paths = [...text].map((letter) => {
    if (!LETTERS[letter]) throw new Error(`No outline for "${letter}" in letters.mjs`)
    const [width, outline] = LETTERS[letter]
    const path = outline && `<path transform="translate(${Math.round(at * 10) / 10} 0)" d="${outline}"/>`
    at += width - 3
    return path
  })
  const scale = Math.min(size, room / at)
  return `<g fill="${PAPER}" shape-rendering="auto" transform="translate(${x} ${baseline}) scale(${scale.toFixed(3)})">${paths.join('')}</g>`
}

// A header has the colors of its lesson, and its bands are highest at another place for each lesson: `peak` goes from
// 0 (left) to 1 (right). The logo stands before the title, in the same colors, with the sign of the lesson. `cell` is
// the width of one square of the logo.
function header(title, peak, seed, { palette = PALETTES.blue, sign, size = 1.1, height = 360, cell = 3 } = {}) {
  const [side, x] = [GRID * cell, 60 + GRID * cell + 30]
  const text = letters(title, x, 40 + side / 2 + 36 * size, size, 1220 - x)
  const content = rect(0, 0, 1280, height, NIGHT) + bands({ width: 1280, height, colors: palette, peak, seed }) + mark(60, 40, cell, { palette, sign }) + text
  return picture(1280, height, content, title)
}

// The sign of a lesson, in the table of the main README
const tile = (lesson, palette) => picture(160, 160, rect(0, 0, 160, 160, NIGHT) + mark(6.5, 6.5, 3, { palette, sign: lesson }), `Lesson ${lesson}`)

function write(folder, pictures) {
  mkdirSync(folder, { recursive: true })
  for (const [name, content] of Object.entries(pictures)) writeFileSync(join(folder, `${name}.svg`), content)
  console.log(`Wrote ${Object.keys(pictures).length} pictures in ${relative(ROOT, folder)}`)
}

write(join(designFolder(DEFAULT_DESIGN), 'backgrounds'), BACKGROUNDS)
write(join(ROOT, 'docs/images/sections'), Object.fromEntries(STRIP_SHAPES.map((shape, i) => [`section-${i + 1}`, strip(shape, i + 1)])))

const readme = { banner: header('Agentic AI Course', 0.85, 3, { palette: PALETTES.teal, size: 1.3, height: 400, cell: 4 }), footer: strip((u) => 1 - Math.abs(2 * u - 1), 12, 60) }
// In the order of the lessons: 1.0, 1.1, 1.2, 2, 3...
const PREFACE = '00-preface' // it has a header, but no number
const topics = readdirSync(join(ROOT, 'courses')).filter((name) => name !== PREFACE && existsSync(join(ROOT, 'courses', name, 'README.md')))
  .sort((a, b) => lessonNumber(a) - lessonNumber(b))
topics.forEach((topic, i) => {
  const [lesson, palette] = [lessonNumber(topic), paletteOf(i)]
  readme[`lesson-${lesson.replace('.', '-')}`] = tile(lesson, palette)
  // The title and the file of a header come from the first line of the lesson or of the lab.
  for (const [name, isLab] of [['README.md', false], ['lab/README.md', true]]) {
    const source = join(ROOT, 'courses', topic, name)
    const [, title, file] = (existsSync(source) && readFileSync(source, 'utf8').match(/^<h1><img alt="([^"]+)" src="([^"]+)"/)) || []
    if (!title) continue
    const peak = topics.length > 1 ? i / (topics.length - 1) : 0.5
    writeFileSync(resolve(dirname(source), file), header(title, isLab ? 1 - peak : peak, i * 2 + (isLab ? 2 : 1), { palette, sign: lesson }))
    console.log(`Wrote the header "${title}"`)
  }
})
write(join(ROOT, `docs/images/${PREFACE}`), { header: header('Preface', 0.5, 40, { sign: 'preface' }) })
write(join(ROOT, 'docs/images/ai-news'), { header: header('AI news', 0.7, 44, { palette: PALETTES.teal, sign: 'news' }) })
write(join(ROOT, 'docs/images/readme'), readme)
// The logo alone has no background, so it has one file for a light page and one for a dark page.
const alone = (dark) => picture(GRID * 10, GRID * 10, `<g transform="scale(10)">${logo({ dark })}</g>`, 'Agentic AI Course')
write(join(ROOT, 'docs/images/logo'), { 'logo-light': alone(false), 'logo-dark': alone(true) })
