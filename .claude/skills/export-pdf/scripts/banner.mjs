// The pictures of the lessons in the main README. The banner and the last strip are drawings of their own.
//   npm run banner
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './design.mjs'
import { rect } from './drawings.mjs'
import { CELL, drawing, OBJECTS, paletteOf } from './pixels.mjs'

const FOLDER = join(ROOT, 'docs', 'images', 'readme')

// The drawings of 16 rows have a margin of 2 cells.
const object = (rows, colors, margin = rows.length === 20 ? 0 : 2) =>
  `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" width="160" height="160" viewBox="0 0 ${20 * CELL} ${20 * CELL}">${rect(0, 0, 200, 200, '#dfeafb')}${drawing(rows, colors, margin, margin)}</svg>\n`

mkdirSync(FOLDER, { recursive: true })
for (const [name, rows] of Object.entries(OBJECTS)) {
  writeFileSync(join(FOLDER, `${name}.svg`), object(rows, paletteOf(name)))
  console.log(`Wrote docs/images/readme/${name}.svg`)
}
