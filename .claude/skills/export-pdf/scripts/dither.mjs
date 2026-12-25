// Dithered images in the course's colors.
//   npm run dither -- photo.jpg docs/images/NN-topic/photo.png [--color multi|blue|gold|slate] [--cells 200]
//   npm run dither -- --backgrounds      draw design/dither/backgrounds/ again
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { designFolder, launchBrowser } from './design.mjs'

const USAGE =
  'Usage: npm run dither -- <image> <output.png> [--color multi|blue|gold|slate] [--cells <columns>]\n' +
  '       npm run dither -- --backgrounds'

// Each ramp goes from dark to light. The bright middle tones only exist in dithered images.
const RAMPS = {
  multi: ['#0f1b2d', '#2a6a9e', '#85a9b3', '#f8dd94', '#f7fafc'],
  blue: ['#0f1b2d', '#2a6a9e', '#5b9bd0', '#a9cfea', '#f7fafc'],
  gold: ['#0f1b2d', '#b5851b', '#f8dd94', '#f7fafc'],
  slate: ['#0f1b2d', '#47707c', '#bfd5da', '#f7fafc'],
}
// The colors of a landscape: the sky, then [dark, light] for each range, from the back to the front.
const DAY = {
  sky: '#f7fafc',
  ramps: [['#f7fafc', '#eebf4e'], ['#d5e6f3', '#5b9bd0'], ['#2a6a9e', '#143a5e']],
}
const NIGHT = {
  sky: '#0f1b2d',
  ramps: [['#0f1b2d', '#eebf4e'], ['#143a5e', '#5b9bd0'], ['#0f1b2d', '#2a6a9e']],
}
const DUSK = {
  sky: '#143a5e',
  ramps: [['#143a5e', '#f8dd94'], ['#2a6a9e', '#a9cfea'], ['#143a5e', '#5b9bd0']],
}
const SLATE = {
  sky: '#24414a',
  ramps: [['#24414a', '#eebf4e'], ['#47707c', '#bfd5da'], ['#24414a', '#85a9b3']],
}
// One color for each line, on the color of the sky.
const SIGNAL = {
  sky: '#0f1b2d',
  ramps: ['#eebf4e', '#eebf4e', '#f8dd94', '#e3f1fa', '#a9cfea', '#a9cfea', '#5b9bd0'].map((color) => ['#0f1b2d', color]),
}
const TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

// Mountain ranges, one behind the other. Each range has only two colors: it is plain along its top
// edge and breaks into dots below, so the shapes stay clear from far away.
// A range is { base, height, width, seed }: `base` and `height` are parts of the image height, and
// `width` is the usual distance between two summits, in dots.
function landscape(columns, rows, { shape, ranges, sun, fade = 0.5 }) {
  const light = new Array(columns * rows).fill(1)
  const distance = new Array(columns * rows).fill(-1) // -1 is the sky
  const last = ranges.length - 1 + (sun ? 1 : 0)
  if (sun) {
    for (let i = 0; i < light.length; i++) {
      const x = (i % columns) + 0.5 - sun.x * columns
      const y = Math.floor(i / columns) + 0.5 - sun.y * rows
      if (Math.hypot(x, y) < sun.radius) distance[i] = 1
    }
  }
  ranges.forEach((range, index) => {
    for (const { top, isShaded } of SHAPES[shape](columns, range)) {
      for (let x = 0; x < columns; x++) {
        const edge = Math.round(rows * (range.base - range.height * top(x)))
        for (let y = Math.max(0, edge); y < rows; y++) {
          const depth = Math.max(0, (y - edge - 2) / rows)
          light[y * columns + x] = Math.max(0, 1 - depth / fade) * (isShaded?.(x, y - edge) ? 0.4 : 1)
          distance[y * columns + x] = index / last
        }
      }
    }
  })
  return { light, distance }
}

function randomFrom(seed) {
  return (i) => {
    const value = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453
    return value - Math.floor(value)
  }
}

function summits(columns, { width, seed }) {
  const random = randomFrom(seed)
  const count = Math.ceil(columns / width) + 3
  return Array.from({ length: count }, (_, i) => ({
    x: (i - 1 + random(i) * 0.7) * width,
    height: 0.4 + random(i + 50) * 0.6,
    slope: 0.8 + random(i + 90) * 0.4,
    seed: seed * 10 + i,
  }))
}

