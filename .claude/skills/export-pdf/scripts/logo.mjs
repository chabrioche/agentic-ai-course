// The logo: a small agent that comes out of an open box. The box is not a black box: we open it and look inside.
// A lesson has a smaller box, with its own sign above it. Everything is drawn square by square, on a grid of 49 squares.
import { rect } from './gradients.mjs'

export const GRID = 49
const COLORS = {
  light: {
    left: ['#101a33', '#0b4fa8'], right: ['#0b4fa8', '#2468cc'], insideLeft: ['#8fb8f2', '#cfe1fb'], insideRight: ['#cfe1fb', '#eef4fc'],
    rim: '#101a33', edge: '#101a33', spark: '#5a8fdd', node: '#101a33', main: '#0b4fa8', wire: '#5a8fdd', hole: '#ffffff',
  },
  dark: {
    left: ['#0b4fa8', '#2468cc'], right: ['#2468cc', '#5a8fdd'], insideLeft: ['#cfe1fb', '#eef4fc'], insideRight: ['#eef4fc', '#ffffff'],
    rim: '#8fb8f2', edge: null, spark: '#8fb8f2', node: '#eef4fc', main: '#8fb8f2', wire: '#5a8fdd', hole: '#101a33',
  },
}
// Half way between two colors
const between = (a, b) => `#${[1, 3, 5].map((i) => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, '0')).join('')}`
function tinted(palette) {
  const pale = between(palette[8], '#ffffff')
  return {
    left: [palette[4], palette[5]], right: [palette[5], palette[6]], insideLeft: [palette[8], pale], insideRight: [pale, '#ffffff'],
    rim: palette[7], edge: null, spark: palette[7], node: pale, main: palette[7], wire: palette[6], hole: palette[0],
  }
}
// An ordered pattern: a face becomes lighter when more of its squares pass the threshold.
const PATTERN = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
const threshold = (x, y) => (PATTERN[y & 3][x & 3] + 0.5) / 16

function inside(corners, x, y) {
  let found = false
  for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
    const [ax, ay] = corners[i]
    const [bx, by] = corners[j]
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) found = !found
  }
  return found
}

