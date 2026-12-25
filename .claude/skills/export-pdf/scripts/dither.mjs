// Dithered images in the course's colors.
//   npm run dither -- photo.jpg docs/images/NN-topic/photo.png [--color violet|blue|amber] [--cells 200]
//   npm run dither -- --backgrounds      draw design/dither/backgrounds/ again
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { designFolder, launchBrowser } from './design.mjs'

const USAGE =
  'Usage: npm run dither -- <image> <output.png> [--color violet|blue|amber] [--cells <columns>]\n' +
  '       npm run dither -- --backgrounds'

// From dark to light. The middle tones only exist in dithered images.
const RAMPS = {
  violet: ['#241b45', '#5b3fc4', '#b5a4ee', '#ffffff'],
  blue: ['#241b45', '#0759ae', '#8ecbf0', '#ffffff'],
  amber: ['#241b45', '#8f4300', '#f0b678', '#ffffff'],
}
const ON_VIOLET = ['#241b45', '#5b3fc4']
const TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

// Mountains seen from above the ground, like the "loss landscape" that training moves through.
function landscape(columns, rows, { seed, horizon }) {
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
    for (let octave = 0, size = 1; octave < 4; octave++, size *= 0.42) {
      const n = noise(x / (3.2 * size), z / (3.2 * size))
      total += (1 - Math.abs(2 * n - 1)) ** 1.4 * size
    }
    // Flat ground in front, high mountains behind it.
    return total * Math.min(3.4, 0.25 + z * 0.24)
  }

  const light = new Float32Array(columns * rows).fill(1)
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
      for (let r = row; r < top; r++) light[r * columns + column] = value
      top = row
    }
  }
  return [...light]
}

// Runs in the browser, which reads every image format and writes the PNG.
async function drawDithered({ source, light, columns, rows, ramp, cell }) {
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
      const tone = light[y * columns + x] * (ramp.length - 1)
      const threshold = (grid[(y % 4) * 4 + (x % 4)] + 0.5) / 16
      const index = Math.min(ramp.length - 1, Math.floor(tone) + (tone % 1 > threshold ? 1 : 0))
      context.fillStyle = ramp[index]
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
  const scene = (name, columns, rows, ramp, view) => ({
    output: join(designFolder('dither'), 'backgrounds', name),
    light: landscape(columns, rows, view),
    columns,
    rows,
    ramp,
    cell: 8,
  })
  return [
    scene('title.png', 320, 90, RAMPS.violet, { seed: 7, horizon: 0.5 }),
    scene('section.png', 320, 90, ON_VIOLET, { seed: 2, horizon: 0.5 }),
    scene('handout.png', 320, 64, RAMPS.violet, { seed: 7, horizon: 0.5 }),
  ]
}

function imageJob([input, output], { color, cells }) {
  const type = TYPES[extname(input ?? '').toLowerCase()]
  const columns = Number(cells)
  const isValid = type && output?.endsWith('.png') && RAMPS[color] && columns >= 16 && columns <= 1000
  if (!isValid) throw new Error(USAGE)
  if (!existsSync(input)) throw new Error(`Missing image: ${input}`)
  return {
    source: `data:${type};base64,${readFileSync(input).toString('base64')}`,
    output: resolve(output),
    columns: Math.round(columns),
    ramp: RAMPS[color],
    cell: 6,
  }
}

try {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      backgrounds: { type: 'boolean' },
      cells: { type: 'string', default: '200' },
      color: { type: 'string', default: 'violet' },
    },
  })
  await writeImages(values.backgrounds ? backgrounds() : [imageJob(positionals, values)])
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
