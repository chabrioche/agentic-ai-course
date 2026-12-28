// The headers of the lessons and the labs: a scene with the two cats, and the title. The title is part of the picture.
//   npm run headers
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './design.mjs'
import { alive, BLUES, moves, place, rect } from './drawings.mjs'
import { LETTERS } from './letters.mjs'
import { CATS } from './pixels.mjs'

const [WIDTH, HEIGHT] = [1280, 620]
const [INK, SCREEN, METAL, STEEL] = ['#101a33', '#1a2643', '#2a3a5f', '#8492b0']
const [WALL, SHADE, WHITE] = ['#dfeafb', '#c9dbf6', '#ffffff']
const [YELLOW, GOLD] = ['#ffc533', '#d99a10']
const [GREEN, LEAF] = ['#78b900', '#5e9200']
const GROUND = 530 // where the cats sit

// Rectangles of one color. All positions are multiples of 10, the size of a pixel of the scene.
const boxes = (color, ...list) => `<path fill="${color}" d="${list.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join('')}"/>`
const sit = (name, x, cell, delay, y = GROUND) => place(x, y - CATS[name].length * cell, cell, alive(name, delay))

function title(text, size = 120) {
  let x = 0
  const letters = [...text].map((letter) => {
    const [width, outline] = LETTERS[letter]
    const path = outline && `<path transform="translate(${Math.round(x)} 0)" d="${outline}"/>`
    x += width - 3
    return path
  })
  return `<g fill="${INK}" shape-rendering="auto" transform="translate(40 130) scale(${size / 100})">${letters.join('')}</g>`
}

const desk = boxes(BLUES[3], [0, 520, 1280, 20]) + boxes('#083f88', [0, 540, 1280, 10]) + boxes(BLUES[4], [0, 550, 1280, 70])

// A piece of text on the belt, 70 x 60
const token = (x, color, line) => boxes(color, [x, 410, 70, 60]) + boxes(line, [x + 10, 430, 50, 10], [x + 10, 450, 30, 10])

