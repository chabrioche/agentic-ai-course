// Dithered images in the course's colors.
//   npm run dither -- photo.jpg docs/images/NN-topic/photo.png [--color multi|blue|green|yellow] [--cells 200]
//   npm run dither -- --backgrounds      draw design/dither/backgrounds/ again
//   npm run dither -- --sections         draw the banners between the sections of a lesson again
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { designFolder, launchBrowser, ROOT } from './design.mjs'
import { landscape, skyline } from './landscape.mjs'

const USAGE =
  'Usage: npm run dither -- <image> <output.png> [--color multi|blue|green|yellow] [--cells <columns>]\n' +
  '       npm run dither -- --backgrounds\n' +
  '       npm run dither -- --sections'

// Each ramp goes from dark to light. The bright middle tones only exist in dithered images.
const RAMPS = {
  multi: ['#0a3069', '#0969da', '#4ac26b', '#fae17d', '#ffffff'],
  blue: ['#0a3069', '#0969da', '#80ccff', '#ffffff'],
  green: ['#044f1e', '#2da44e', '#aceebb', '#ffffff'],
  yellow: ['#7d4e00', '#d4a72c', '#fae17d', '#ffffff'],
}
// The mountains change color with distance, from the front to the back.
const DAY = {
  sky: '#ffffff',
  ramps: [
    ['#0550ae', '#54aeff', '#b6e3ff', '#ddf4ff'],
    ['#1a7f37', '#6fdd8b', '#aceebb', '#dafbe1'],
    ['#fae17d', '#fae17d', '#fff8c5', '#ffffff'],
  ],
}
const NIGHT = {
  sky: '#1f2328',
  ramps: [
    ['#1f2328', '#044f1e', '#1a7f37', '#4ac26b'],
    ['#1f2328', '#0a3069', '#0550ae', '#218bff'],
    ['#1f2328', '#0a3069', '#0a3069', '#0969da'],
  ],
}
const LAKE = {
  sky: '#0a3069',
  ramps: [
    ['#0a3069', '#0550ae', '#218bff', '#80ccff'],
    ['#0550ae', '#54aeff', '#b6e3ff', '#ddf4ff'],
    ['#d4a72c', '#fae17d', '#fff8c5', '#ffffff'],
  ],
}
const FOREST = {
  sky: '#044f1e',
  ramps: [
    ['#1f2328', '#044f1e', '#1a7f37', '#4ac26b'],
    ['#1a7f37', '#4ac26b', '#aceebb', '#dafbe1'],
    ['#54aeff', '#80ccff', '#b6e3ff', '#ddf4ff'],
  ],
}
const CANYON = {
  sky: '#1f2328',
  ramps: [
    ['#1f2328', '#0a3069', '#0969da', '#54aeff'],
    ['#1f2328', '#044f1e', '#2da44e', '#6fdd8b'],
    ['#1f2328', '#7d4e00', '#d4a72c', '#fae17d'],
  ],
}
const MEADOW = {
  sky: '#ffffff',
  ramps: [
    ['#1a7f37', '#6fdd8b', '#aceebb', '#dafbe1'],
    ['#0550ae', '#54aeff', '#b6e3ff', '#ddf4ff'],
    ['#fae17d', '#fae17d', '#fff8c5', '#ffffff'],
  ],
}
// For small pictures on a white page. No tone is close to white, so the shape of the mountains stays clear.
const DAY_STRIP = {
  sky: 'transparent',
  ramps: [
    ['#0a3069', '#0550ae', '#0969da', '#54aeff'],
    ['#1a7f37', '#2da44e', '#6fdd8b', '#aceebb'],
    ['#d4a72c', '#fae17d', '#fae17d', '#fae17d'],
  ],
}
const MORNING_STRIP = {
  sky: 'transparent',
  ramps: [
    ['#0a3069', '#0a3069', '#0550ae', '#0969da'],
    ['#0550ae', '#0969da', '#54aeff', '#b6e3ff'],
    ['#54aeff', '#80ccff', '#80ccff', '#b6e3ff'],
  ],
}
const TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

// A plain color that breaks into dots toward the bottom right corner.
function edge(columns, rows, color, dark) {
  const light = Array.from({ length: columns * rows }, (_, i) => {
    const x = (i % columns) / columns
    const y = Math.floor(i / columns) / rows
    return 1 - Math.max(0, Math.min(1, (x * 0.7 + y - 1.12) / 0.58)) * 0.8
  })
  return { light, columns, rows, ramps: [[dark, color]], cell: 8 }
}

