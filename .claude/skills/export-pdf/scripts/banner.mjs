// The pictures of the main README: the banner, the last strip and one picture for each lesson.
//   npm run banner
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder, ROOT } from './design.mjs'
import { banner, closing, rect } from './drawings.mjs'
import { CELL, drawing, OBJECTS, paletteOf } from './pixels.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')
const WORDS = JSON.parse(readFileSync(join(designFolder(DEFAULT_DESIGN), 'banner-words.json'), 'utf8'))

// The drawings of 16 rows have a margin of 2 cells.
const object = (rows, colors, margin = rows.length === 20 ? 0 : 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 ${20 * CELL} ${20 * CELL}">${rect(0, 0, 200, 200, '#dfeafb')}${drawing(rows, colors, margin, margin)}</svg>\n`

mkdirSync(FOLDER, { recursive: true })
const pictures = {
  banner: banner(WORDS, {
    name: 'helmet',
    signs: ['code', 'document', 'numbers', 'message'],
    label: 'Agentic AI Course. A tabby cat with a hard hat, in a frame linked to code, a document, numbers and a message.',
  }),
  footer: closing(),
  ...Object.fromEntries(Object.entries(OBJECTS).map(([name, rows]) => [name, object(rows, paletteOf(name))])),
}
for (const [name, picture] of Object.entries(pictures)) {
  writeFileSync(join(FOLDER, `${name}.svg`), picture)
  console.log(`Wrote docs/images/readme/${name}.svg`)
}
