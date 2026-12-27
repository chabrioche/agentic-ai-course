// The pictures of the lessons: backgrounds of slides, covers of booklets and strips between sections.
//   npm run scenes
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_DESIGN, designFolder, ROOT } from './design.mjs'
import {
  BLUES, boxed, circuit, dot, frame, grid, NIGHT, night, NIGHT_GRID, page, PAPER, place, ramp, rect, signal, SIGNAL, small, SQUARE, still, strip, tile, wire, WIRE,
} from './drawings.mjs'
import { CATS } from './pixels.mjs'

const section = (content) => page(1280, 720, night(1280, 720, 800) + content)
const panel = (content) => page(420, 720, night(420, 720, 10) + content)
const cover = (content) => page(1280, 1110, night(1280, 1110) + content)

const BACKGROUNDS = {
  icon: page(44, 44, place(24, 14, 4, still('head')), '20 8 44 44'),
  title: page(1280, 720, night(1280, 720) + wire('M0 500H274') + wire('M1006 500H1280') + dot(130, 500) + dot(1150, 500) + circuit('helmet', 640, 500, 260, 180)),
  'section-1': section(
    wire('M1040 0V230') + wire('M1040 490V720') + wire('M800 360H910') + wire('M1170 360H1280') + dot(1040, 110) + dot(1040, 610) +
      tile('document', 840, 360, BLUES[2]) + tile('message', 1240, 360, BLUES[4]) + frame('kitten', 1040, 360, 260),
  ),
  'section-2': section(
    wire('M860 0V180H1220V720') + wire('M860 720V540H1220') + wire('M800 360H930') + wire('M1150 360H1280') + dot(860, 90) + dot(1220, 630) +
      tile('message', 860, 540, BLUES[2]) + tile('code', 1220, 180, BLUES[3]) + frame('dark', 1040, 360, 220),
  ),
  'section-3': section(
    ramp(800, 560, 96, 160) + wire('M1040 420V560') + wire('M848 560V280H910') + wire('M1232 560V280H1170') +
      dot(1040, 490) + dot(848, 420) + dot(1232, 420) + frame('helmet', 1040, 280, 260),
  ),
  'section-4': section(
    `<circle cx="1040" cy="360" r="190" fill="none" stroke="${WIRE}" stroke-width="2" stroke-dasharray="2 5" shape-rendering="auto"/>` +
      tile('key', 1040, 170, BLUES[2], 64) + tile('numbers', 1230, 360, BLUES[3], 64) + tile('action', 1040, 550, BLUES[4], 64) + tile('code', 850, 360, BLUES[1], 64) +
      frame('sleep', 1040, 360, 280, 220),
  ),
  statement: page(
    1280, 720,
    rect(0, 0, 1280, 720, '#0b4fa8') + grid(0, 0, 1280, 720, SQUARE, '#1759b1') + rect(72, 560, 120, 8, SIGNAL),
  ),
  activity: page(
    1280, 720,
    rect(0, 0, 1280, 720, BLUES[0]) + rect(960, 0, 320, 720, NIGHT) + grid(960, 0, 320, 720, SQUARE, NIGHT_GRID) +
      wire('M1120 0V250') + wire('M1120 470V720') + dot(1120, 130) + dot(1120, 590) + frame('helmet', 1120, 360, 220),
  ),
  recap: page(
    1280, 720,
    rect(0, 0, 1280, 720, PAPER) + rect(0, 640, 1280, 80, NIGHT) + grid(0, 640, 1280, 80, SQUARE, NIGHT_GRID) + place(1100, 640 - CATS.helmet.length * 6, 6, still('helmet')),
  ),
  night: panel(wire('M210 0V250') + wire('M210 470V720') + dot(210, 120) + dot(210, 600) + frame('nap', 210, 360, 220)),
  books: panel(
    wire('M210 0V130') + wire('M210 350V720') + tile('document', 210, 530, BLUES[3], 64) + dot(210, 60) + dot(210, 400) + frame('kitten', 210, 240, 220),
  ),
  question: panel(
    wire('M0 250H100') + wire('M320 250H420') + wire('M210 360V480') + dot(210, 420) + tile('message', 210, 512, BLUES[4], 64) + frame('dark', 210, 250, 220),
  ),
  'cover-lesson': cover(circuit('helmet', 640, 820, 320, 190)),
  'cover-lab': cover(ramp(0, 1010, 256, 100) + circuit('kitten', 640, 790, 300, 190)),
}

// Lessons share these strips, in this order.
const STRIPS = [
  strip(signal(80, 200, 520, 760, 1080, 1200) + small('document', 340, BLUES[2]) + boxed('kitten', 640) + small('message', 940, BLUES[4])),
  strip(signal(80, 160, 420, 520, 620) + boxed('dark', 290) + ramp(800, 55, 80, 40)),
  strip(signal(80, 760, 840, 1140, 1210) + ramp(160, 55, 96, 40) + boxed('helmet', 990)),
  strip(signal(80, 200, 500, 780, 1080, 1200) + small('key', 340, BLUES[1]) + boxed('sleep', 640) + small('action', 940, BLUES[4])),
  strip(ramp(0, 55, 80, 40) + signal(480, 800) + boxed('nap', 640) + ramp(880, 55, 80, 40)),
  strip(signal(100, 440, 540, 860, 1180) + boxed('helmet', 270, 1) + small('code', 700, BLUES[3]) + boxed('dark', 1010, 3)),
  strip(signal(80, 160, 420, 500) + boxed('stretch', 290) + ramp(600, 55, 96, 40) + signal(1160, 1220)),
  strip(ramp(80, 55, 80, 40) + signal(640, 740, 1120, 1200) + boxed('sleep', 930, 1)),
]

function write(folder, pictures) {
  mkdirSync(folder, { recursive: true })
  for (const [name, picture] of Object.entries(pictures)) writeFileSync(join(folder, `${name}.svg`), picture)
  console.log(`Wrote ${Object.keys(pictures).length} pictures in ${folder}`)
}

write(join(designFolder(DEFAULT_DESIGN), 'backgrounds'), BACKGROUNDS)
write(join(ROOT, 'docs/images/sections'), Object.fromEntries(STRIPS.map((picture, i) => [`section-${i + 1}`, picture])))