// Runs in the browser, which reads every image format and writes the PNG.
async function drawDithered({ source, light, distance, sky, columns, rows, ramps, cell }) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (source) {
    const image = new Image()
    image.src = source
    await image.decode()
    rows = Math.round((columns * image.naturalHeight) / image.naturalWidth)
    ;[canvas.width, canvas.height] = [columns, rows]
    context.fillStyle = '#fff'
    context.fillRect(0, 0, columns, rows)
    context.imageSmoothingQuality = 'high'
    context.drawImage(image, 0, 0, columns, rows)
    const { data } = context.getImageData(0, 0, columns, rows)
    light = Array.from(
      { length: columns * rows },
      (_, i) => (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255,
    )
  }
  // Ordered dithering: each cell compares its light with a threshold from a repeated 4 x 4 grid.
  const grid = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  ;[canvas.width, canvas.height] = [columns * cell, rows * cell]
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const i = y * columns + x
      const isAbove = (value, dx, dy) => value % 1 > (grid[((y + dy) % 4) * 4 + ((x + dx) % 4)] + 0.5) / 16
      const pick = (list, position, dx, dy) => {
        const index = Math.floor(position) + (isAbove(position, dx, dy) ? 1 : 0)
        return list[Math.min(list.length - 1, index)]
      }
      const place = distance ? Math.max(0, distance[i]) * (ramps.length - 1) : 0
      const ramp = pick(ramps, place, 2, 1)
      context.fillStyle = distance?.[i] === -1 ? sky : pick(ramp, light[i] * (ramp.length - 1), 0, 0)
      context.fillRect(x * cell, y * cell, cell, cell)
    }
  }
  return canvas.toDataURL('image/png')
}

async function writeImages(jobs) {
  const browser = await launchBrowser()
  try {
    const page = await browser.newPage()
    for (const { output, ...job } of jobs) {
      const url = await page.evaluate(drawDithered, job)
      mkdirSync(dirname(output), { recursive: true })
      writeFileSync(output, Buffer.from(url.split(',')[1], 'base64'))
      console.log(`Wrote ${output}`)
    }
  } finally {
    await browser.close()
  }
}

function backgrounds() {
  const file = (name) => join(designFolder('dither'), 'backgrounds', name)
  const scene = (name, columns, rows, palette, view) => ({
    output: file(name),
    ...landscape(columns, rows, view),
    ...palette,
    columns,
    rows,
    cell: 8,
  })
  return [
    { output: file('statement.png'), ...edge(320, 180, '#fae17d', '#d4a72c') },
    { output: file('activity.png'), ...edge(320, 180, '#044f1e', '#2da44e') },
    scene('peaks.png', 115, 180, NIGHT, { seed: 11, horizon: 0.62 }),
    scene('valley.png', 115, 180, DAY, { seed: 21, horizon: 0.66, detail: 3 }),
    scene('dunes.png', 115, 180, LAKE, { seed: 7, horizon: 0.72, detail: 3, sun: { x: 0.68, y: 0.24, radius: 13 } }),
    scene('title.png', 320, 90, DAY, { seed: 7 }),
    scene('section-1.png', 320, 90, NIGHT, { seed: 2 }),
    scene('section-2.png', 320, 90, LAKE, { seed: 5, detail: 1, sun: { x: 0.78, y: 0.2, radius: 16 } }),
    scene('section-3.png', 320, 90, FOREST, { seed: 9, detail: 2 }),
    scene('section-4.png', 320, 90, CANYON, { seed: 4, detail: 3 }),
    scene('recap.png', 320, 90, MEADOW, { seed: 14, detail: 3 }),
    scene('cover-lesson.png', 150, 130, DAY, { seed: 7 }),
    scene('cover-lab.png', 150, 130, FOREST, { seed: 9, horizon: 0.55, detail: 3 }),
  ]
}

// Thin strips that separate the sections of a lesson on GitHub. They have no text, so every lesson uses the
// same files. The sky is transparent in both modes.
function sectionBanners() {
  const [columns, rows, height] = [208, 22, 72]
  const strips = [
    { seed: 3 },
    { seed: 5, detail: 2 },
    { seed: 9, detail: 3 },
    { seed: 14 },
    { seed: 21, detail: 3 },
    { seed: 11 },
    { seed: 4, detail: 2 },
    { seed: 2 },
  ]
  return strips.flatMap((strip, i) => {
    const view = skyline(columns, height, rows, strip)
    const banner = (mode, palette) => ({
      output: join(ROOT, 'docs', 'images', 'sections', `section-${i + 1}-${mode}.png`),
      ...view,
      ...palette,
      sky: 'transparent',
      columns,
      rows,
      cell: 8,
    })
    return i % 2 ? [banner('light', MORNING_STRIP), banner('dark', NIGHT)] : [banner('light', DAY_STRIP), banner('dark', CANYON)]
  })
}

function readSource(path) {
  const type = TYPES[extname(path).toLowerCase()]
  return `data:${type};base64,${readFileSync(path).toString('base64')}`
}

function imageJob([input, output], { color, cells }) {
  const type = TYPES[extname(input ?? '').toLowerCase()]
  const columns = Number(cells)
  const isValid = type && output?.endsWith('.png') && RAMPS[color] && columns >= 16 && columns <= 1000
  if (!isValid) throw new Error(USAGE)
  if (!existsSync(input)) throw new Error(`Missing image: ${input}`)
  return {
    source: readSource(input),
    output: resolve(output),
    columns: Math.round(columns),
    ramps: [RAMPS[color]],
    cell: 6,
  }
}

try {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      backgrounds: { type: 'boolean' },
      cells: { type: 'string', default: '200' },
      color: { type: 'string', default: 'multi' },
      sections: { type: 'boolean' },
    },
  })
  const drawings = [
    ...(values.backgrounds ? backgrounds() : []),
    ...(values.sections ? sectionBanners() : []),
  ]
  await writeImages(drawings.length ? drawings : [imageJob(positionals, values)])
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
