// Marp with one of the designs in design/
import githubAlerts from 'markdown-it-github-alerts'
import { DEFAULT_DESIGN, inlineDiagrams, readLayouts, readStyle } from './design.mjs'
import { mathBlocks } from './math.mjs'

const SCENES = 4

// Each new part gets the next landscape: section scene-1, section scene-2...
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

export default ({ marp }) => {
  const design = process.env.COURSE_DESIGN ?? DEFAULT_DESIGN
  marp.themeSet.add(readStyle(design, 'base.css'))
  marp.themeSet.add(readLayouts())
  marp.themeSet.add(readStyle(design, 'slides.css'))
  return marp.use(githubAlerts).use(mathBlocks).use(changeScenery).use(inlineDiagrams, { folder: process.env.COURSE_FOLDER })
}
