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
}

for (const [name, scene] of Object.entries(SCENES)) {
  const content = scene.draw()
  const css = moves(content).replace('<style>', `<style>${scene.css}`)
  const picture = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${scene.title} ${scene.label}" shape-rendering="crispEdges">${css}${rect(0, 0, WIDTH, HEIGHT, WALL)}${content}${title(scene.title)}</svg>\n`
  writeFileSync(join(ROOT, 'docs/images', `${name}.svg`), picture)
  console.log(`Wrote docs/images/${name}.svg`)
}
