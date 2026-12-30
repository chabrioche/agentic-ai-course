// The logo: a glass box with a small neural network inside. We can see how the box works, so it is not a black box.
// A lesson has the same box, with its own sign inside. The logo is drawn square by square, on a grid of 49 squares.
import { rect } from './gradients.mjs'

export const GRID = 49
const COLORS = {
  light: { line: '#101a33', hidden: '#5a8fdd', node: '#101a33', main: '#0b4fa8', wire: '#5a8fdd', left: ['#dceafe', '#8fb8f2'], right: ['#eef4fc', '#b9d3f7'], top: '#8fb8f2' },
  dark: { line: '#8fb8f2', hidden: '#2f74d6', node: '#eef4fc', main: '#8fb8f2', wire: '#2f74d6', left: ['#14305f', '#2468cc'], right: ['#122647', '#1f4c96'], top: '#1f5fbf' },
}
// An ordered pattern: a face becomes darker when more of its squares pass the threshold.
const PATTERN = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
const threshold = (x, y) => (PATTERN[y & 3][x & 3] + 0.5) / 16

// The corners of the box, seen from above. The front corner and the back corner are both at the center.
const [TOP, RIGHT_UP, RIGHT_DOWN, BOTTOM, LEFT_DOWN, LEFT_UP, CENTER] = [[24, 4], [44, 14], [44, 34], [24, 44], [4, 34], [4, 14], [24, 24]]

function inside(corners, x, y) {
  let found = false
  for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
    const [ax, ay] = corners[i]
    const [bx, by] = corners[j]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) found = !found
  }
  return found
}

// A sign is drawn in a square of 19 by 19 at the center of the box, with `box(x, y, width, height, color)` and
// `line(from, to, color)`. The colors are 'node' (the darkest), 'main' (blue) and 'wire' (the lightest).
const network = ({ box, line }) => {
  const layers = [[1, [5, 13]], [9, [0, 9, 18]], [17, [5, 13]]]
  for (let i = 0; i < 2; i++) for (const a of layers[i][1]) for (const b of layers[i + 1][1]) line([layers[i][0], a], [layers[i + 1][0], b], 'wire')
  layers.forEach(([x, rows], i) => rows.forEach((y) => box(x - 1, y - 1, 3, 3, i === 1 ? 'main' : 'node')))
}

// One sign per lesson, by the number of the lesson
export const SIGNS = {
  // Quotation marks: the author speaks
  preface: ({ box }) => {
    for (const x of [2, 11]) {
      box(x, 3, 6, 6, 'node')
      box(x, 9, 3, 4, 'node')
    }
  },
  // Two groups of points and the line that separates them: a program that learns from data
  '1.0': ({ box, line }) => {
    line([1, 17], [17, 1], 'wire')
    for (const [x, y] of [[2, 2], [8, 3], [3, 8]]) box(x, y, 3, 3, 'node')
    for (const [x, y] of [[13, 8], [8, 13], [14, 14]]) box(x, y, 3, 3, 'main')
  },
  // The probabilities of the next token
  1.1: ({ box }) => {
    box(0, 17, 19, 1, 'wire')
    ;[[1, 6], [6, 10], [11, 15], [16, 7]].forEach(([x, height], i) => box(x, 17 - height, 3, height, i === 2 ? 'main' : 'node'))
  },
  // A chip: the model runs on a computer
  1.2: ({ box }) => {
    for (const i of [5, 9, 13]) {
      box(i, 1, 1, 3, 'node')
      box(i, 15, 1, 3, 'node')
      box(1, i, 3, 1, 'node')
      box(15, i, 3, 1, 'node')
    }
    box(4, 4, 11, 11, 'node')
    box(7, 7, 5, 5, 'main')
  },
  // Three sliders: the characteristics of a model
  2: ({ box }) => {
    for (const [y, x, color] of [[3, 4, 'node'], [9, 12, 'main'], [15, 8, 'node']]) {
      box(1, y, 17, 1, 'wire')
      box(x - 1, y - 1, 3, 3, color)
    }
  },
  // The prompt of a terminal
  3: ({ box }) => {
    for (let i = 0; i < 6; i++) {
      box(2 + i, 3 + i, 3, 1, 'node')
      box(2 + i, 14 - i, 3, 1, 'node')
    }
    box(10, 13, 7, 2, 'main')
  },
  // The model at the center, and its tools around it
  4: ({ box, line }) => {
    for (const [x, y] of [[1, 1], [17, 1], [1, 17], [17, 17]]) {
      line([9, 9], [x, y], 'wire')
      box(x - 1, y - 1, 3, 3, 'node')
    }
    box(6, 6, 7, 7, 'main')
  },
  // A page of instructions
  5: ({ box }) => {
    box(3, 1, 13, 1, 'node')
    box(3, 17, 13, 1, 'node')
    box(3, 1, 1, 17, 'node')
    box(15, 1, 1, 17, 'node')
    box(6, 5, 7, 1, 'main')
    for (const [y, width] of [[8, 7], [11, 7], [14, 4]]) box(6, y, width, 1, 'wire')
  },
  // A window that fills up: the context window
  6: ({ box }) => {
    box(1, 2, 17, 1, 'node')
    box(1, 16, 17, 1, 'node')
    box(1, 2, 1, 15, 'node')
    box(17, 2, 1, 15, 'node')
    box(3, 4, 13, 2, 'main')
    box(3, 7, 13, 2, 'main')
    box(3, 10, 8, 2, 'wire')
  },
  // A frame around the model
  7: ({ box }) => {
    box(7, 7, 5, 5, 'main')
    for (const [x, y] of [[1, 1], [12, 1], [1, 16], [12, 16]]) box(x, y, 6, 2, 'node')
    for (const [x, y] of [[1, 1], [16, 1], [1, 12], [16, 12]]) box(x, y, 2, 6, 'node')
  },
  // A loop with an arrow
  8: ({ box }) => {
    box(2, 2, 10, 2, 'node')
    box(15, 6, 2, 11, 'node')
    box(2, 15, 15, 2, 'node')
    box(2, 2, 2, 15, 'node')
    box(11, 0, 1, 6, 'node')
    box(12, 1, 1, 4, 'node')
    box(13, 2, 1, 2, 'node')
    box(8, 8, 3, 3, 'main')
  },
  // A list of points to check
  9: ({ box }) => {
    for (const y of [2, 8, 14]) {
      box(2, y, 3, 3, 'node')
      box(7, y + 1, 10, 1, 'main')
    }
  },
}

