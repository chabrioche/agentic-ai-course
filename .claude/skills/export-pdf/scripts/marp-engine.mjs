// Marp with one of the designs in design/
import githubAlerts from 'markdown-it-github-alerts'
import { DEFAULT_DESIGN, inlineDiagrams, readLayouts, readStyle } from './design.mjs'
import { mathBlocks } from './math.mjs'

const SCENES = 4

// Each new part gets the next scene: section scene-1, section scene-2...
function changeScenery(md) {
  md.core.ruler.push('change_scenery', (state) => {
    let count = 0
    for (const token of state.tokens) {
      if (token.type !== 'marpit_slide_open') continue
      const classes = (token.attrGet('class') ?? '').split(/\s+/)
      if (classes.includes('section') && !classes.some((name) => name.startsWith('scene-'))) {
        token.attrJoin('class', `scene-${(count++ % SCENES) + 1}`)
      }
    }
  })
}

// Every slide knows its part, so that the design can show where we are.
function nameParts(md) {
  md.core.ruler.push('name_parts', (state) => {
    let part = ''
    let number = 0
    state.tokens.forEach((token, index) => {
      if (token.type !== 'marpit_slide_open') return
      const classes = (token.attrGet('class') ?? '').split(/\s+/)
      if (classes.includes('section')) {
        const title = state.tokens.slice(index).find((t, i, rest) => rest[i - 1]?.type === 'heading_open')
        part = `${++number}. ${title?.content ?? ''}`
      }
      if (classes.includes('recap')) part = ''
      if (!part) return
      token.attrSet('data-part', part)
      token.attrSet('data-number', String(number))
    })
  })
}

// In a diagram of a slide, the margin around the drawing is not needed: the slide has its own.
function cropDiagrams(md) {
  const showImage = md.renderer.rules.image
  md.renderer.rules.image = (...args) =>
    showImage(...args).replace(/(<svg[^>]*class="diagram"[^>]*viewBox=")([^"]+)"/, (_, start, box) => {
      const [x, y, width, height] = box.split(/[\s,]+/).map(Number)
      return `${start}${x + 24} ${y + 24} ${width - 48} ${height - 48}"`
    })
}

// ![...](opencode-run.png "540 1240") shows only this part of the height of a picture, so that its text is larger.
function cropPictures(md) {
  const showImage = md.renderer.rules.image
  md.renderer.rules.image = (tokens, index, ...rest) => {
    const [, top, bottom] = tokens[index].attrGet('title')?.match(/^(\d+) (\d+)$/) ?? []
    if (!bottom) return showImage(tokens, index, ...rest)
    tokens[index].attrs.splice(tokens[index].attrIndex('title'), 1)
    const box = `object-view-box: xywh(0 ${top}px 100% ${bottom - top}px)`
    return showImage(tokens, index, ...rest).replace('<img ', `<img style="${box}" `)
  }
}

export default ({ marp }) => {
  const design = process.env.COURSE_DESIGN ?? DEFAULT_DESIGN
  marp.themeSet.add(readStyle(design, 'base.css'))
  marp.themeSet.add(readLayouts())
  marp.themeSet.add(readStyle(design, 'slides.css'))
  return marp.use(githubAlerts).use(mathBlocks).use(changeScenery).use(nameParts)
    .use(inlineDiagrams, { folder: process.env.COURSE_FOLDER }).use(cropDiagrams).use(cropPictures)
}
