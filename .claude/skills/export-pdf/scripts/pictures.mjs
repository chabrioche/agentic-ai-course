// Draw every picture of the design for GitHub: the banner of the main README, the headers of the lessons and labs, the
// squares of the table of lessons, the strips between sections and the logo.
//   npm run pictures
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { lessonNumber, ROOT } from './design.mjs'
import { LETTERS } from './letters.mjs'

const [INK, PAPER, RED, YELLOW, BLUE] = ['#111111', '#ffffff', '#e4002b', '#ffd400', '#1437e6']
// Lessons take these colors in order, so that two lessons side by side never have the same one. `ink` is the color of
// the text on this background.
const COLORS = [{ back: RED, ink: PAPER }, { back: YELLOW, ink: INK }, { back: BLUE, ink: PAPER }, { back: INK, ink: PAPER }]

const rect = (x, y, width, height, color) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"/>`
const picture = (width, height, content, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"${label ? ` role="img" aria-label="${label}"` : ''}>${content}</svg>\n`

// A picture on GitHub cannot load a font: the text is drawn with the outlines of Archivo. `size` is the height of the
// font, and the text becomes smaller if it is wider than `room`. Letters are a little closer than in the font.
function letters(text, x, baseline, size, { color = INK, room = Infinity, tight = 3 } = {}) {
  let at = 0
  const paths = [...text].map((letter) => {
    if (!LETTERS[letter]) throw new Error(`No outline for "${letter}" in letters.mjs`)
    const [width, outline] = LETTERS[letter]
    const path = outline && `<path transform="translate(${Math.round(at * 10) / 10} 0)" d="${outline}"/>`
    at += width - tight
    return path
  })
  const scale = Math.min(size / 100, room / at)
  return { width: at * scale, svg: `<g fill="${color}" transform="translate(${x} ${baseline}) scale(${scale.toFixed(3)})">${paths.join('')}</g>` }
}

// The shapes turn slowly, by a quarter of a turn, then wait. Nothing moves for a reader who asked for less motion.
const MOTION = `<style>
  .turn { animation: turn 16s cubic-bezier(.7, 0, .3, 1) infinite; }
  .slide { animation: slide 16s cubic-bezier(.7, 0, .3, 1) infinite; }
  @keyframes turn { 0%, 19% { transform: rotate(0) } 25%, 44% { transform: rotate(90deg) } 50%, 69% { transform: rotate(180deg) } 75%, 94% { transform: rotate(270deg) } 100% { transform: rotate(360deg) } }
  @keyframes slide { 0%, 19% { transform: translate(0, 0) } 25%, 44% { transform: translate(var(--d), 0) } 50%, 69% { transform: translate(var(--d), var(--d)) } 75%, 94% { transform: translate(0, var(--d)) } 100% { transform: translate(0, 0) } }
  @media (prefers-reduced-motion: reduce) { .turn, .slide { animation: none } }
</style>`
let clips = 0
// One square of the logo: a background, and a shape that stays inside it. `delay` is in seconds.
function cell(x, y, side, back, shape, { turns, delay = 0 } = {}) {
  const id = `c${++clips}`
  const style = turns ? `transform-origin: ${x + side / 2}px ${y + side / 2}px; animation-delay: ${-delay}s` : `--d: ${(side * 0.24).toFixed(1)}px; animation-delay: ${-delay}s`
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${side}" height="${side}"/></clipPath>${rect(x, y, side, side, back)}` +
    `<g clip-path="url(#${id})"><g class="${turns ? 'turn' : 'slide'}" style="${style}">${shape}</g></g>`
}
const quarter = (x, y, side, color) => `<path d="M${x} ${y + side}A${side} ${side} 0 0 1 ${x + side} ${y}V${y + side}Z" fill="${color}"/>`
const disc = (x, y, side, color) => `<circle cx="${x + side * 0.38}" cy="${y + side * 0.38}" r="${side * 0.3}" fill="${color}"/>`

// The logo: four squares with a disc and two quarters of a circle, in the colors of the course.
function logo(x, y, side) {
  const h = side / 2
  return rect(x, y, h, h, RED) + cell(x + h, y, h, INK, disc(x + h, y, h, YELLOW), { delay: 4 }) +
    cell(x, y + h, h, YELLOW, quarter(x, y + h, h, INK), { turns: true }) + cell(x + h, y + h, h, BLUE, quarter(x + h, y + h, h, PAPER), { turns: true, delay: 8 })
}

// The banner of the main README: the title alone, and the logo.
function banner() {
  const lines = letters('Agentic', 60, 180, 150, { tight: 5 }).svg + letters('AI Course', 60, 320, 150, { tight: 5 }).svg
  return picture(1280, 400, MOTION + rect(0, 0, 1280, 400, PAPER) + lines + logo(880, 0, 400), 'Agentic AI Course')
}

// The header of a lesson or a lab: a full color, the number of the lesson, a small label and the title. On the right, a
// black square (yellow on a black header) holds one moving shape: a quarter of a circle, or a disc for every second lesson.
function header(title, { number = '', label = '', color = COLORS[3], index = 0 } = {}) {
  const height = 220
  const big = number ? letters(number, 44, 190, 230, { color: color.ink, tight: 6 }) : { width: 0, svg: '' }
  const x = number ? 44 + big.width + 40 : 56
  const small = label ? letters(label.toUpperCase(), x, 96, 24, { color: color.ink, tight: -6 }).svg : ''
  const text = letters(title, x, label ? 168 : 136, 68, { color: color.ink, room: 1010 - x })
  const shape = index % 2 ? disc(1060, 0, height, color.back) : quarter(1060, 0, height, color.back)
  const square = cell(1060, 0, height, color.back === INK ? YELLOW : INK, shape, { turns: index % 2 === 0, delay: (index * 3) % 16 })
  return picture(1280, height, MOTION + rect(0, 0, 1280, height, color.back) + big.svg + small + text.svg + square, title)
}

// The number of a lesson, in the table of the main README
function tile(number, color) {
  const text = letters(number, 0, 0, 110, { color: color.ink, room: 120, tight: 6 })
  const centered = text.svg.replace(/translate\(0 0\)/, `translate(${(80 - text.width / 2).toFixed(1)} ${number.includes('.') ? 104 : 118})`)
  return picture(160, 160, rect(0, 0, 160, 160, color.back) + centered, `Lesson ${number}`)
}

// A strip separates two sections of a lesson: a black line, and a block of color at another place each time.
const strip = (index) => picture(1280, 24, rect(0, 0, 1280, 8, INK) + rect((index * 320 + 160 * (index >> 2)) % 1120, 0, 160, 24, COLORS[index % 3].back))
const footer = picture(1280, 24, [RED, YELLOW, BLUE, INK].map((color, i) => rect(i * 320, 0, 320, 24, color)).join(''))

function write(folder, pictures) {
  mkdirSync(folder, { recursive: true })
  for (const [name, content] of Object.entries(pictures)) writeFileSync(join(folder, `${name}.svg`), content)
  console.log(`Wrote ${Object.keys(pictures).length} pictures in ${relative(ROOT, folder)}`)
}

write(join(ROOT, 'docs/images/sections'), Object.fromEntries(Array.from({ length: 8 }, (_, i) => [`section-${i + 1}`, strip(i)])))

const readme = { banner: banner(), footer }
// In the order of the lessons: 1.0, 1.1, 1.2, 2, 3...
const PREFACE = '00-preface' // it has a header, but no number
const topics = readdirSync(join(ROOT, 'courses')).filter((name) => name !== PREFACE && existsSync(join(ROOT, 'courses', name, 'README.md')))
  .sort((a, b) => lessonNumber(a) - lessonNumber(b))
topics.forEach((topic, i) => {
  const [number, color] = [lessonNumber(topic), COLORS[i % COLORS.length]]
  readme[`lesson-${number.replace('.', '-')}`] = tile(number, color)
  // The title and the file of a header come from the first line of the lesson or of the lab.
  for (const [name, label] of [['README.md', 'Lesson'], ['lab/README.md', 'Lab']]) {
    const source = join(ROOT, 'courses', topic, name)
    const [, title, file] = (existsSync(source) && readFileSync(source, 'utf8').match(/^<h1><img alt="([^"]+)" src="([^"]+)"/)) || []
    if (!title) continue
    writeFileSync(resolve(dirname(source), file), header(title.replace(/^Lab: /, ''), { number, label, color, index: i + (label === 'Lab' ? 5 : 0) }))
    console.log(`Wrote the header "${title}"`)
  }
})
write(join(ROOT, `docs/images/${PREFACE}`), { header: header('Preface', { index: 2 }) })
// One header for each date of the AI news: the day as the large number, then the month and the year.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const news = { header: header('AI news', { color: COLORS[2], index: 7 }) }
const dates = readdirSync(join(ROOT, 'ai-news'), { recursive: true })
  .map((name) => String(name).match(/(\d{4})-(\d{2})-(\d{2})-[^/\\]*\.md$/))
  .filter(Boolean)
  .map(([, year, month, day]) => `${year}-${month}-${day}`)
for (const [index, date] of [...new Set(dates)].sort().entries()) {
  const [year, month, day] = date.split('-')
  news[date] = header(`${MONTHS[month - 1]} ${year}`, { number: String(Number(day)), label: 'AI news', color: COLORS[index % COLORS.length], index })
}
write(join(ROOT, 'docs/images/ai-news'), news)
write(join(ROOT, 'docs/images/readme'), readme)
// The logo has its own colors, so the same picture works on a light page and on a dark page.
const alone = picture(400, 400, MOTION + logo(0, 0, 400), 'Agentic AI Course')
write(join(ROOT, 'docs/images/logo'), { 'logo-light': alone, 'logo-dark': alone })
