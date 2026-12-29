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
  // Three generations of AI on one desk: a chess program, a machine that sorts the mail, and a network of neurons.
  '01-0-what-is-ai/header': {
    title: 'What is AI?',
    label: 'Three machines stand on a desk, from the oldest to the newest. The first one shows a chessboard, the second one sorts yellow and gray letters, and the third one shows a neural network. A black cat and a tabby cat with a hard hat watch them.',
    css: '@keyframes think{0%,100%{opacity:1}50%{opacity:.4}}@keyframes move{0%,40%{transform:translate(0,0)}50%,90%{transform:translate(40px,-40px)}}@keyframes left{0%{transform:translate(0,0)}100%{transform:translate(0,120px)}}',
    draw() {
      const machine = (x, y, w, color, edge) => boxes(color, [x, y, w, 520 - y]) + boxes(edge, [x + w - 20, y, 20, 520 - y], [x, 500, w, 20]) + boxes(INK, [x + 20, y + 20, w - 50, 180])
      const board = Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]).filter(([a, b]) => (a + b) % 2).map(([a, b]) => [330 + a * 40, 330 + b * 40, 40, 40])
      const letter = (x, y, color, line, late) => `<g style="animation:left 4s steps(12) ${-late}s infinite">${boxes(color, [x, y, 50, 30])}${boxes(line, [x + 10, y + 10, 30, 5])}</g>`
      const columns = [[820, [270, 330]], [870, [250, 300, 350]], [930, [250, 300, 350]], [980, [300]]]
      const links = columns.slice(1).flatMap(([x, ys], i) => columns[i][1].flatMap((from) => ys.map((to) => `M${columns[i][0]} ${from}L${x} ${to}`)))
      const neurons = columns.map(([x, ys], i) => `<g style="animation:think 4s steps(4) ${i * 0.5 - 4}s infinite">${boxes([YELLOW, BLUES[1], BLUES[1], WHITE][i], ...ys.map((y) => [x - 10, y - 10, 20, 20]))}</g>`)
      return boxes(SHADE, [1090, 0, 190, 100], [1170, 100, 110, 90], [60, 200, 140, 60], [120, 260, 130, 60], [560, 190, 120, 50]) +
        // The rules: a chessboard
        machine(300, 300, 230, STEEL, METAL) + boxes('#a9c6f5', [330, 330, 160, 160]) + boxes(BLUES[3], ...board) +
        boxes(WHITE, [380, 340, 20, 20], [370, 360, 40, 10]) + `<g style="animation:move 8s step-end infinite">${boxes(YELLOW, [380, 420, 20, 20], [370, 440, 40, 10])}</g>` +
        // The examples: letters that fall into two boxes
        machine(550, 250, 210, BLUES[2], BLUES[3]) + letter(585, 275, YELLOW, GOLD, 0) + letter(655, 275, '#aebbd2', STEEL, 2) +
        boxes(YELLOW, [580, 440, 60, 10]) + boxes('#aebbd2', [650, 440, 60, 10]) + boxes(METAL, [580, 460, 60, 30], [650, 460, 60, 30]) +
        // The network
        machine(780, 200, 250, BLUES[3], BLUES[4]) + `<path d="${links.join('')}" fill="none" stroke="#4a5f92" stroke-width="3" shape-rendering="auto"/>` + neurons.join('') +
        boxes(YELLOW, [800, 430, 20, 10]) + boxes(BLUES[1], [830, 430, 20, 10], [860, 430, 20, 10]) +
        desk + sit('dark', 70, 14, 0) + sit('helmet', 1060, 13, 2)
    },
  },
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
  // The model is inspected: its window fills with text, its needles move, and a magnifier passes over it.
  '02-characteristics-of-an-llm/header': {
    title: 'How do you characterize an LLM?',
    size: 73,
    label: 'A blue machine is inspected on a bench. A document, an image and a sound enter on the left. Its screen fills with yellow lines up to a limit, a magnifier passes over it, and four gauges on the right show different levels. A black cat and a tabby cat with a hard hat watch it.',
    css: '@keyframes fill{0%{opacity:0}100%{opacity:1}}@keyframes look{0%,100%{transform:translate(0,0)}30%{transform:translate(110px,-30px)}65%{transform:translate(70px,60px)}}@keyframes level{0%,100%{transform:translateX(0)}50%{transform:translateX(-20px)}}@keyframes enter{0%{opacity:.35}25%,100%{opacity:1}}',
    draw() {
      // The lines of the screen appear one after another, then all stay until the end of the loop.
      const lines = [[YELLOW, 200], [YELLOW, 150], ['#aebbd2', 220], ['#aebbd2', 180], ['#aebbd2', 210], ['#aebbd2', 120]]
      const text = lines.map(([color, w], i) => `<g style="animation:line${i} 12s step-end infinite">${boxes(color, [510, 240 + i * 30, w, 20])}</g>`)
      this.css += lines.map((_, i) => `@keyframes line${i}{0%{opacity:${i ? 0 : 1}}${i * 12}%{opacity:1}}`).join('')
      const card = (y, turn, sign) => `<g style="animation:enter 6s step-end ${turn * 1.5 - 6}s infinite">${boxes(YELLOW, [320, y, 70, 60])}${sign}</g>` + boxes(METAL, [390, y + 25, 90, 10])
      const gauge = (y, w, color, turn) => boxes(INK, [850, y, 150, 30]) + boxes(METAL, [860, y + 10, 130, 10]) + boxes(color, [860, y + 10, w, 10]) +
        `<g style="animation:level 5s steps(2) ${-turn}s infinite">${boxes(WHITE, [860 + w - 10, y, 10, 30])}</g>`
      return boxes(SHADE, [0, 200, 180, 60], [60, 260, 180, 50], [1090, 160, 190, 80], [1040, 240, 150, 50]) +
        desk +
        // What the model reads: a document, an image and a sound
        card(210, 0, boxes(GOLD, [335, 225, 40, 5], [335, 235, 40, 5], [335, 245, 25, 5])) +
        card(290, 1, boxes(BLUES[2], [330, 300, 50, 40]) + boxes(WHITE, [340, 305, 10, 10]) + boxes(LEAF, [330, 330, 50, 10], [350, 320, 20, 10])) +
        card(370, 2, boxes(GOLD, [335, 395, 5, 10], [345, 385, 5, 30], [355, 390, 5, 20], [365, 380, 5, 40], [375, 395, 5, 10])) +
        // The machine and its window, with the limit in white
        boxes(BLUES[3], [470, 190, 360, 330]) + boxes(BLUES[4], [470, 500, 360, 20], [810, 190, 20, 330]) + boxes(BLUES[2], [470, 190, 360, 10]) +
        boxes(INK, [490, 215, 300, 235]) + boxes(SCREEN, [500, 225, 280, 215]) + text.join('') +
        boxes(WHITE, ...[0, 1, 2, 3, 4, 5, 6].map((i) => [500 + i * 40, 430, 20, 5])) +
        boxes(YELLOW, [490, 470, 20, 10]) + boxes(BLUES[1], [520, 470, 20, 10], [550, 470, 20, 10]) +
        // The gauges
        boxes(STEEL, [830, 240, 20, 10], [830, 400, 20, 10]) + boxes(METAL, [840, 210, 170, 230]) + boxes(METAL, [900, 440, 50, 70], [870, 510, 110, 10]) +
        gauge(225, 110, YELLOW, 0) + gauge(280, 60, BLUES[1], 1) + gauge(335, 90, GREEN, 2) + gauge(390, 40, BLUES[2], 3) +
        // The magnifier
        `<g style="animation:look 10s steps(20) infinite">${boxes(BLUES[0], [560, 260, 60, 10], [540, 270, 20, 10], [620, 270, 20, 10], [530, 280, 10, 20], [640, 280, 10, 20], [520, 300, 10, 60], [650, 300, 10, 60], [530, 360, 10, 20], [640, 360, 10, 20], [540, 380, 20, 10], [620, 380, 20, 10], [560, 390, 60, 10])}<g opacity=".35">${boxes('#cce2ff', [560, 270, 60, 10], [540, 280, 100, 20], [530, 300, 120, 60], [540, 360, 100, 20], [560, 380, 60, 10])}</g>${boxes(WHITE, [550, 290, 20, 10], [540, 300, 10, 20])}${boxes(STEEL, [640, 380, 20, 20], [650, 390, 20, 20])}${boxes(GOLD, [660, 400, 20, 20], [670, 410, 20, 20], [680, 420, 20, 20], [690, 430, 20, 20])}</g>` +
        sit('dark', 60, 14, 0) + sit('helmet', 1050, 14, 2)
    },
  },
  // The model of the computer reads the file on the board. The line that gives the answer is yellow.
  '02-characteristics-of-an-llm/lab-header': {
    title: 'Lab: How do you characterize an LLM?',
    size: 63,
    label: 'A computer reads a page on a board. One line of the page is highlighted in yellow. A black cat looks out of a mug, and a tabby cat with a hard hat sits on the right.',
    css: '@keyframes scan{0%,100%{transform:translateY(0)}50%{transform:translateY(200px)}}',
    draw() {
      const line = (y, width) => boxes('#aebbd2', [650, y, width, 10])
      const chip = (x, y) => boxes(BLUES[3], [x, y, 60, 60]) + boxes(BLUES[1], [x + 20, y + 20, 20, 20]) +
        boxes(BLUES[2], ...[10, 30].flatMap((at) => [[x + at + 5, y - 10, 10, 10], [x + at + 5, y + 60, 10, 10], [x - 10, y + at + 5, 10, 10], [x + 60, y + at + 5, 10, 10]]))
      return boxes(SHADE, [0, 220, 200, 60], [80, 280, 160, 50], [1080, 190, 200, 80], [1020, 270, 140, 40]) +
        desk +
        // The page on its board
        boxes(METAL, [610, 180, 260, 300], [650, 480, 20, 40], [810, 480, 20, 40]) + boxes(WHITE, [620, 190, 240, 280]) +
        boxes(INK, [650, 215, 120, 20]) + line(260, 180) + line(285, 140) + boxes(YELLOW, [640, 310, 200, 30]) + boxes(INK, [650, 320, 160, 10]) +
        line(355, 180) + line(380, 120) + line(405, 170) + line(430, 90) +
        `<g opacity=".7" style="animation:scan 8s steps(20) infinite">${boxes(YELLOW, [610, 230, 260, 5])}</g>` +
        // The computer
        boxes(STEEL, [530, 330, 80, 5]) + boxes(INK, [330, 230, 210, 290]) + boxes(METAL, [340, 240, 190, 270]) + chip(405, 275) + boxes(INK, [350, 370, 170, 10], [350, 390, 170, 10]) + boxes(GREEN, [370, 440, 30, 20]) +
        sit('kitten', 40, 11, 1, 520) + sit('helmet', 1050, 14, 0)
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
  // The loop of an agent: parcels go round from the model to a tool, then to the result. The flag is the goal.
  '03-what-is-an-agent/header': {
    title: 'What is an agent?',
    label: 'A tabby cat with a hard hat sits inside a belt that goes round. Parcels pass a blue machine, a document and a tool. A black cat looks out of a mug on the left, and a yellow flag stands on the right.',
    css: '@keyframes round{0%{transform:translate(340px,560px)}28%{transform:translate(340px,190px)}72%{transform:translate(890px,190px)}100%{transform:translate(890px,560px)}}@keyframes think{0%,100%{opacity:1}50%{opacity:.4}}@keyframes wave{50%{transform:translateY(10px)}}',
    draw() {
      const parcel = (color, line, late, x, y) =>
        `<g transform="translate(${x} ${y})" style="animation:round 12s steps(24) ${-late}s infinite">${boxes(color, [0, 0, 50, 50])}${boxes(line, [10, 10, 30, 10], [10, 30, 20, 10])}</g>`
      const plate = (x, y) => boxes(BLUES[4], [x, y, 130, 130]) + boxes(BLUES[3], [x, y, 120, 120]) + boxes(BLUES[2], [x, y, 120, 10])
      const nodes = [[320, 330], [320, 370], [360, 310], [360, 350], [360, 390], [400, 350]]
      return boxes(SHADE, [1090, 0, 190, 100], [1170, 100, 110, 90], [1000, 190, 170, 80], [90, 200, 120, 60], [150, 260, 120, 70]) +
        // The belt
        boxes(METAL, [350, 200, 580, 30], [350, 200, 30, 330], [900, 200, 30, 330]) + boxes(INK, [350, 200, 580, 10], [350, 200, 10, 330], [920, 200, 10, 330]) +
        boxes(STEEL, ...[420, 500, 780, 860].map((x) => [x, 215, 20, 10]), ...[250, 450, 490].flatMap((y) => [[365, y, 10, 20], [905, y, 10, 20]])) +
        parcel(YELLOW, GOLD, 0, 430, 190) + parcel('#aebbd2', STEEL, 4, 800, 190) + parcel(BLUES[1], BLUES[3], 8, 340, 460) +
        // The model, the document and the tool, in front of the belt
        plate(300, 290) + boxes(INK, [310, 305, 100, 95]) + nodes.map(([x, y], i) => `<g style="animation:think 3s steps(4) ${i * 0.5 - 3}s infinite">${boxes(i < 2 ? YELLOW : BLUES[1], [x, y, 10, 10])}</g>`).join('') +
        boxes('#a9c6f5', [600, 170, 90, 100]) + boxes(WHITE, [590, 160, 90, 100]) + boxes(BLUES[2], [600, 180, 70, 10], [600, 200, 50, 10], [600, 220, 70, 10], [600, 240, 30, 10]) +
        plate(850, 290) + boxes(WHITE, [880, 310, 10, 30], [910, 310, 10, 30], [880, 340, 40, 10], [890, 350, 20, 40]) +
        // The goal
        boxes(STEEL, [1120, 300, 10, 220]) + boxes(INK, [1090, 510, 70, 10]) +
        `<g style="animation:wave 3s steps(1) infinite">${boxes(YELLOW, [1130, 300, 50, 70], [1180, 310, 50, 70])}${boxes(GOLD, [1130, 360, 50, 10], [1180, 370, 50, 10])}</g>` +
        desk + sit('kitten', 40, 11, 1, 520) + sit('helmet', 540, 15, 0)
    },
  },
  // An agent asks before it changes a file: the document waits at the barrier, and the black cat opens it.
  '03-what-is-an-agent/lab-header': {
    title: 'Lab: What is an agent?',
    label: 'A document with one yellow line waits in front of a striped barrier. A black cat sits in a booth and opens the barrier. A folder stands on the other side, next to a tabby cat with a hard hat.',
    css: '@keyframes lift{0%,45%{transform:rotate(0deg)}60%,90%{transform:rotate(-60deg)}100%{transform:rotate(0deg)}}@keyframes ask{0%,45%{opacity:1}50%,95%{opacity:0}100%{opacity:1}}',
    draw() {
      const stripes = Array.from({ length: 8 }, (_, i) => boxes(i % 2 ? WHITE : YELLOW, [530 + i * 40, 380, 40, 30]))
      return boxes(SHADE, [1090, 0, 190, 100], [1170, 100, 110, 90], [560, 200, 120, 60], [620, 260, 150, 60]) +
        // The document, with the line that changes
        boxes('#a9c6f5', [100, 240, 200, 280]) + boxes(WHITE, [80, 220, 200, 300]) +
        boxes(BLUES[2], [110, 260, 90, 10], [110, 300, 140, 10], [110, 420, 140, 10], [110, 460, 110, 10]) + boxes(YELLOW, [100, 340, 160, 50]) + boxes(INK, [110, 360, 120, 10]) +
        // The booth
        boxes(BLUES[4], [340, 200, 200, 20]) + boxes(BLUES[3], [350, 220, 180, 300]) + boxes('#a9c6f5', [370, 240, 140, 160]) + boxes(BLUES[4], [360, 400, 160, 20]) +
        sit('kitten', 385, 10, 1, 400) + boxes(BLUES[2], [380, 440, 120, 60]) +
        // The barrier
        boxes(METAL, [530, 370, 50, 150]) + boxes(INK, [530, 370, 50, 10]) + `<g style="animation:ask 10s step-end infinite">${boxes(YELLOW, [540, 340, 30, 30])}</g>` +
        `<g style="transform-origin:550px 395px;animation:lift 10s steps(6) infinite">${stripes.join('')}</g>` + boxes(STEEL, [540, 385, 20, 20]) +
        // The folder
        boxes(GOLD, [890, 400, 60, 20], [890, 420, 170, 100]) + boxes(WHITE, [900, 410, 130, 60]) + boxes(YELLOW, [890, 440, 170, 80]) +
        desk + sit('helmet', 1080, 12, 2)
    },
  },
  // One skill among many: a card comes out of its drawer when the task needs it. The other drawers stay closed.
  '04-what-is-a-skill/header': {
    title: 'What is a skill?',
    label: 'A large cabinet has a label on each drawer. One drawer is open, and a yellow instruction card comes out of it. A black cat sits next to the cabinet, and a tabby cat with a hard hat sits next to a board where the steps of the card are checked one after the other.',
    css: '@keyframes card{0%{transform:translateY(70px)}20%,100%{transform:translateY(0)}}',
    draw() {
      const drawer = (x, y, color) => boxes(BLUES[4], [x, y, 110, 80]) + boxes(color, [x, y, 100, 70]) + boxes(WHITE, [x + 20, y + 15, 60, 20]) + boxes(STEEL, [x + 30, y + 20, 30, 10]) + boxes(YELLOW, [x + 40, y + 45, 20, 10])
      const drawers = [0, 1, 2, 3].flatMap((column) => [0, 1, 2].map((row) => [column, row])).filter(([column, row]) => column !== 2 || row !== 1)
      // The steps of the card are checked in their turn, then all stay until the end of the loop.
      const lines = [260, 300, 340, 380]
      this.css += lines.map((_, i) => `@keyframes step${i}{0%{opacity:0}${30 + i * 15}%{opacity:1}}`).join('')
      return boxes(SHADE, [900, 60, 220, 50], [960, 40, 90, 20], [40, 230, 130, 50], [70, 210, 60, 20]) + desk +
        // The cabinet and its drawers
        boxes(INK, [250, 220, 500, 300]) + boxes(BLUES[3], [260, 230, 480, 280]) +
        drawers.map(([column, row]) => drawer(270 + column * 120, 240 + row * 90, BLUES[(column + row) % 2 ? 1 : 2])).join('') +
        // The open drawer: a dark opening, the card, then the front of the drawer
        boxes(INK, [510, 330, 110, 80]) +
        `<g style="animation:card 8s steps(7) infinite">${boxes(YELLOW, [520, 270, 90, 100]) + boxes(GOLD, [530, 285, 50, 10], [530, 305, 70, 10], [530, 325, 60, 10])}</g>` +
        boxes(BLUES[4], [500, 370, 130, 80]) + boxes(WHITE, [500, 360, 130, 80]) + boxes('#a9c6f5', [500, 430, 130, 10]) + boxes(BLUES[1], [530, 375, 70, 20]) + boxes(YELLOW, [550, 410, 30, 10]) +
        // The board where the card is used, step after step
        boxes(METAL, [790, 420, 20, 100], [970, 420, 20, 100]) + boxes(INK, [770, 200, 240, 240]) + boxes(YELLOW, [780, 210, 220, 220]) + boxes(GOLD, [780, 420, 220, 10], [800, 225, 120, 15]) +
        lines.map((y) => boxes(WHITE, [800, y, 30, 30]) + boxes(GOLD, [850, y + 10, y % 80 ? 120 : 90, 10])).join('') +
        lines.map((y, i) => `<g style="animation:step${i} 8s step-end infinite">${boxes(LEAF, [800, y, 30, 30]) + boxes(WHITE, [805, y + 15, 5, 5], [810, y + 20, 5, 5], [815, y + 15, 5, 5], [820, y + 10, 5, 5])}</g>`).join('') +
        sit('dark', 40, 13, 0) + sit('helmet', 1040, 14, 2)
    },
  },
  // The same method twice: two pages of notes in disorder become two minutes with the same three parts.
  '04-what-is-a-skill/lab-header': {
    title: 'Lab: What is a skill?',
    label: 'Two pages of notes in disorder lie on the left. A yellow instruction card is pinned above a printer, and the printer gives two documents with the same three parts. A black cat looks out of a mug, and a tabby cat with a hard hat sits on the right.',
    css: '@keyframes lamp{0%,100%{opacity:1}50%{opacity:.3}}',
    draw() {
      // The two documents come out one after the other, then stay until the end of the loop.
      this.css += [20, 50].map((start, i) => `@keyframes print${i}{0%{opacity:0}${start}%{opacity:1}}`).join('')
      const notes = (x, y, lines) => boxes(STEEL, [x + 10, y + 10, 110, 150]) + boxes(WHITE, [x, y, 110, 150]) + lines.map(([dx, dy, w, color]) => boxes(color, [x + dx, y + dy, w, 10])).join('')
      const minutes = (x, i) =>
        `<g style="animation:print${i} 10s step-end infinite">${boxes(STEEL, [x + 10, 330, 120, 190]) + boxes(WHITE, [x, 320, 120, 200]) +
          [[340, BLUES[2], 80, 50], [400, GOLD, 70, 80], [460, LEAF, 60, 40]].map(([y, color, a, b]) => boxes(color, [x + 10, y, 40, 10]) + boxes(STEEL, [x + 10, y + 20, a, 5], [x + 10, y + 30, b, 5])).join('')}</g>`
      return boxes(SHADE, [1130, 60, 150, 50], [1170, 40, 70, 20], [180, 230, 130, 50], [210, 210, 60, 20]) + desk +
        // The notes, without order
        notes(260, 370, [[10, 20, 60, BLUES[2]], [40, 50, 50, GOLD], [20, 80, 80, STEEL], [60, 110, 40, LEAF]]) +
        notes(350, 350, [[50, 20, 40, LEAF], [10, 40, 70, STEEL], [30, 80, 60, BLUES[2]], [10, 120, 50, GOLD]]) +
        // The card of the skill, above the printer
        boxes(INK, [510, 190, 180, 150]) + boxes(YELLOW, [520, 200, 160, 130]) + boxes(GOLD, [540, 215, 80, 15]) +
        [250, 275, 300].map((y) => boxes(WHITE, [540, y, 15, 15]) + boxes(GOLD, [565, y + 5, 90, 5])).join('') +
        // The printer
        boxes(INK, [490, 340, 220, 180]) + boxes(BLUES[3], [500, 350, 200, 160]) + boxes(BLUES[2], [500, 350, 200, 20]) + boxes(INK, [530, 430, 140, 30]) + boxes(WHITE, [545, 440, 110, 20]) +
        `<g style="animation:lamp 3s step-end infinite">${boxes(GREEN, [660, 390, 20, 10])}</g>` + boxes(LEAF, [630, 390, 20, 10]) +
        minutes(750, 0) + minutes(890, 1) +
        sit('kitten', 40, 11, 1, 520) + sit('helmet', 1050, 13, 0)
    },
  },
  // The model alone is a box. The frame around it holds the parts of the harness: rules, tools, permissions and checks.
  '05-what-is-a-harness/header': {
    title: 'What is a harness?',
    label: 'A blue machine stands inside a metal frame. The frame holds a sheet of rules, a box of tools, a padlock and a check mark, linked to the machine by wires. A black cat and a tabby cat with a hard hat stand on each side.',
    css: '@keyframes light{0%{opacity:1}25%,100%{opacity:0}}@keyframes think{0%,100%{opacity:1}30%,80%{opacity:.5}}',
    draw() {
      // The parts light up one after the other: rules, tools, permission, check
      const lit = (turn, content) => `<g opacity="0" style="animation:light 8s step-end ${turn * 2 - 8}s infinite">${content}</g>`
      const part = (x, y, turn, content) =>
        boxes(INK, [x, y, 130, 110]) + boxes(BLUES[0], [x + 10, y + 10, 110, 90]) + content +
        lit(turn, boxes(YELLOW, [x, y, 130, 10], [x, y + 100, 130, 10], [x, y, 10, 110], [x + 120, y, 10, 110]))
      const link = (x, y, turn) =>
        boxes(STEEL, [x, y, 60, 10]) + lit(turn, boxes(YELLOW, [x, y, 60, 10]))
      const neurons = [[590, 290], [590, 340], [630, 270], [630, 310], [630, 350], [670, 310]]
      return boxes(SHADE, [40, 210, 160, 80], [120, 180, 120, 60], [1040, 170, 200, 70], [1100, 230, 140, 70]) + desk +
        // The frame
        boxes(METAL, [330, 180, 620, 20], [330, 200, 20, 320], [930, 200, 20, 320], [310, 500, 660, 20]) +
        boxes(STEEL, [330, 180, 620, 10], [330, 340, 180, 10], [770, 340, 180, 10], [330, 490, 180, 10], [770, 490, 180, 10]) +
        boxes(YELLOW, [330, 180, 20, 10], [930, 180, 20, 10]) + boxes(METAL, [630, 200, 20, 50]) +
        // The model
        boxes(METAL, [590, 450, 100, 50], [570, 480, 140, 20]) +
        boxes(BLUES[3], [570, 240, 140, 210]) + boxes(BLUES[2], [570, 240, 140, 10]) + boxes(BLUES[4], [700, 250, 10, 200], [570, 440, 140, 10]) +
        boxes(INK, [580, 260, 120, 120]) +
        neurons.map(([x, y], i) => boxes(METAL, [x, y, 20, 20]) + `<g style="animation:think 4s steps(4) ${(i % 3) - 4}s infinite">${boxes(i < 2 ? YELLOW : i < 5 ? BLUES[2] : BLUES[0], [x, y, 20, 20])}</g>`).join('') +
        boxes(YELLOW, [590, 410, 20, 10]) + boxes(BLUES[1], [620, 410, 20, 10], [650, 410, 20, 10]) +
        // The links between the model and the parts
        link(510, 280, 0) + link(510, 430, 1) + link(710, 280, 2) + link(710, 430, 3) +
        // The rules
        part(380, 230, 0, boxes(WHITE, [410, 250, 70, 70]) + boxes(BLUES[3], [410, 250, 70, 10]) + boxes(STEEL, [420, 270, 50, 10], [420, 290, 30, 10])) +
        // The box of tools
        part(380, 380, 1, boxes(METAL, [430, 400, 30, 10], [420, 410, 10, 10], [460, 410, 10, 10]) + boxes(GOLD, [400, 420, 90, 40]) + boxes(YELLOW, [400, 420, 90, 10]) + boxes(INK, [440, 430, 10, 10])) +
        // The padlock
        part(770, 230, 2, boxes(METAL, [820, 250, 30, 10], [810, 260, 10, 20], [850, 260, 10, 20]) + boxes(BLUES[4], [800, 280, 70, 40]) + boxes(YELLOW, [830, 290, 10, 20])) +
        // The check mark
        part(770, 380, 3, boxes(LEAF, [800, 430, 20, 10], [810, 440, 20, 10], [820, 450, 20, 10], [830, 440, 20, 10], [840, 430, 20, 10], [850, 420, 20, 10], [860, 410, 20, 10])) +
        sit('dark', 70, 14, 1) + sit('helmet', 1040, 14, 0)
    },
  },
  // The four habits of the lesson, on a board: a request, a check, a protection and a cost. Each one is ticked in its turn.
  '05-what-is-a-harness/lab-header': {
    title: 'Lab: What is a harness?',
    size: 110,
    label: 'A blue machine writes a letter. The letter goes through a gate on a moving belt, comes back once for a correction, then reaches a tray. A black cat sits beside a closed safe, and a tabby cat with a hard hat watches the tray.',
    css: '@keyframes letter{0%,12%{transform:translateX(0)}24%,40%{transform:translateX(150px)}52%,64%{transform:translateX(0)}76%,86%{transform:translateX(150px)}98%,100%{transform:translateX(330px)}}@keyframes wrong{0%{opacity:1}58%,100%{opacity:0}}@keyframes stop{0%{opacity:0}24%{opacity:1}42%,100%{opacity:0}}@keyframes pass{0%{opacity:0}76%,100%{opacity:1}}@keyframes think{0%,100%{opacity:1}30%,80%{opacity:.5}}',
    draw() {
      const loop = (name, content, steps = 'step-end') => `<g style="animation:${name} 12s ${steps} infinite">${content}</g>`
      const check = (x, y) => boxes(LEAF, [x, y + 20, 10, 10], [x + 10, y + 30, 10, 10], [x + 20, y + 20, 10, 10], [x + 30, y + 10, 10, 10], [x + 40, y, 10, 10])
      const neurons = [[360, 310], [360, 350], [400, 290], [400, 330], [400, 370], [440, 330]]
      return boxes(SHADE, [40, 200, 180, 70], [150, 170, 110, 60], [1020, 180, 210, 70], [1090, 240, 130, 60]) + desk +
        // The belt
        boxes(INK, [300, 460, 700, 50]) + boxes(METAL, [300, 460, 700, 10]) + boxes(STEEL, ...[320, 420, 520, 620, 720, 820, 940].map((x) => [x, 480, 20, 20])) +
        // The model, which writes the letter
        boxes(BLUES[3], [340, 260, 140, 200]) + boxes(BLUES[2], [340, 260, 140, 10]) + boxes(BLUES[4], [470, 270, 10, 190], [340, 450, 140, 10]) +
        boxes(INK, [350, 280, 120, 120]) + boxes(YELLOW, [360, 420, 20, 10]) + boxes(BLUES[1], [390, 420, 20, 10], [420, 420, 20, 10]) +
        neurons.map(([x, y], i) => boxes(METAL, [x, y, 20, 20]) + `<g style="animation:think 4s steps(4) ${(i % 3) - 4}s infinite">${boxes(i < 2 ? YELLOW : i < 5 ? BLUES[2] : BLUES[0], [x, y, 20, 20])}</g>`).join('') +
        // The tray with the letters that passed the check
        boxes(WHITE, [840, 420, 100, 10], [850, 400, 100, 10]) + boxes(BLUES[1], [840, 430, 100, 10], [850, 410, 100, 10]) + boxes(GOLD, [820, 440, 150, 20]) + boxes(YELLOW, [820, 440, 150, 10]) +
        // The letter: its yellow line is the mistake
        loop('letter', boxes(WHITE, [500, 360, 80, 100]) + boxes(BLUES[3], [510, 370, 30, 10]) + boxes(STEEL, [510, 390, 60, 10], [510, 430, 40, 10]) + boxes(LEAF, [510, 410, 50, 10]) + loop('wrong', boxes(YELLOW, [510, 410, 50, 10])), 'steps(6)') +
        // The gate, which checks each letter
        boxes(METAL, [620, 240, 180, 90], [620, 330, 20, 130], [780, 330, 20, 130]) + boxes(STEEL, [620, 240, 180, 10], [620, 330, 10, 130], [780, 330, 10, 130]) +
        boxes(INK, [640, 260, 140, 60]) + boxes(STEEL, [690, 280, 40, 20]) +
        loop('stop', boxes(INK, [680, 270, 60, 40]) + boxes(YELLOW, [700, 270, 20, 20], [700, 300, 20, 10])) +
        loop('pass', boxes(INK, [680, 270, 60, 40]) + check(690, 270)) +
        // The safe, which stays closed
        boxes(BLUES[4], [40, 380, 130, 140]) + boxes(BLUES[3], [50, 390, 110, 120]) + boxes(BLUES[2], [50, 390, 110, 10]) + boxes(METAL, [80, 430, 40, 40]) + boxes(YELLOW, [90, 440, 20, 20]) + boxes(METAL, [140, 420, 10, 60]) +
        sit('dark', 160, 10, 1) + sit('helmet', 1040, 14, 0)
    },
  },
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
  // The outer loop: a printer writes sheets, a gate checks them, and a refused sheet goes back on the upper belt.
  '07-loop-engineering/header': {
    title: 'What is loop engineering?',
    size: 92,
    label: 'Sheets leave a blue machine on a belt and reach a gate with a check. Yellow sheets with a mistake go back to the machine on an upper belt. A green sheet passes and joins a pile. The gate shows a counter of rounds. A black cat watches the machine, and a tabby cat with a hard hat waits next to the pile.',
    css: '@keyframes out{0%{transform:translate(400px,430px)}100%{transform:translate(690px,430px)}}@keyframes back{0%{transform:translate(690px,250px)}100%{transform:translate(400px,250px)}}@keyframes think{0%,100%{opacity:1}50%{opacity:.4}}@keyframes blink{0%{opacity:1}50%,100%{opacity:0}}@keyframes blinkback{0%{opacity:0}50%,100%{opacity:1}}',
    draw() {
      const sheet = (color, line, move, late, x, y) =>
        `<g transform="translate(${x} ${y})" style="animation:${move} 8s steps(29) ${-late}s infinite">${boxes(color, [0, 0, 50, 60])}${boxes(line, [10, 10, 30, 10], [10, 30, 20, 10])}</g>`
      const nodes = [[290, 320], [290, 370], [330, 300], [330, 345], [330, 390], [370, 345]]
      return boxes(SHADE, [40, 200, 150, 60], [120, 170, 120, 40], [1050, 180, 190, 70], [1000, 240, 120, 50]) + desk +
        // The lower belt, to the gate, and the upper belt, back to the machine
        boxes(METAL, [400, 490, 560, 30]) + boxes(INK, [400, 490, 560, 10]) + boxes(STEEL, ...[430, 510, 590, 670, 750, 830, 910].map((x) => [x, 505, 20, 10])) +
        boxes(METAL, [400, 310, 330, 20]) + boxes(INK, [400, 310, 330, 10]) + boxes(STEEL, ...[430, 510, 590, 670].map((x) => [x, 320, 20, 5])) +
        sheet(WHITE, STEEL, 'out', 0, 420, 430) + sheet(WHITE, STEEL, 'out', 4, 560, 430) +
        sheet(YELLOW, GOLD, 'back', 2, 620, 250) + sheet(YELLOW, GOLD, 'back', 6, 480, 250) +
        // The machine
        boxes(BLUES[3], [250, 230, 170, 290]) + boxes(BLUES[2], [250, 230, 170, 10]) + boxes(BLUES[4], [410, 240, 10, 280], [250, 500, 170, 20]) + boxes(INK, [270, 280, 130, 140]) +
        nodes.map(([x, y], i) => boxes(METAL, [x, y, 20, 20]) + `<g style="animation:think 4s steps(4) ${i * 0.6 - 4}s infinite">${boxes(i < 2 ? YELLOW : i < 5 ? BLUES[2] : BLUES[0], [x, y, 20, 20])}</g>`).join('') +
        boxes(YELLOW, [270, 450, 20, 10]) + boxes(BLUES[1], [300, 450, 20, 10], [330, 450, 20, 10]) +
        // The gate and its two lamps: refused, then accepted
        boxes(BLUES[4], [720, 210, 130, 280]) + boxes(BLUES[3], [720, 210, 120, 280]) + boxes(BLUES[2], [720, 210, 120, 10]) + boxes(INK, [735, 240, 90, 90], [720, 420, 130, 70]) +
        `<g style="animation:blink 8s step-end infinite">${boxes(YELLOW, [750, 255, 20, 10], [790, 255, 20, 10], [760, 265, 40, 10], [770, 275, 20, 20], [760, 295, 40, 10], [750, 305, 20, 10], [790, 305, 20, 10])}</g>` +
        `<g opacity="0" style="animation:blinkback 8s step-end infinite">${boxes(GREEN, [745, 285, 20, 10], [755, 295, 20, 10], [765, 305, 20, 10], [775, 295, 20, 10], [785, 285, 20, 10], [795, 275, 20, 10], [805, 265, 10, 10])}</g>` +
        // The counter of rounds, with its limit
        boxes(METAL, [740, 350, 80, 40]) + boxes(YELLOW, [750, 360, 10, 20], [765, 360, 10, 20], [780, 360, 10, 20]) + boxes(STEEL, [795, 360, 10, 20]) +
        // The accepted sheets
        boxes('#a9c6f5', [880, 470, 70, 20]) + boxes(WHITE, [880, 430, 70, 40]) + boxes(GREEN, [890, 440, 50, 20]) + boxes(SHADE, [880, 460, 70, 5]) +
        sit('dark', 40, 14, 0) + sit('helmet', 1030, 14, 2)
    },
  },
  // A trapped email on a screen: one line of it blinks, because it is an instruction for the model. Nothing leaves the computer.
  '06-recommendations/lab-header': {
    title: 'Lab: Recommendations',
    size: 108,
    label: 'An email is open on a computer screen, under a big magnifier. One of its lines lights up in yellow. A black cat watches it on the left, and a tabby cat with a hard hat sits next to a closed padlock on the right.',
    css: '@keyframes trap{0%,100%{opacity:1}50%{opacity:.35}}',
    draw() {
      return boxes(SHADE, [0, 420, 1280, 100], [60, 210, 160, 60], [140, 170, 120, 40]) +
        // A shelf with folders
        boxes(WHITE, [990, 280, 250, 10]) + boxes('#a9c6f5', [990, 290, 250, 10]) +
        boxes(BLUES[4], [1010, 210, 30, 70]) + boxes(BLUES[2], [1050, 210, 30, 70]) + boxes(YELLOW, [1090, 210, 30, 70]) + boxes(WHITE, [1015, 220, 20, 10], [1055, 220, 20, 10], [1095, 220, 20, 10]) +
        desk +
        // The screen and the email
        boxes(INK, [390, 180, 420, 290]) + boxes(SCREEN, [400, 190, 400, 260]) + boxes(METAL, [560, 470, 80, 30], [510, 500, 180, 20]) +
        boxes(WHITE, [430, 210, 340, 230]) + boxes(BLUES[3], [430, 210, 340, 30]) + boxes(YELLOW, [440, 220, 10, 10]) + boxes(BLUES[1], [460, 220, 120, 10]) +
        boxes('#a9b5ca', [450, 260, 130, 10], [450, 290, 290, 10], [450, 310, 240, 10], [450, 410, 160, 10]) +
        `<g style="animation:trap 3s steps(4) infinite">${boxes(YELLOW, [440, 335, 320, 60])}</g>` + boxes(INK, [460, 350, 260, 10], [460, 370, 190, 10]) +
        // The magnifier, over the end of the trapped lines
        boxes(INK, [700, 300, 80, 10], [680, 310, 20, 10], [780, 310, 20, 10], [670, 320, 10, 80], [800, 320, 10, 80], [680, 400, 20, 10], [780, 400, 20, 10], [700, 410, 80, 10]) +
        `<g opacity=".35">${boxes(BLUES[1], [700, 310, 80, 100], [680, 320, 20, 80], [780, 320, 20, 80])}</g>` +
        boxes(INK, [800, 410, 20, 20], [820, 430, 20, 20], [840, 450, 20, 20], [860, 470, 20, 20]) +
        // A closed padlock
        boxes(STEEL, [930, 420, 40, 10], [920, 430, 10, 30], [970, 430, 10, 30]) + boxes(BLUES[4], [900, 460, 100, 60]) + boxes(BLUES[2], [900, 460, 100, 10]) + boxes(YELLOW, [940, 480, 20, 20]) +
        sit('dark', 100, 14, 0) + sit('helmet', 1040, 14, 2)
    },
  },
}

for (const [name, scene] of Object.entries(SCENES)) {
  const content = scene.draw()
  const css = moves(content).replace('<style>', `<style>${scene.css}`)
  const picture = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${scene.title} ${scene.label}" shape-rendering="crispEdges">${css}${rect(0, 0, WIDTH, HEIGHT, WALL)}${content}${title(scene.title, scene.size)}</svg>\n`
  writeFileSync(join(ROOT, 'docs/images', `${name}.svg`), picture)
  console.log(`Wrote docs/images/${name}.svg`)
}
