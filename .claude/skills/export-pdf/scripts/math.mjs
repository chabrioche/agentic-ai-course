// Draws the ```math blocks. GitHub draws the same blocks by itself.
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js'
import { mathjax } from 'mathjax-full/js/mathjax.js'
import { SVG } from 'mathjax-full/js/output/svg.js'

const adaptor = liteAdaptor()
RegisterHTMLHandler(adaptor)
// Without these two packages, a mistake in a formula stops the export instead of being printed in red.
const packages = AllPackages.filter((name) => !['noerrors', 'noundefined'].includes(name))
const page = mathjax.document('', {
  InputJax: new TeX({
    packages,
    formatError: (_, error) => {
      throw new Error(`Mistake in a formula: ${error.message}`)
    },
  }),
  // An SVG needs no font file, so it looks the same in the slides and in the booklets.
  OutputJax: new SVG({ fontCache: 'none' }),
})

export function mathBlocks(md) {
  const showCode = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, index, ...rest) => {
    const { info, content } = tokens[index]
    if (info.trim() !== 'math') return showCode(tokens, index, ...rest)
    const formula = page.convert(content.trim(), { display: true })
    const svg = adaptor.innerHTML(formula)
    return `<div class="formula" role="img" aria-label="${md.utils.escapeHtml(content.trim())}">${svg}</div>\n`
  }
}
