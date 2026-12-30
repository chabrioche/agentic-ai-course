// The logo: a small neural network, drawn square by square. Each lesson has its own sign, drawn in the same way.
// A sign fits in a square of 19 by 19, with an empty square around it: the grid is 21 wide.
import { rect } from './gradients.mjs'

export const GRID = 21
const COLORS = {
  light: { node: '#101a33', main: '#0b4fa8', wire: '#5a8fdd' },
  dark: { node: '#eef4fc', main: '#8fb8f2', wire: '#2f74d6' },
}

// A sign is drawn with `box(x, y, width, height, color)` and `line(from, to, color)`, where x and y go from 0 to 18.
// The colors are 'node' (the strongest), 'main' (blue) and 'wire' (the quietest).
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
    if (x >= 0 && y >= 0 && x < 19 && y < 19) grid[y + 1][x + 1] = colors[color]
  }
  const draw = SIGNS[sign] ?? network
  draw({
    box: (x, y, width, height, color) => {
      for (let row = 0; row < height; row++) for (let column = 0; column < width; column++) put(x + column, y + row, color)
    },
    line: ([x, y], [toX, toY], color) => {
      const [dx, dy, stepX, stepY] = [Math.abs(toX - x), Math.abs(toY - y), x < toX ? 1 : -1, y < toY ? 1 : -1]
      let error = dx - dy
      for (;;) {
        put(x, y, color)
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
    },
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
