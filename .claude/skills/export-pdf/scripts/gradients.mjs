// Pixel gradients: a grid of flat squares whose colors go from the dark background to a pale color.
// The pictures of the slides, the booklets and the lessons use them.

export const NIGHT = '#101a33'
export const PAPER = '#ffffff'
// From the dark background to pale blue
export const ON_NIGHT = [NIGHT, '#122450', '#10306e', '#0d3f8b', '#0b4fa8', '#2468cc', '#4d8fe8', '#8fb8f2', '#cfe1fb']
// One palette per lesson, in the same order as ON_NIGHT: every palette starts from the same dark background and from
// blue, then goes to its own colors. `blue` is the palette of the slides and the booklets.
export const PALETTES = {
  blue: ON_NIGHT,
  violet: [NIGHT, '#17235c', '#1f3a93', '#2b52c9', '#5a5fe0', '#8a63e6', '#b872e0', '#e08fcf', '#f6c9dc'],
  teal: [NIGHT, '#12275a', '#0f3f8f', '#0b5fb8', '#0a84c4', '#12a8bf', '#3fc7b0', '#8fe0bf', '#d6f5dc'],
  amber: [NIGHT, '#122450', '#10306e', '#0d3f8b', '#0b4fa8', '#2468cc', '#4d8fe8', '#f2b84b', '#fbe3a1'],
  lime: [NIGHT, '#12275a', '#0f3f8f', '#0b5fb8', '#1590c9', '#3fbcc4', '#8ad6a5', '#d3e67a', '#f7f0a0'],
  dusk: [NIGHT, '#1b2460', '#2c3a9e', '#5a45b8', '#8f4bb0', '#c9558f', '#ee6f6a', '#f7a35c', '#fbd98a'],
}
// Lessons take the palettes in this order, so that two lessons side by side never have the same colors.
const ORDER = ['violet', 'teal', 'amber', 'lime', 'dusk', 'blue']
export const paletteOf = (index) => PALETTES[ORDER[index % ORDER.length]]
// From the white page to dark blue
export const ON_PAPER = [PAPER, '#eef4fc', '#cfe1fb', '#8fb8f2', '#4d8fe8', '#2468cc', '#0b4fa8']
// Close shades, behind a text
export const QUIET = ['#0b4fa8', '#1156b0', '#175db9', '#1e63c3', '#2468cc']

export const rect = (x, y, width, height, color) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}"/>`
export const picture = (width, height, content, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="crispEdges"${label ? ` role="img" aria-label="${label}"` : ''}>${content}</svg>\n`

// Always the same number between 0 and 1 for a square, so that a picture does not change when it is drawn again
function chance(column, row, seed) {
  const n = Math.sin(column * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453
  return n - Math.floor(n)
}

// Draw the squares. `colorAt(column, row)` gives the place of the color in `colors`, and 0 draws nothing.
function squares({ x, y, columns, rows, cell, colors }, colorAt) {
  const paths = new Map()
  for (let row = 0; row < rows; row++) {
    let run // squares of the same color, side by side, are one rectangle
    for (let column = 0; column <= columns; column++) {
      const color = column < columns ? colorAt(column, row) : 0
      if (run && column < columns && run.color === color) continue
      if (run?.color) {
        const d = `M${x + run.start * cell} ${y + row * cell}h${(column - run.start) * cell}v${cell}h${-(column - run.start) * cell}z`
        paths.set(run.color, (paths.get(run.color) ?? '') + d)
      }
      run = { color, start: column }
    }
  }
  return [...paths].sort(([a], [b]) => a - b).map(([color, d]) => `<path fill="${colors[color]}" d="${d}"/>`).join('')
}

// `shape(u, v)` gives the strength of the color, from 0 (the background) to 1, where u goes from left to right and v
// from top to bottom, both between 0 and 1. `noise` is how much the squares differ from their neighbors.
export function gradient({ x = 0, y = 0, width, height, cell = 40, colors = ON_NIGHT, shape, noise = 0.13, seed = 1 }) {
  const [columns, rows] = [Math.ceil(width / cell), Math.ceil(height / cell)]
  return squares({ x, y, columns, rows, cell, colors }, (column, row) => {
    const strength = shape((column + 0.5) / columns, (row + 0.5) / rows)
    const level = strength <= 0 ? 0 : strength + (chance(column, row, seed) - 0.5) * 2 * noise
    return Math.max(0, Math.min(colors.length - 1, Math.round(level * (colors.length - 1))))
  })
}

// Bands of flat color, one above the other, from the background at the top to the palest color at the bottom. The edge
// of a band goes up and down by steps, and no square stands alone. The first band starts at `start` (0 is the top,
// 1 the bottom) and the bands are highest at `peak` (0 is the left, 1 the right).
const STEP_WIDTHS = [8, 4, 2, 6, 3, 4, 2, 8]
export function bands({ x = 0, y = 0, width, height, cell = 10, colors = ON_NIGHT, start = 0.42, peak = 0.5, seed = 1 }) {
  const [columns, rows] = [Math.ceil(width / cell), Math.ceil(height / cell)]
  const count = colors.length - 1
  const edges = Array.from({ length: columns }, (_, column) => {
    const u = (column + 0.5) / columns
    return Array.from({ length: count }, (_, band) => {
      const step = Math.floor(chance(Math.floor(column / STEP_WIDTHS[(band + seed) % STEP_WIDTHS.length]), band, seed) * 5) - 2
      const wave = 0.06 * Math.sin(u * 5 + band + seed) + 0.1 * Math.abs(u - peak)
      return Math.round(rows * (start + (band * (1.02 - start)) / count + wave)) + step
    })
  })
  return squares({ x, y, columns, rows, cell, colors }, (column, row) => edges[column].reduce((color, edge, band) => (row >= edge ? band + 1 : color), 0))
}

// From 0 at `start` to 1 at `end`, with a slow start
export const rise = (value, start = 0, end = 1) => Math.max(0, Math.min(1, (value - start) / (end - start))) ** 1.4
