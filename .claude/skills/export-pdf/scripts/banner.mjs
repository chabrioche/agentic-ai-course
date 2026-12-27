// The pictures of the main README: the banner, the last strip and one picture for each lesson.
//   npm run banner
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder, ROOT } from './design.mjs'
import { banner, BLUES, closing, frame, rect, timeline, wire } from './drawings.mjs'
import { CELL, drawing, OBJECTS, paletteOf } from './pixels.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WORDS = JSON.parse(readFileSync(join(designFolder(DEFAULT_DESIGN), 'banner-words.json'), 'utf8'))

// The drawings of 16 rows have a margin of 2 cells.
const object = (rows, colors, margin = rows.length === 20 ? 0 : 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 ${20 * CELL} ${20 * CELL}">${rect(0, 0, 200, 200, '#dfeafb')}${drawing(rows, colors, margin, margin)}</svg>\n`

// The subject of lesson 1: on the board, a model reads a text and predicts the next token, twice. The tabby cat
// explains, and the black cat listens.
function classroom() {
  const time = timeline(10)
  const [left, top] = [376, 58]
  const widths = [72, 48, 88, 56, 64, 84, 52]
  const token = (i, color) => rect(left + widths.slice(0, i).reduce((sum, width) => sum + width + 10, 0), top, widths[i], 40, color)
  // The probability of four possible tokens
  const guess = (from, to, lengths, best, next) =>
    time.show(from, to, lengths.map((length, row) => {
      const [y, color] = [142 + row * 44, row === best ? BLUES[4] : BLUES[1]]
      return rect(left, y, 56, 28, color) + time.grow(from, from + 1.2, left + 68, y, length, 28, color)
    }).join('')) + time.show(next, 10, token(best === 0 ? 5 : 6, BLUES[4]))
  const scene = wire('M0 180H1280') + time.run(0, 0.8, 'M312 180H352') + time.run(2.6, 3.4, 'M928 180H968') + time.run(7.2, 8, 'M928 180H968') +
    frame('helmet', 192, 180, 240, 240, 0) + frame('kitten', 1088, 180, 240, 240, 3) +
    rect(352, 26, 576, 308, '#dfeafb', ' stroke="#c3cde0" stroke-width="2"') +
    widths.map((_, i) => (i < 5 ? token(i, BLUES[i % 2 ? 2 : 3]) : token(i, '#c3d5f1'))).join('') +
    guess(0.8, 4.4, [430, 190, 110, 50], 0, 2.6) + guess(5.2, 10, [90, 210, 380, 140], 2, 7.2) +
    time.light(2.6, 4.2, 1088, 180, 240) + time.light(7.2, 8.8, 1088, 180, 240)
  return { scene, time }
}

mkdirSync(FOLDER, { recursive: true })
const pictures = {
  banner: banner(WORDS, {
    ...classroom(),
    label: 'Agentic AI Course. On a board, a model reads a row of tokens and predicts the next one. A tabby cat with a hard hat explains, and a black cat in a mug listens.',
  }),
  footer: closing(),
  ...Object.fromEntries(Object.entries(OBJECTS).map(([name, rows]) => [name, object(rows, paletteOf(name))])),
}
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, `${name}.svg`), picture)
  console.log(`Wrote docs/images/readme/${name}.svg`)
}