const SCENES = {
  // Tokens enter the model, and the next token comes out. The colors are the ones of the diagrams.
  '01-what-is-an-llm/header': {
    title: 'What is an LLM?',
    label: 'Yellow pieces of text enter a blue machine that contains a neural network, and gray ones come out. A black cat and a tabby cat with a hard hat watch them.',
    css: '@keyframes belt{100%{transform:translateX(100px)}}@keyframes think{0%,100%{opacity:1}30%,80%{opacity:.5}}',
    draw() {
      const belt = 'style="animation:belt 5s steps(10) infinite"'
      const columns = [[530, [280, 340, 400]], [600, [250, 310, 370, 430]], [680, [250, 310, 370, 430]], [750, [310, 370]]]
      const links = columns.slice(1).flatMap(([x, ys], i) => columns[i][1].flatMap((from) => ys.map((to) => `M${columns[i][0]} ${from}L${x} ${to}`)))
      const neurons = columns.map(([x, ys], i) =>
        boxes(METAL, ...ys.map((y) => [x - 15, y - 15, 30, 30])) +
        `<g style="animation:think 5s steps(4) ${i * 0.5 - 5}s infinite">${boxes([YELLOW, BLUES[2], BLUES[2], BLUES[0]][i], ...ys.map((y) => [x - 15, y - 15, 30, 30]))}</g>`)
      return boxes(SHADE, [1090, 0, 190, 100], [1170, 100, 110, 90], [900, 230, 100, 100], [1000, 190, 170, 80], [160, 230, 120, 60], [220, 290, 160, 70]) +
        desk +
        boxes(METAL, [0, 470, 1280, 50]) + boxes(INK, [0, 470, 1280, 10]) +
        `<g ${belt}>${boxes(STEEL, ...Array.from({ length: 14 }, (_, i) => [i * 100 - 70, 490, 20, 10]))}</g>` +
        `<g ${belt}>${[-90, 10, 110, 210, 310, 410].map((x) => token(x, YELLOW, GOLD)).join('')}</g>` +
        `<g ${belt}>${[710, 810, 910, 1010, 1110, 1210].map((x) => token(x, '#aebbd2', STEEL)).join('')}</g>` +
        boxes(BLUES[3], [460, 200, 360, 320]) + boxes(BLUES[4], [460, 500, 360, 20], [800, 200, 20, 320]) + boxes(BLUES[2], [460, 200, 360, 10]) +
        boxes(INK, [490, 225, 300, 230]) +
        `<path d="${links.join('')}" fill="none" stroke="#4a5f92" stroke-width="3" shape-rendering="auto"/>` + neurons.join('') +
        boxes(YELLOW, [490, 470, 20, 10]) + boxes(BLUES[1], [520, 470, 20, 10], [550, 470, 20, 10]) +
        sit('dark', 60, 14, 0) + sit('helmet', 1040, 14, 2)
    },
  },
  // A small model runs on a computer that is not connected. The bar at the bottom of its screen is the context window.
  '01-what-is-an-llm/lab-header': {
    title: 'Lab: What is an LLM?',
    label: 'A computer answers a question while its network cable is unplugged. A black cat looks out of a mug next to a flask, and a tabby cat with a hard hat sits on the right.',
    css: '@keyframes write{0%{opacity:0}100%{opacity:1}}@keyframes fill{0%{transform:scaleX(.3)}70%,100%{transform:scaleX(1)}}@keyframes bubble{0%{transform:translateY(0);opacity:1}80%,100%{transform:translateY(-60px);opacity:0}}@keyframes lamp{0%,100%{opacity:1}50%{opacity:.3}}',
    draw() {
      // Each piece of the answer appears in its turn, then all stay until the end of the loop.
      const answer = [[460, 330, 70], [540, 330, 40], [590, 330, 90], [460, 360, 50], [520, 360, 80], [610, 360, 40], [460, 390, 90], [560, 390, 50]]
      const pieces = answer.map(([x, y, w], i) => `<g style="animation:turn${i} 10s step-end infinite">${boxes(i % 3 ? BLUES[2] : BLUES[1], [x, y, w, 20])}</g>`)
      this.css += answer.map((_, i) => `@keyframes turn${i}{0%{opacity:0}${10 + i * 7}%{opacity:1}}`).join('')
      return boxes(SHADE, [0, 420, 1280, 100]) +
        // The shelf
        boxes(WHITE, [1000, 280, 240, 10]) + boxes('#a9c6f5', [1000, 290, 240, 10]) +
        boxes(BLUES[4], [1020, 210, 20, 70]) + boxes(YELLOW, [1040, 220, 20, 60]) + boxes(BLUES[2], [1060, 200, 30, 80]) + boxes(BLUES[1], [1060, 220, 30, 10]) +
        boxes(WHITE, [1160, 210, 20, 30], [1150, 240, 40, 10], [1140, 250, 60, 30]) + boxes(YELLOW, [1140, 260, 60, 20]) + boxes(STEEL, [1150, 200, 40, 10]) +
        desk +
        // The flask
        boxes(STEEL, [270, 310, 60, 10]) + boxes(WHITE, [280, 320, 40, 80], [270, 400, 60, 20], [260, 420, 80, 20], [250, 440, 100, 30], [240, 470, 120, 50]) +
        boxes(BLUES[2], [260, 440, 80, 30], [250, 470, 100, 40]) + boxes(BLUES[1], [260, 440, 80, 10]) +
        [[280, 470, 0], [310, 480, 1.3], [300, 460, 2.6]].map(([x, y, late]) => `<g style="animation:bubble 4s steps(6) ${late - 4}s infinite">${boxes(WHITE, [x, y, 10, 10])}</g>`).join('') +
        // The screen
        boxes(INK, [410, 190, 380, 280]) + boxes(SCREEN, [420, 200, 360, 250]) + boxes(METAL, [560, 470, 80, 30], [510, 500, 180, 20]) +
        boxes(BLUES[3], [440, 220, 10, 10]) + boxes(YELLOW, [460, 220, 10, 10]) + boxes(BLUES[2], [480, 220, 10, 10]) +
        boxes(YELLOW, [560, 250, 200, 50]) + boxes(GOLD, [580, 260, 120, 10], [580, 280, 160, 10]) +
        pieces.join('') +
        boxes(METAL, [440, 430, 320, 10]) + `<g style="transform-origin:440px 0;animation:fill 10s steps(7) infinite">${boxes(YELLOW, [440, 430, 210, 10])}</g>` +
        // The computer and its unplugged cable
        boxes(INK, [830, 290, 130, 230]) + boxes(METAL, [840, 300, 110, 210]) + boxes(INK, [850, 310, 90, 20], [850, 340, 90, 20], [860, 390, 70, 70]) +
        boxes(BLUES[3], [870, 400, 50, 50]) + boxes(BLUES[1], [880, 410, 30, 30]) + `<g style="animation:lamp 3s step-end infinite">${boxes(GREEN, [850, 480, 20, 10])}</g>` + boxes(LEAF, [880, 480, 10, 10]) +
        boxes(INK, [960, 480, 30, 10], [980, 490, 10, 50], [980, 540, 10, 30], [900, 570, 90, 10], [900, 560, 10, 10]) + boxes(BLUES[0], [850, 560, 50, 30]) + boxes(BLUES[1], [870, 550, 30, 10]) + boxes(GOLD, [850, 565, 15, 5], [850, 575, 15, 5]) +
        sit('kitten', 40, 11, 1, 520) + sit('helmet', 1040, 14, 0)
    },
  },
  // The four habits of the lesson, on a board: a request, a check, a protection and a cost. Each one is ticked in its turn.
  '06-recommendations/header': {
    title: 'Recommendations',
    label: 'A board shows four lines with a speech bubble, a magnifier, a padlock and coins. A green tick appears on each line in turn. A black cat looks at the board, and a tabby cat stretches on the right.',
    css: '',
    draw() {
      const rows = [210, 290, 370, 450]
      const signs = [
        // A speech bubble
        (y) => boxes(YELLOW, [500, y, 60, 40], [510, y + 40, 10, 10]) + boxes(GOLD, [510, y + 10, 40, 10], [510, y + 25, 20, 5]),
        // A magnifier
        (y) => boxes(INK, [510, y, 30, 10], [500, y + 10, 10, 20], [540, y + 10, 10, 20], [510, y + 30, 30, 10], [540, y + 35, 10, 10], [550, y + 40, 10, 10]) + boxes(BLUES[0], [510, y + 10, 30, 20]),
        // A padlock
        (y) => boxes(STEEL, [515, y, 30, 10], [510, y + 5, 10, 20], [540, y + 5, 10, 20]) + boxes(BLUES[3], [500, y + 20, 60, 30]) + boxes(YELLOW, [525, y + 30, 10, 10]),
        // Coins
        (y) => boxes(YELLOW, [500, y + 40, 30, 10], [500, y + 25, 30, 10], [540, y + 40, 30, 10], [540, y + 25, 30, 10], [540, y + 10, 30, 10]) + boxes(GOLD, [500, y + 35, 30, 5], [540, y + 35, 30, 5], [540, y + 20, 30, 5]),
      ]
      const tick = (y) => boxes(WHITE, [790, y + 20, 10, 10], [800, y + 30, 10, 10], [810, y + 20, 10, 10], [820, y + 10, 10, 10])
      const lines = [[590, 150, 90], [590, 110, 130], [590, 160, 70], [590, 130, 110]]
      this.css += rows.map((_, i) => `@keyframes tick${i}{0%{opacity:0}${10 + i * 15}%,100%{opacity:1}}`).join('')
      return boxes(SHADE, [90, 220, 160, 60], [170, 180, 140, 40], [1000, 200, 200, 60], [940, 260, 120, 50]) +
        desk +
        // The board and its clip
        boxes(BLUES[4], [450, 180, 440, 340]) + boxes(BLUES[3], [450, 180, 430, 340]) + boxes(WHITE, [470, 195, 390, 325]) +
        boxes(INK, [600, 160, 130, 30]) + boxes(STEEL, [620, 170, 90, 10]) +
        boxes(SHADE, ...rows.slice(1).map((y) => [490, y - 20, 350, 5])) +
        rows.map((y, i) => signs[i](y) + boxes('#a9b5ca', [lines[i][0], y + 10, lines[i][1], 10]) + boxes(SHADE, [lines[i][0], y + 30, lines[i][2], 10]) +
          boxes(STEEL, [780, y, 60, 50]) + boxes(WHITE, [790, y + 10, 40, 30]) +
          `<g style="animation:tick${i} 10s step-end infinite">${boxes(GREEN, [780, y, 60, 50])}${tick(y)}</g>`).join('') +
        sit('dark', 130, 14, 0) + sit('stretch', 930, 14, 1)
    },
  },
}

for (const [name, scene] of Object.entries(SCENES)) {
  const content = scene.draw()
  const css = moves(content).replace('<style>', `<style>${scene.css}`)
  const picture = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${scene.title} ${scene.label}" shape-rendering="crispEdges">${css}${rect(0, 0, WIDTH, HEIGHT, WALL)}${content}${title(scene.title)}</svg>\n`
  writeFileSync(join(ROOT, 'docs/images', `${name}.svg`), picture)
  console.log(`Wrote docs/images/${name}.svg`)
}
