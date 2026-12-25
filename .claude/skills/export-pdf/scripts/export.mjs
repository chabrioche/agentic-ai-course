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
import puppeteer from 'puppeteer-core'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..')
const REPO_URL = 'https://github.com/chabrioche/agentic-ai-course/blob/main/'
const USAGE = 'Usage: npm run export -- <topic-folder> [--only handout|slides] [--out <folder>]'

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

function launchBrowser() {
  const executablePath = process.env.CHROME_PATH
  return puppeteer.launch({
    ...(executablePath ? { executablePath } : { channel: 'chrome' }),
    // Chrome cannot use its sandbox when it runs as root, for example in a container.
    args: process.getuid?.() === 0 ? ['--no-sandbox'] : [],
  })
}

async function exportHandout(source, output, isPreview) {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    highlight: (code, lang) =>
      hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : '',
  }).use(githubAlerts)
  const body = md.render(readSource(source, isPreview))
  const css = readFileSync(join(ROOT, 'templates/handout.css'), 'utf8')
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

    await page.pdf({
      path: output,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8px sans-serif;color:#666;text-align:center">
        Agentic AI Course · <span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
      margin: { top: '18mm', bottom: '18mm', left: '20mm', right: '20mm' },
    })
  } finally {
    await browser?.close()
    rmSync(work, { recursive: true, force: true })
  }
}

function exportSlides(source, output, isPreview) {
  const text = readSource(source, isPreview)
  const images = [...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1])
  const missing = images.filter(
    (path) => !/^(https?|data):/.test(path) && !existsSync(resolve(dirname(source), path)),
  )
  if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`)

  const require = createRequire(import.meta.url)
  const marpPackage = require.resolve('@marp-team/marp-cli/package.json')
  const marp = join(dirname(marpPackage), require(marpPackage).bin.marp)
  const theme = join(ROOT, 'templates/slides-theme.css')
  execFileSync(
    process.execPath,
    [marp, source, '--pdf', '--allow-local-files', '--no-stdin', '--theme-set', theme, '-o', output],
    { stdio: 'inherit' },
  )
}

let args
try {
  args = parseArgs({
    allowPositionals: true,
    options: { only: { type: 'string' }, out: { type: 'string' } },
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
  if (values.only !== 'slides') {
    const output = join(outDir, 'handout.pdf')
    await exportHandout(join(course, 'README.md'), output, isPreview)
    console.log(`Wrote ${output}`)
  }
  if (values.only !== 'handout') {
    const output = join(outDir, isPreview ? 'slides.pdf' : 'slides/slides.pdf')
    exportSlides(join(course, 'slides/slides.md'), output, isPreview)
    console.log(`Wrote ${output}`)
  }
} catch (error) {
  fail(`Export failed: ${error.message}`)
}
