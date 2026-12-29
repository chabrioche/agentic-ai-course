// What the slides, the handout and the pictures share.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..')
export const DEFAULT_DESIGN = 'pixel'

const TYPES = { '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' }

export function designFolder(design) {
  const folder = join(ROOT, 'design', design)
  if (!existsSync(folder)) throw new Error(`No such design: ${folder}`)
  return folder
}

// "02-topic" is lesson 2. When a lesson has an introduction in "01-0-topic", they are lessons 1.0 and 1.1,
// and "01-2-topic" is lesson 1.2.
export function lessonNumber(topic) {
  const [, main, part] = topic.match(/^(\d+)(?:-(\d+))?-/) ?? []
  if (!main) return topic
  const hasIntroduction = readdirSync(join(ROOT, 'courses')).some((name) => name.startsWith(`${main}-0-`))
  return part ? `${+main}.${+part}` : hasIntroduction ? `${+main}.1` : `${+main}`
}

// Fonts and backgrounds go inside the CSS, so they load wherever the temporary HTML file is.
export function readStyle(design, name) {
  const folder = designFolder(design)
  return readFileSync(join(folder, name), 'utf8').replace(
    /url\('((?:fonts|backgrounds)\/[^']+)'\)/g,
    (_, file) => {
      const data = readFileSync(join(folder, file)).toString('base64')
      return `url('data:${TYPES[extname(file)]};base64,${data}')`
    },
  )
}

// The slide layouts are the same for every design.
export function readLayouts() {
  return readFileSync(join(ROOT, 'design/layouts.css'), 'utf8')
}

// GitHub shows one image for its light mode and one for its dark mode. A PDF only needs the light one.
export function keepLightImages(text) {
  return text
    .replace(/(!\[[^\]]*\]\([^)]*#gh-dark-mode-only\)|<img [^>]*#gh-dark-mode-only[^>]*>)\n?/g, '')
    .replaceAll('#gh-light-mode-only', '')
}

// Put diagrams inside the page, where they take the colors and fonts of the design.
// A diagram is an SVG file whose <svg> tag has class="diagram".
export function inlineDiagrams(md, { folder }) {
  const showImage = md.renderer.rules.image
  md.renderer.rules.image = (tokens, index, ...rest) => {
    const source = decodeURI(tokens[index].attrGet('src') ?? '')
    const file = join(folder, source)
    if (/^[a-z]+:/i.test(source) || !source.endsWith('.svg') || !existsSync(file)) {
      return showImage(tokens, index, ...rest)
    }
    const svg = readFileSync(file, 'utf8')
    if (!/<svg[^>]*class="diagram"/.test(svg)) return showImage(tokens, index, ...rest)
    const label = md.utils.escapeHtml(tokens[index].content)
    return svg.slice(svg.indexOf('<svg')).replace('<svg', `<svg role="img" aria-label="${label}"`)
  }
}

export function launchBrowser() {
  const executablePath = process.env.CHROME_PATH
  return puppeteer.launch({
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    // Chrome cannot use its sandbox when it runs as root, for example in a container.
    args: process.getuid?.() === 0 ? ['--no-sandbox'] : [],
  })
}
