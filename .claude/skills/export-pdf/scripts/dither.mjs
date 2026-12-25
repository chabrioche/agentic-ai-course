// Dithered images in the course's colors.
//   npm run dither -- photo.jpg docs/images/NN-topic/photo.png [--color multi|blue|green|yellow] [--cells 200]
//   npm run dither -- --backgrounds      draw design/dither/backgrounds/ again
//   npm run dither -- --banner           draw the banner of the main README again
//   npm run dither -- --sections         draw the banners between the sections of a lesson again
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { designFolder, launchBrowser, ROOT } from './design.mjs'

const USAGE =
  'Usage: npm run dither -- <image> <output.png> [--color multi|blue|green|yellow] [--cells <columns>]\n' +
  '       npm run dither -- --backgrounds\n' +
  '       npm run dither -- --banner\n' +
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

// Mountains seen from above the ground, like the "loss landscape" that training moves through.
// `detail` goes from 1 (smooth dunes) to 4 (sharp rocks), and `steps` cuts the slopes into terraces.
function landscape(columns, rows, { seed, horizon = 0.5, detail = 4, steps = 0, sun }) {
  const hash = (x, z) => {
    const value = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453
    return value - Math.floor(value)
  }
  const noise = (x, z) => {
    const [ix, iz] = [Math.floor(x), Math.floor(z)]
    const ease = (t) => t * t * (3 - 2 * t)
    const [u, v] = [ease(x - ix), ease(z - iz)]
    const near = hash(ix, iz) * (1 - u) + hash(ix + 1, iz) * u
    const far = hash(ix, iz + 1) * (1 - u) + hash(ix + 1, iz + 1) * u
    return near * (1 - v) + far * v
  }
  const height = (x, z) => {
    let total = 0
    for (let octave = 0, size = 1; octave < detail; octave++, size *= 0.42) {
      const n = noise(x / (3.2 * size), z / (3.2 * size))
      total += (1 - Math.abs(2 * n - 1)) ** 1.4 * size
    }
    if (steps) {
      const level = total * steps
      const slope = Math.max(0, (level % 1) - 0.7) / 0.3
      total = (Math.floor(level) + slope) / steps
    }
    // Flat ground in front, high mountains behind it.
    return total * Math.min(3.4, 0.25 + z * 0.24)
  }

  const light = new Float32Array(columns * rows).fill(1)
  const distance = new Float32Array(columns * rows).fill(-1) // -1 is the sky
  if (sun) {
    for (let i = 0; i < light.length; i++) {
      const x = ((i % columns) - sun.x * columns) / sun.radius
      const y = (Math.floor(i / columns) - sun.y * rows) / sun.radius
      if (Math.hypot(x, y) > 1) continue
      light[i] = 0.98 - Math.max(0, y + 0.2) * 0.45
      distance[i] = 1
    }
  }
  const camera = 1.9
  for (let column = 0; column < columns; column++) {
    let top = rows
    for (let z = 1.1; z < 17 && top > 0; z += 0.01 + z * 0.002) {
      const x = ((column - columns / 2) / rows) * z * 0.7
      const y = height(x, z)
      const row = Math.max(0, Math.round(rows * (horizon + (camera - y) / z / 0.7)))
      if (row >= top) continue
      const step = 0.02 * z
      const slopeX = (height(x + step, z) - y) / step
      const slopeZ = (height(x, z + step) - y) / step
      const shade = 0.42 + (slopeX * 0.8 - slopeZ * 0.12) / Math.hypot(1, slopeX, slopeZ)
      const haze = Math.min(1, z / 17) ** 1.3 * 0.8
      const value = Math.min(1, Math.max(0, shade)) * (1 - haze) + haze
      for (let r = row; r < top; r++) {
        light[r * columns + column] = value
        distance[r * columns + column] = Math.min(1, Math.log(z / 1.8) / Math.log(17 / 1.8))
      }
      top = row
    }
  }
  return { light: [...light], distance: [...distance] }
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
async function drawDithered({ source, light, distance, sky, columns, rows, ramps, cell, title }) {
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
  if (title) {
    const face = new FontFace('Title', `url(${title.font})`, { weight: '100 700' })
    document.fonts.add(await face.load())
    context.font = '700 208px Title'
    context.textAlign = 'center'
    context.fillStyle = title.color
    context.fillText(title.words, canvas.width / 2, 224)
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

// The same mountains by day and by night, for the light and dark modes of GitHub.
// The night sky is transparent, so the banner has the background of the page in every dark theme.
function banners() {
  const path = join(designFolder('dither'), 'fonts', 'ibm-plex-sans.woff2')
  const font = `data:font/woff2;base64,${readFileSync(path).toString('base64')}`
  const [columns, rows] = [320, 100]
  const view = landscape(columns, rows, { seed: 7, horizon: 0.76 })
  const banner = (name, palette, color) => ({
    output: join(ROOT, 'docs', 'images', name),
    ...view,
    ...palette,
    columns,
    rows,
    cell: 8,
    title: { words: 'Agentic AI Course', font, color },
  })
  return [
    banner('banner-light.png', DAY, '#1f2328'),
    banner('banner-dark.png', { ...CANYON, sky: 'transparent' }, '#ffffff'),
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
    const view = landscape(columns, height, { horizon: 0.76, ...strip })
    // Keep the strip that starts just above the highest mountain.
    const top = Math.max(0, Math.floor(view.distance.findIndex((value) => value !== -1) / columns) - 1)
    const crop = (list) => list.slice(top * columns, (top + rows) * columns)
    const banner = (mode, palette) => ({
      output: join(ROOT, 'docs', 'images', 'sections', `section-${i + 1}-${mode}.png`),
      light: crop(view.light),
      distance: crop(view.distance),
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
      banner: { type: 'boolean' },
      cells: { type: 'string', default: '200' },
      color: { type: 'string', default: 'multi' },
      sections: { type: 'boolean' },
    },
  })
  const drawings = [
    ...(values.backgrounds ? backgrounds() : []),
    ...(values.banner ? banners() : []),
    ...(values.sections ? sectionBanners() : []),
  ]
  await writeImages(drawings.length ? drawings : [imageJob(positionals, values)])
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
