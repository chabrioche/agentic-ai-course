// Export a course topic to PDF:
//   README.md -> handout.pdf, slides/slides.md -> slides/slides.pdf, lab/README.md -> lab/lab.pdf
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import hljs from 'highlight.js'
import MarkdownIt from 'markdown-it'
import githubAlerts from 'markdown-it-github-alerts'
import { makeBooklet } from './booklet.mjs'
import { DEFAULT_DESIGN, ROOT, designFolder, inlineDiagrams, keepLightImages, launchBrowser, lessonNumber, readStyle, stopAnimations } from './design.mjs'
import { findDifferences } from './alignment.mjs'
import { mathBlocks } from './math.mjs'

const REPO_URL = 'https://github.com/chabrioche/agentic-ai-course/blob/main/'
const AUTHOR = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).author
const USAGE = 'Usage: npm run export -- <topic-folder> [--only handout|slides|lab] [--out <folder>] [--design <name>]\n' +
  '       npm run export -- --example [--design <name>]      show every layout of a design'

function fail(message) {
  console.error(message)
  process.exit(1)
}

function readSource(path, isPreview) {
  if (!existsSync(path)) fail(`Missing source: ${path}`)
  const text = readFileSync(path, 'utf8')
  if (!isPreview && text.includes('TODO')) {
    fail(`${path} still contains TODO. Finish it, or preview it with --out <folder>.`)
  }
  return text
}

// Chrome writes where each title is in the PDF, as "/title-id [12 0 R /XYZ ...]". "12 0 R" is a page.
function findPages(pdf) {
  const text = Buffer.from(pdf).toString('latin1')
  const objects = new Map([...text.matchAll(/(?:^|\n)(\d+) 0 obj\n([\s\S]*?)\nendobj/g)].map((m) => [m[1], m[2]]))
  const pagesUnder = (id) => {
    const kids = objects.get(id)?.match(/\/Kids\s*\[([^\]]*)\]/)
    return kids ? [...kids[1].matchAll(/(\d+) 0 R/g)].flatMap((m) => pagesUnder(m[1])) : [id]
  }
  const root = text.match(/\/Type\s*\/Catalog[\s\S]*?\/Pages (\d+) 0 R/)
  const pages = root ? pagesUnder(root[1]) : []
  const names = text.matchAll(/\/([^\s\/[\]<>()]+)\s*\[(\d+) 0 R\s*\/XYZ/g)
  return Object.fromEntries(
    [...names].map(([, name, page]) => [
      Buffer.from(name.replace(/#([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16))), 'latin1').toString(),
      pages.indexOf(page) + 1,
    ]),
  )
}

// A part can end with a few lines alone on a page. Make its spaces a little smaller, but only if this saves the page.
async function savePages(page, print) {
  const countPages = async () => Buffer.from(await page.pdf(print)).toString('latin1').match(/\/Type\s*\/Page\b/g).length
  const setTight = (index, isTight) =>
    page.evaluate((index, isTight) => {
      const parts = document.querySelectorAll('.lesson section:has(> h2 > .number), body.lab')
      parts[index]?.classList.toggle('tight', isTight)
      return parts.length
    }, index, isTight)
  let best = await countPages()
  const parts = await setTight(-1, false)
  for (let index = 0; index < parts; index++) {
    await setTight(index, true)
    const count = await countPages()
    if (count < best) best = count
    else await setTight(index, false)
  }
}

// A booklet is a lesson or a lab, with a cover.
async function exportBooklet(source, output, isPreview, design, { kind, label }) {
  const md = new MarkdownIt({
    html: true,
    typographer: true, // curly quotes
    linkify: true,
    highlight: (code, lang) =>
      hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : '',
  }).use(githubAlerts).use(mathBlocks).use(inlineDiagrams, { folder: dirname(source) }).disable('replacements')
  const body = md.render(stopAnimations(keepLightImages(readSource(source, isPreview))))
  const css = readStyle(design, 'base.css') + readStyle(design, 'handout.css')
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="author" content="${AUTHOR}">
<base href="${pathToFileURL(source)}"><style>${css}</style></head><body>${body}</body></html>`

  const work = mkdtempSync(join(tmpdir(), 'booklet-'))
  let browser
  try {
    const htmlFile = join(work, 'booklet.html')
    writeFileSync(htmlFile, html)
    browser = await launchBrowser()
    const page = await browser.newPage()
    await page.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load' })

    const missing = await page.evaluate(
      (rootUrl, repoUrl) => {
        // Links to repository files must also work outside the repository.
        document.querySelectorAll('a[href]').forEach((a) => {
          if (a.getAttribute('href').startsWith('#')) return // inside the same document
          if (a.href.startsWith(rootUrl)) a.href = repoUrl + a.href.slice(rootUrl.length)
        })
        return [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src)
      },
      `${pathToFileURL(ROOT)}/`,
      REPO_URL,
    )
    if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`)

    await page.evaluate(() => document.fonts.ready)
    const { coverIsFull } = await page.evaluate(makeBooklet, { kind, label, author: AUTHOR, link: REPO_URL + relative(ROOT, source) })
    if (coverIsFull) {
      const message = `Too much text on the cover of ${source}. Shorten the title, the introduction or the goals.`
      if (!isPreview) throw new Error(message)
      console.warn(message)
    }
    await page.evaluate(() => document.fonts.ready) // the booklet can need other weights
    const print = { preferCSSPageSize: true, printBackground: true, outline: true }
    await savePages(page, print)
    if (kind === 'lesson') {
      const missingPages = await page.evaluate((pages) => {
        const targets = [...document.querySelectorAll('.contents [data-target]')]
        for (const target of targets) target.textContent = pages[target.dataset.target] ?? ''
        return targets.filter((target) => !(pages[target.dataset.target] > 0)).map((target) => target.dataset.target)
      }, findPages(await page.pdf(print)))
      if (missingPages.length) throw new Error(`No page found for these titles: ${missingPages.join(', ')}`)
    }
    await page.pdf({ path: output, ...print })
  } finally {
    await browser?.close()
    rmSync(work, { recursive: true, force: true })
  }
}