// The squares of the logo, as rectangles of 1 by 1 or wider. `dark` is for a dark background. `sign` is the number of a
// lesson, or nothing for the neural network.
export function logo({ dark = false, sign } = {}) {
  const colors = COLORS[dark ? 'dark' : 'light']
  const grid = Array.from({ length: GRID }, () => Array(GRID).fill(null))
  const put = (x, y, color) => {
    if (x >= 0 && y >= 0 && x < GRID && y < GRID) grid[y][x] = color
  }
  const line = ([x, y], [toX, toY], color, keep = () => true) => {
    const [dx, dy, stepX, stepY] = [Math.abs(toX - x), Math.abs(toY - y), x < toX ? 1 : -1, y < toY ? 1 : -1]
    let error = dx - dy
    for (let i = 0; ; i++) {
      if (keep(x, y, i)) put(x, y, color)
      if (x === toX && y === toY) break
      const twice = 2 * error
      if (twice > -dy) {
        error -= dy
        x += stepX
      }
      if (twice < dx) {
        error += dx
        y += stepY
      }
    }
  }

  // The glass: the left face is the darkest, and the top face is almost empty.
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const [px, py, down] = [x + 0.01, y + 0.01, (y - 14) / 30]
      if (inside([LEFT_UP, CENTER, BOTTOM, LEFT_DOWN], px, py)) put(x, y, colors.left[threshold(x, y) < 0.2 + 0.65 * down ? 1 : 0])
      else if (inside([CENTER, RIGHT_UP, RIGHT_DOWN, BOTTOM], px, py)) put(x, y, colors.right[threshold(x, y) < 0.05 + 0.45 * down ? 1 : 0])
      else if (inside([LEFT_UP, TOP, RIGHT_UP, CENTER], px, py) && threshold(x, y) < 0.3 * (1 - (y - 4) / 20)) put(x, y, colors.top)
    }
  }
  // The edges stop before the center, to leave room for the sign. The three edges at the back are dotted.
  const away = (x, y) => Math.max(Math.abs(x - CENTER[0]), Math.abs(y - CENTER[1])) >= 13
  for (const corner of [TOP, LEFT_DOWN, RIGHT_DOWN]) line(CENTER, corner, colors.hidden, (x, y, i) => away(x, y) && i % 2 === 0)
  for (const corner of [LEFT_UP, RIGHT_UP, BOTTOM]) line(CENTER, corner, colors.line, away)
  const outline = [TOP, RIGHT_UP, RIGHT_DOWN, BOTTOM, LEFT_DOWN, LEFT_UP]
  outline.forEach((corner, i) => line(corner, outline[(i + 1) % 6], colors.line))

  const draw = SIGNS[sign] ?? network
  draw({
    box: (x, y, width, height, color) => {
      for (let row = 0; row < height; row++) for (let column = 0; column < width; column++) put(15 + x + column, 15 + y + row, colors[color])
    },
    line: ([x, y], [toX, toY], color) => line([15 + x, 15 + y], [15 + toX, 15 + toY], colors[color]),
  })

  let content = ''
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; ) {
      const color = grid[y][x]
      let width = 1
      if (color) {
        while (x + width < GRID && grid[y][x + width] === color) width++
        content += rect(x, y, width, 1, color)
      }
      x += width
    }
  }
  return content
}

// The logo at a place in a picture. One square of the logo is `cell` wide.
export const mark = (x, y, cell, options) => `<g transform="translate(${x} ${y}) scale(${cell})">${logo(options)}</g>`
