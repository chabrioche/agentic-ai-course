// Pixel gradients: a grid of flat squares whose colors go from the background to pale blue.
// The pictures of the slides, the booklets and the lessons use them.

export const NIGHT = '#101a33'
export const PAPER = '#ffffff'
// From the dark background to pale blue
export const ON_NIGHT = [NIGHT, '#122450', '#10306e', '#0d3f8b', '#0b4fa8', '#2468cc', '#4d8fe8', '#8fb8f2', '#cfe1fb']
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

// `shape(u, v)` gives the strength of the color, from 0 (the background) to 1, where u goes from left to right and v
// from top to bottom, both between 0 and 1. `noise` is how much the squares differ from their neighbors.
export function gradient({ x = 0, y = 0, width, height, cell = 40, colors = ON_NIGHT, shape, noise = 0.13, seed = 1 }) {
  const [columns, rows] = [Math.ceil(width / cell), Math.ceil(height / cell)]
  const paths = new Map()
  for (let row = 0; row < rows; row++) {
    let run // squares of the same color, side by side, are one rectangle
    for (let column = 0; column <= columns; column++) {
      let color = 0
      if (column < columns) {
        const strength = shape((column + 0.5) / columns, (row + 0.5) / rows)
        const level = strength <= 0 ? 0 : strength + (chance(column, row, seed) - 0.5) * 2 * noise
        color = Math.max(0, Math.min(colors.length - 1, Math.round(level * (colors.length - 1))))
      }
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

// From 0 at `start` to 1 at `end`, with a slow start
export const rise = (value, start = 0, end = 1) => Math.max(0, Math.min(1, (value - start) / (end - start))) ** 1.4