// Each shape returns the outlines to draw, from the back to the front. `top` goes from 0 to 1.
const SHAPES = {
  // Sharp summits with a light side and a side in the shade. The low ones stand in front.
  peaks: (columns, range) =>
    summits(columns, range)
      .sort((a, b) => b.height - a.height)
      .map((summit) => {
        const random = randomFrom(summit.seed)
        const jagged = (x) => {
          const [i, t] = [Math.floor(x / 5), (x / 5) % 1]
          return random(i) * (1 - t) + random(i + 1) * t
        }
        return {
          top: (x) => {
            const away = Math.abs(x - summit.x) / range.width
            return summit.height - summit.slope * away ** 0.88 - (jagged(x + 1000) - 0.3) * Math.min(0.1, away * 0.6)
          },
          isShaded: (x, depth) => {
            const zigzag = (jagged(depth + Math.abs(x - summit.x) * 0.5 + 500) - 0.5) * 9
            return x > summit.x + zigzag * Math.min(1, depth / 10) + depth * 0.12
          },
        }
      }),
  // Round hills that flow into each other.
  dunes: (columns, range) => {
    const hills = summits(columns, range)
    return [
      { top: (x) => hills.reduce((sum, hill) => sum + hill.height * Math.exp(-(((x - hill.x) / range.width) ** 2) * 3.2), 0) },
    ]
  },
  // A line that stays quiet at the sides and moves in the middle, like a recorded signal.
  signal: (columns, range) => {
    const spikes = summits(columns, range)
    const height = (x) =>
      spikes.reduce((sum, spike) => sum + spike.height * Math.exp(-(((x - spike.x) / range.width) ** 2) * 9), 0)
    return [{ top: (x) => 0.06 + height(x) * Math.exp(-(((x / columns - 0.5) / 0.24) ** 2)) }]
  },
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
  const scene = (name, columns, rows, { sky, ramps }, view) => ({
    output: file(name),
    ...landscape(columns, rows, view),
    sky,
    // The sun comes last, in one flat color.
    ramps: [...ramps.slice(0, view.ranges.length), ...(view.sun ? [['#f8dd94']] : [])],
    columns,
    rows,
    cell: 8,
  })
  const wide = (seed) => [
    { base: 0.86, height: 0.8, width: 62, seed },
    { base: 0.98, height: 0.62, width: 84, seed: seed + 1 },
    { base: 1.08, height: 0.42, width: 120, seed: seed + 2 },
  ]
  const hills = (seed) => [
    { base: 0.8, height: 0.5, width: 90, seed },
    { base: 0.95, height: 0.42, width: 120, seed: seed + 1 },
    { base: 1.06, height: 0.36, width: 150, seed: seed + 2 },
  ]
  const tall = (seed, width) => [
    { base: 0.74, height: 0.42, width, seed },
    { base: 0.88, height: 0.36, width: width * 1.3, seed: seed + 1 },
    { base: 1, height: 0.24, width: width * 1.7, seed: seed + 2 },
  ]
  const signal = (count, first, height, width) =>
    Array.from({ length: count }, (_, i) => ({ base: first + ((1 - first) * i) / (count - 0.5), height, width, seed: 31 + i }))
  return [
    { output: file('statement.png'), ...edge(320, 180, '#f2c550', '#d9a22e') },
    { output: file('activity.png'), ...edge(320, 180, '#24414a', '#47707c') },
    scene('peaks.png', 115, 180, NIGHT, { shape: 'peaks', ranges: tall(11, 56) }),
    scene('signal.png', 115, 180, SIGNAL, { shape: 'signal', ranges: signal(7, 0.4, 0.14, 19), fade: 0.02 }),
    scene('dunes.png', 115, 180, DUSK, { shape: 'dunes', ranges: tall(7, 60), sun: { x: 0.68, y: 0.2, radius: 12 } }),
    scene('title.png', 320, 90, DAY, { shape: 'peaks', ranges: wide(7) }),
    scene('section-1.png', 320, 90, NIGHT, { shape: 'peaks', ranges: wide(2) }),
    scene('section-2.png', 320, 90, DUSK, { shape: 'dunes', ranges: hills(5), sun: { x: 0.78, y: 0.22, radius: 14 } }),
    scene('section-3.png', 320, 90, SLATE, { shape: 'peaks', ranges: wide(9) }),
    scene('section-4.png', 320, 90, SIGNAL, { shape: 'signal', ranges: signal(5, 0.5, 0.29, 27), fade: 0.04 }),
    scene('recap.png', 320, 60, DAY, { shape: 'dunes', ranges: hills(14) }),
    scene('handout.png', 320, 64, { ...DAY, sky: '#ffffff' }, { shape: 'peaks', ranges: wide(7) }),
  ]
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
    },
  })
  await writeImages(values.backgrounds ? backgrounds() : [imageJob(positionals, values)])
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