// Slides use large text, so content can go past the bottom without any message from Marp.
async function findTallSlides(htmlFile) {
  const browser = await launchBrowser()
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load' })
    return await page.evaluate(async () => {
      await document.fonts.ready
      return [...document.querySelectorAll('section')].flatMap((slide, index) => {
        const limit = slide.clientHeight - parseFloat(getComputedStyle(slide).paddingBottom)
        const isTooTall = [...slide.children].some(
          (el) => el.tagName !== 'FOOTER' && el.offsetTop + el.offsetHeight > limit + 1,
        )
        return isTooTall ? [index + 1] : []
      })
    })
  } finally {
    await browser.close()
  }
}

async function exportSlides(source, output, isPreview, design, checksLesson) {
  const text = readSource(source, isPreview)
  const images = [...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1])
  const missing = images.filter(
    (path) => !/^(https?|data):/.test(path) && !existsSync(resolve(dirname(source), path)),
  )
  if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`)

  const lesson = join(dirname(source), '../README.md')
  if (checksLesson) {
    const differences = findDifferences(readFileSync(lesson, 'utf8'), text)
    if (differences.length) {
      const message = `The slides do not follow the lesson:\n- ${differences.join('\n- ')}`
      if (!isPreview) throw new Error(message)
      console.warn(message)
    }
  }

  const require = createRequire(import.meta.url)
  const marpPackage = require.resolve('@marp-team/marp-cli/package.json')
  const marp = join(dirname(marpPackage), require(marpPackage).bin.marp)
  const engine = fileURLToPath(new URL('marp-engine.mjs', import.meta.url))
  const run = (...options) =>
    execFileSync(process.execPath, [marp, source, '--no-stdin', '--engine', engine, ...options], {
      stdio: 'inherit',
      env: { ...process.env, COURSE_DESIGN: design, COURSE_FOLDER: dirname(source) },
    })

  const work = mkdtempSync(join(tmpdir(), 'slides-'))
  try {
    const htmlFile = join(work, 'slides.html')
    run('--template', 'bare', '-o', htmlFile)
    const tall = await findTallSlides(htmlFile)
    if (tall.length) {
      const message = `Too much content on slide ${tall.join(', ')}. Shorten or split it.`
      if (!isPreview) throw new Error(message)
      console.warn(message)
    }
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
  run('--pdf', '--allow-local-files', '-o', output)
}

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      example: { type: 'boolean', default: false },
      design: { type: 'string', default: DEFAULT_DESIGN },
      only: { type: 'string' },
      out: { type: 'string' },
    },
  })
} catch (error) {
  fail(`${error.message}\n${USAGE}`)
}
const { positionals, values } = args
const [topic] = positionals
if (positionals.length !== (values.example ? 0 : 1) || (values.only && !['handout', 'slides', 'lab'].includes(values.only))) {
  fail(USAGE)
}
const course = values.example
  ? join(ROOT, 'design/example')
  : join(ROOT, 'courses', topic)
if (!existsSync(course)) fail(`No such topic: ${course}`)

const exampleDir = values.example ? join('design', values.design, 'example') : undefined
const out = values.out ?? exampleDir
const isPreview = out !== undefined
const outDir = isPreview ? resolve(ROOT, out) : course
mkdirSync(outDir, { recursive: true })

try {
  designFolder(values.design)
  const wants = (name) => !values.only || values.only === name
  const number = topic ? ` ${lessonNumber(topic)}` : ''
  if (wants('handout')) {
    const output = join(outDir, 'handout.pdf')
    const options = { kind: 'lesson', label: topic === '00-preface' ? 'Agentic AI Course' : `Lesson${number}` }
    await exportBooklet(join(course, 'README.md'), output, isPreview, values.design, options)
    console.log(`Wrote ${output}`)
  }
  // The preface is only a text.
  if (wants('slides') && topic !== '00-preface') {
    const output = join(outDir, isPreview ? 'slides.pdf' : 'slides/slides.pdf')
    await exportSlides(join(course, 'slides/slides.md'), output, isPreview, values.design, !values.example)
    console.log(`Wrote ${output}`)
  }
  if (wants('lab')) {
    const source = join(course, 'lab/README.md')
    // The lab is written after the lesson, so it may not be ready yet.
    const isReady = existsSync(source) && (isPreview || !readFileSync(source, 'utf8').includes('TODO'))
    if (!isReady && !values.only) {
      console.log('Skipped the lab, which is not written yet')
    } else {
      const output = join(outDir, isPreview ? 'lab.pdf' : 'lab/lab.pdf')
      const options = { kind: 'lab', label: `Lab${number}` }
      await exportBooklet(source, output, isPreview, values.design, options)
      console.log(`Wrote ${output}`)
    }
  }
} catch (error) {
  fail(`Export failed: ${error.message}`)
}