// A drawing fits in a square of 19 by 19. It is made with `box(x, y, width, height, color)` and `line(from, to, color)`.
// The colors are 'node' (the strongest), 'main' (blue), 'wire' (the quietest) and 'hole' (the color of the page).
const agent = ({ box }) => {
  box(9, 0, 1, 3, 'wire')
  box(8, 0, 3, 2, 'main')
  box(3, 3, 13, 11, 'node')
  box(6, 6, 2, 3, 'hole')
  box(11, 6, 2, 3, 'hole')
  box(1, 7, 2, 4, 'main')
  box(16, 7, 2, 4, 'main')
  box(5, 14, 9, 8, 'main')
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
  // The front page of a newspaper: a title, a picture and lines of text
  news: ({ box }) => {
    box(0, 2, 19, 1, 'node')
    box(0, 16, 19, 1, 'node')
    box(0, 2, 1, 15, 'node')
    box(18, 2, 1, 15, 'node')
    box(3, 5, 13, 2, 'node')
    box(3, 9, 6, 5, 'main')
    for (const y of [9, 11, 13]) box(11, y, 5, 1, 'wire')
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

// The agent goes down into the box, stays hidden for a moment, comes out and moves a little. Each step lasts 0.12 second.
const HIDDEN = 22
const STEPS = [
  ...Array(12).fill(0), ...Array(4).fill(-1), ...Array(12).fill(0), ...Array(4).fill(-1), ...Array(12).fill(0),
  2, 5, 8, 11, 14, 17, 20, ...Array(8).fill(HIDDEN), 20, 18, 16, 14, 12, 10, 8, 6, 4, 2, 1,
]
const MOVE = `<style>@keyframes agent{${STEPS.map((y, i) => `${((100 * i) / STEPS.length).toFixed(2)}%{transform:translateY(${y}px)}`).join('')}}.agent{animation:agent ${(STEPS.length * 0.12).toFixed(2)}s step-end infinite}@media (prefers-reduced-motion:reduce){.agent{animation:none}}</style>`

function squares(grid) {
  let content = ''
  for (let y = 0; y < grid.length; y++) {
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

// The squares of the logo. `dark` is for a dark background. `sign` is the number of a lesson, or nothing for the agent.
// The agent moves, unless `still` is true. One picture can contain only one moving logo.
// `palette` gives the logo the colors of a lesson, on a dark background: see PALETTES in gradients.mjs.
export function logo({ dark = false, sign, still = false, palette } = {}) {
  const colors = palette ? tinted(palette) : COLORS[dark ? 'dark' : 'light']
  const drawing = SIGNS[sign]
  // The box of a lesson is smaller, to leave room for the sign above it.
  const [half, top, height, center] = drawing ? [12, 22, 12, 24] : [14, 20, 12, 24]
  const [peak, rightUp, leftUp, middle] = [[center, top], [center + half, top + half / 2], [center - half, top + half / 2], [center, top + half]]
  const [rightDown, leftDown, bottom] = [[center + half, top + half / 2 + height], [center - half, top + half / 2 + height], [center, top + half + height]]
  // What is at the back, the drawing, and what is at the front: the drawing passes between the two.
  const layer = () => Array.from({ length: GRID + 24 }, () => Array(GRID).fill(null))
  const [back, figure, front] = [layer(), layer(), layer()]
  const put = (grid, x, y, color) => {
    if (color && x >= 0 && y >= 0 && x < GRID && y < grid.length) grid[y][x] = color
  }
  const line = (grid, [x, y], [toX, toY], color) => {
    const [dx, dy, stepX, stepY] = [Math.abs(toX - x), Math.abs(toY - y), x < toX ? 1 : -1, y < toY ? 1 : -1]
    let error = dx - dy
    for (;;) {
      put(grid, x, y, color)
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

  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const [px, py, level] = [x + 0.01, y + 0.01, threshold(x, y)]
      const down = (y - leftUp[1]) / (height + half / 2)
      if (inside([leftUp, middle, bottom, leftDown], px, py)) put(front, x, y, colors.left[level < 0.1 + 0.5 * down ? 1 : 0])
      else if (inside([middle, rightUp, rightDown, bottom], px, py)) put(front, x, y, colors.right[level < 0.15 + (0.5 * (x - center)) / half ? 1 : 0])
      else if (inside([leftUp, peak, rightUp, middle], px, py)) {
        const deep = (y - top) / half
        put(back, x, y, x < center ? colors.insideLeft[level < 0.2 + 0.6 * deep ? 1 : 0] : colors.insideRight[level < 0.3 + 0.6 * deep ? 1 : 0])
      }
    }
  }
  // The rim of the opening is two squares thick at the back.
  line(back, leftUp, peak, colors.rim)
  line(back, peak, rightUp, colors.rim)
  line(back, [leftUp[0] + 2, leftUp[1]], [center, top + 1], colors.rim)
  line(back, [center, top + 1], [rightUp[0] - 2, rightUp[1]], colors.rim)
  line(front, rightUp, middle, colors.rim)
  line(front, middle, leftUp, colors.rim)
  if (colors.edge) for (const [from, to] of [[leftUp, leftDown], [leftDown, bottom], [bottom, rightDown], [rightDown, rightUp]]) line(front, from, to, colors.edge)
  line(front, middle, bottom, colors.edge ?? colors.rim)

  // The agent stands inside the box. A sign floats above it.
  const [left, high] = [15, drawing ? 1 : 11]
  ;(drawing ?? agent)({
    box: (x, y, width, tall, color) => {
      for (let row = 0; row < tall; row++) for (let column = 0; column < width; column++) put(figure, left + x + column, high + y + row, colors[color])
    },
    line: ([x, y], [toX, toY], color) => line(figure, [left + x, high + y], [left + toX, high + toY], colors[color]),
  })
  if (drawing) {
    // A few squares rise from the box to the sign.
    for (let y = 22; y < top + half / 2 - 2; y += 2) for (let x = center - 8; x <= center + 8; x += 2) if (!back[y][x] && threshold(x / 2, y / 2) < 0.3) put(back, x, y, colors.spark)
    return squares(back) + squares(figure) + squares(front.slice(0, GRID))
  }

  // Only the part of the agent above the front rim is visible: one rectangle per column.
  let opening = ''
  for (let x = 0; x < GRID; x++) opening += rect(x, -GRID, 1, GRID + Math.ceil(top + half - Math.abs(x - center) / 2) - 1, '#000')
  const moving = `<g clip-path="url(#opening)"><g${still ? '' : ' class="agent"'}>${squares(figure)}</g></g>`
  return `${still ? '' : MOVE}<clipPath id="opening">${opening}</clipPath>` + squares(back) + moving + squares(front.slice(0, GRID))
}

// The logo at a place in a picture. One square of the logo is `cell` wide.
export const mark = (x, y, cell, options) => `<g transform="translate(${x} ${y}) scale(${cell})">${logo(options)}</g>`
