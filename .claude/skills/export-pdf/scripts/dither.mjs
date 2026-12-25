// Dithered images in the course's colors.
//   npm run dither -- photo.jpg docs/images/NN-topic/photo.png [--color multi|clay|blue|olive] [--cells 200]
//   npm run dither -- --backgrounds      draw design/dither/backgrounds/ again
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { designFolder, launchBrowser } from './design.mjs'

const USAGE =
  'Usage: npm run dither -- <image> <output.png> [--color multi|clay|blue|olive] [--cells <columns>]\n' +
  '       npm run dither -- --backgrounds'

// Each ramp goes from dark to light. The bright middle tones only exist in dithered images.
const RAMPS = {
  multi: ['#3d2a22', '#d97757', '#e3b58f', '#c5d3df', '#faf9f5'],
  clay: ['#3d2a22', '#d97757', '#efc4b0', '#faf9f5'],
  blue: ['#25374a', '#6a9bcc', '#c3d6e8', '#faf9f5'],
  olive: ['#343d26', '#788c5d', '#c8d1b5', '#faf9f5'],
}
// The mountains change color with distance, from the front to the back.
const DAY = {
  sky: '#faf9f5',
  ramps: [
    ['#6e2f1b', '#c65f3e', '#d97757', '#f3d3c4'],
    ['#8a5a3a', '#cf9a6c', '#e6c39c', '#f7e6d0'],
    ['#4f7fb0', '#6a9bcc', '#a9c6e2', '#dbe7f1'],
  ],
}
const SNOW = {
  sky: '#faf9f5',
  ramps: [
    ['#24507a', '#6a9bcc', '#c3d6e8', '#faf9f5'],
    ['#6e2f1b', '#d97757', '#efc4b0', '#faf0ea'],
    ['#cf9a6c', '#e6c39c', '#f7e6d0', '#faf9f5'],
  ],
}
const NIGHT = {
  sky: '#141413',
  ramps: [
    ['#141413', '#6e2f1b', '#d97757', '#efc4b0'],
    ['#141413', '#5a3a2a', '#a8674a', '#d9a483'],
    ['#141413', '#2b3a49', '#46637f', '#6a9bcc'],
  ],
}
const DUSK = {
  sky: '#6e2f1b',
  ramps: [
    ['#141413', '#3d2a22', '#a8482a', '#e6a07f'],
    ['#3d2a22', '#a8482a', '#d97757', '#f3d3c4'],
    ['#a8482a', '#d97757', '#e6c39c', '#f7e6d0'],
  ],
}
const VALLEY = {
  sky: '#343d26',
  ramps: [
    ['#141413', '#435230', '#788c5d', '#c8d1b5'],
    ['#2a3220', '#586a3f', '#a3b384', '#dfe5d0'],
    ['#46637f', '#6a9bcc', '#a9c6e2', '#dbe7f1'],
  ],
}
const CANYON = {
  sky: '#1f4468',
  ramps: [
    ['#141413', '#24384c', '#46739f', '#a9c6e2'],
    ['#24384c', '#a8482a', '#d97757', '#f3d3c4'],
    ['#6a9bcc', '#a9c6e2', '#efc4b0', '#faf0ea'],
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

// A planet with bands, a ring and stars. The ring uses the second ramp.
function planet(columns, rows) {
  const light = new Float32Array(columns * rows)
  const distance = new Float32Array(columns * rows).fill(-1)
  const [centerX, centerY, radius, tilt] = [columns * 0.5, rows * 0.5, columns * 0.27, -0.38]
  for (let i = 0; i < light.length; i++) {
    const [x, y] = [((i % columns) - centerX) / radius, (Math.floor(i / columns) - centerY) / radius]
    const along = x * Math.cos(tilt) + y * Math.sin(tilt)
    const across = y * Math.cos(tilt) - x * Math.sin(tilt)
    const ring = Math.hypot(along, across / 0.27)
    const isRing = ring > 1.28 && ring < 1.8 && Math.abs(ring - 1.56) > 0.035
    const isPlanet = Math.hypot(x, y) < 1
    if (isRing && (across > 0 || !isPlanet)) {
      light[i] = 0.72 + 0.25 * Math.sin(ring * 14) - (across < 0 ? 0.25 : 0)
      distance[i] = 1
    } else if (isPlanet) {
      const z = Math.sqrt(1 - x * x - y * y)
      const bands = 0.12 * Math.sin(across * 13 + Math.sin(along * 4) * 0.8)
      const shadow = across > 0.02 && ring > 1 && ring < 1.28 ? 0.2 : 0
      light[i] = Math.max(0, Math.min(1, -0.55 * x - 0.5 * y + 0.6 * z + bands - shadow))
      distance[i] = 0
    } else if (Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1 > 0.994) {
      light[i] = 0.9
      distance[i] = 1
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
  const scene = (name, columns, rows, palette, view) => ({
    output: join(designFolder('dither'), 'backgrounds', name),
    ...landscape(columns, rows, view),
    ...palette,
    columns,
    rows,
    cell: 8,
  })
  const portrait = { columns: 92, rows: 144, cell: 8 }
  const file = (name) => join(designFolder('dither'), 'backgrounds', name)
  return [
    { output: file('statement.png'), ...edge(256, 144, '#d97757', '#8a3418') },
    { output: file('activity.png'), ...edge(256, 144, '#435230', '#788c5d') },
    {
      output: file('planet.png'),
      ...planet(92, 144),
      ...portrait,
      sky: '#141413',
      ramps: [RAMPS.clay, ['#141413', '#46637f', '#a9c6e2', '#faf9f5']],
    },
    {
      output: file('plant.png'),
      source: readSource(join(designFolder('dither'), 'sources/plant.svg')),
      ...portrait,
      ramps: [['#1d2417', '#435230', '#788c5d', '#c8d1b5', '#faf9f5']],
    },
    scene('mountain.png', 92, 144, DUSK, { seed: 7, horizon: 0.72, detail: 3, sun: { x: 0.68, y: 0.24, radius: 11 } }),
    scene('title.png', 256, 72, DAY, { seed: 7 }),
    scene('section-1.png', 256, 72, NIGHT, { seed: 2 }),
    scene('section-2.png', 256, 72, DUSK, { seed: 5, detail: 1, sun: { x: 0.78, y: 0.2, radius: 13 } }),
    scene('section-3.png', 256, 72, VALLEY, { seed: 9, detail: 2 }),
    scene('section-4.png', 256, 72, CANYON, { seed: 4, detail: 2, steps: 3 }),
    scene('recap.png', 256, 72, SNOW, { seed: 14, detail: 3 }),
    scene('handout.png', 320, 64, DAY, { seed: 7 }),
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
