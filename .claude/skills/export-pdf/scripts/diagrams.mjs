// Write the dark version of every diagram: name.svg -> name-dark.svg
//   npm run diagrams
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, ROOT, designFolder } from './design.mjs'

const css = readFileSync(join(designFolder(DEFAULT_DESIGN), 'diagrams-dark.css'), 'utf8').trim()
const style = `\n  <style>\n${css.replace(/^/gm, '    ')}\n  </style>`

for (const folder of ['docs/images', 'design/example/images']) {
  for (const name of readdirSync(join(ROOT, folder), { recursive: true })) {
    if (!name.endsWith('.svg') || name.endsWith('-dark.svg')) continue
    const file = join(ROOT, folder, name)
    const svg = readFileSync(file, 'utf8')
    if (!/<svg[^>]*class="diagram"/.test(svg)) continue
    writeFileSync(file.replace(/\.svg$/, '-dark.svg'), svg.replace(/<svg[^>]*>/, (tag) => tag + style))
    console.log(`Wrote ${join(folder, name.replace(/\.svg$/, '-dark.svg'))}`)
  }
}
