// Export a course topic to PDF: README.md -> handout.pdf, slides/slides.md -> slides/slides.pdf
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import hljs from 'highlight.js'
import MarkdownIt from 'markdown-it'
import githubAlerts from 'markdown-it-github-alerts'
import { DEFAULT_DESIGN, ROOT, designFolder, launchBrowser, readStyle } from './design.mjs'

const REPO_URL = 'https://github.com/chabrioche/agentic-ai-course/blob/main/'
const USAGE = 'Usage: npm run export -- <topic-folder> [--only handout|slides] [--out <folder>] [--design <name>]'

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

async function exportHandout(source, output, isPreview, design) {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    highlight: (code, lang) =>
      hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : '',
  }).use(githubAlerts)
  const body = md.render(readSource(source, isPreview))
  const css = readStyle(design, 'base.css') + readStyle(design, 'handout.css')
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<base href="${pathToFileURL(source)}"><style>${css}</style></head><body>${body}</body></html>`

  const work = mkdtempSync(join(tmpdir(), 'handout-'))
  let browser
  try {
    const htmlFile = join(work, 'handout.html')
    writeFileSync(htmlFile, html)
    browser = await launchBrowser()
    const page = await browser.newPage()
    await page.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load' })

    const missing = await page.evaluate(
      (rootUrl, repoUrl) => {
        // Answers are folded on GitHub, but a PDF cannot unfold them.
        document.querySelectorAll('details').forEach((el) => (el.open = true))
        // Links to repository files must also work outside the repository.
        document.querySelectorAll('a[href]').forEach((a) => {
          if (a.href.startsWith(rootUrl)) a.href = repoUrl + a.href.slice(rootUrl.length)
        })
        return [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.src)
      },
      `${pathToFileURL(ROOT)}/`,
      REPO_URL,
    )
    if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`)

    await page.evaluate(() => document.fonts.ready)
    await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true })
  } finally {
    await browser?.close()
    rmSync(work, { recursive: true, force: true })
  }
}

function exportSlides(source, output, isPreview, design) {
  const text = readSource(source, isPreview)
  const images = [...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1])
  const missing = images.filter(
    (path) => !/^(https?|data):/.test(path) && !existsSync(resolve(dirname(source), path)),
  )
  if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`)

  const require = createRequire(import.meta.url)
  const marpPackage = require.resolve('@marp-team/marp-cli/package.json')
  const marp = join(dirname(marpPackage), require(marpPackage).bin.marp)
  const engine = fileURLToPath(new URL('marp-engine.mjs', import.meta.url))
  execFileSync(
    process.execPath,
    [marp, source, '--pdf', '--allow-local-files', '--no-stdin', '--engine', engine, '-o', output],
    { stdio: 'inherit', env: { ...process.env, COURSE_DESIGN: design } },
  )
}

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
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
if (positionals.length !== 1 || (values.only && !['handout', 'slides'].includes(values.only))) {
  fail(USAGE)
}
const course = join(ROOT, 'courses', topic)
if (!existsSync(course)) fail(`No such topic: ${course}`)

const isPreview = values.out !== undefined
const outDir = isPreview ? resolve(values.out) : course
mkdirSync(outDir, { recursive: true })

try {
  designFolder(values.design)
  if (values.only !== 'slides') {
    const output = join(outDir, 'handout.pdf')
    await exportHandout(join(course, 'README.md'), output, isPreview, values.design)
    console.log(`Wrote ${output}`)
  }
  if (values.only !== 'handout') {
    const output = join(outDir, isPreview ? 'slides.pdf' : 'slides/slides.pdf')
    exportSlides(join(course, 'slides/slides.md'), output, isPreview, values.design)
    console.log(`Wrote ${output}`)
  }
} catch (error) {
  fail(`Export failed: ${error.message}`)
}
