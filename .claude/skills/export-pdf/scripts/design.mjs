// What the slides, the handout and the dithered images share.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..')
export const DEFAULT_DESIGN = 'dither'

const TYPES = { '.woff2': 'font/woff2', '.png': 'image/png' }

export function designFolder(design) {
  const folder = join(ROOT, 'design', design)
  if (!existsSync(folder)) throw new Error(`No such design: ${folder}`)
  return folder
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

export function launchBrowser() {
  const executablePath = process.env.CHROME_PATH
  return puppeteer.launch({
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    // Chrome cannot use its sandbox when it runs as root, for example in a container.
    args: process.getuid?.() === 0 ? ['--no-sandbox'] : [],
  })
}
