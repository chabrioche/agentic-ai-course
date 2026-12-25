// Marp with one of the designs in design/
import githubAlerts from 'markdown-it-github-alerts'
import { DEFAULT_DESIGN, readStyle } from './design.mjs'

export default ({ marp }) => {
  const design = process.env.COURSE_DESIGN ?? DEFAULT_DESIGN
  marp.themeSet.add(readStyle(design, 'base.css'))
  marp.themeSet.add(readStyle(design, 'slides.css'))
  return marp.use(githubAlerts)
}
