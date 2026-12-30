// Turns the HTML of a lesson or a lab into a booklet: a cover, then one block per section.
// Runs in the browser, so it cannot use anything from outside the function.
export function makeBooklet({ kind, label, author, link }) {
  // The other headings of a lesson are its own questions, and they are numbered.
  const KNOWN = {
    'What you will learn': 'goals',
    'Before you start': 'before',
    'Common mistakes': 'mistakes',
    'Key points': 'key-points',
    'Check your understanding': 'questions',
    Sources: 'sources',
  }
  const heading = (title, number, text) => {
    const span = document.createElement('span')
    span.className = 'number'
    span.textContent = number
    title.prepend(span, ' ')
    if (text) title.replaceChildren(span, ` ${text}`)
  }
  const capital = (text) => text[0].toUpperCase() + text.slice(1)

  // On GitHub, a header can carry the title. The cover of the booklet needs the text.
  for (const header of document.querySelectorAll('h1 img')) header.replaceWith(header.alt)

  // These banners separate the sections on GitHub. In the booklet, each section already starts a new page.
  for (const image of document.querySelectorAll('img[src*="images/sections/"]')) {
    const block = image.parentElement === document.body ? image : image.parentElement
    block.remove()
  }

  // Links to another part of the lesson stay inside the PDF. The names are the ones that GitHub gives to the titles.
  for (const title of document.querySelectorAll('h2, h3, h4')) {
    title.id = title.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-')
  }

  const cover = document.createElement('header')
  cover.className = 'cover'
  const parts = [cover]
  let questions = 0
  for (const node of [...document.body.childNodes]) {
    if (node.tagName === 'H2') {
      const title = node.textContent.trim()
      const section = document.createElement('section')
      const step = title.match(/^Step (\d+): (.+)/)
      if (kind === 'lab' && step) heading(node, `Step ${step[1]}`, capital(step[2]))
      else if (KNOWN[title]) section.className = KNOWN[title]
      else if (kind === 'lesson') heading(node, ++questions)
      parts.push(section)
    }
    if (node.nodeType === Node.COMMENT_NODE && node.data.trim() === 'page break') {
      const pageBreak = document.createElement('div')
      pageBreak.className = 'page-break'
      node.remove()
      parts.at(-1).append(pageBreak)
      continue
    }
    parts.at(-1).append(node)
  }
  document.body.className = kind
  document.body.append(...parts)

  const goals = document.querySelector('.goals')
  if (goals) cover.append(goals)
  const title = cover.querySelector('h1')
  if (title) {
    title.textContent = capital(title.textContent.replace(/^Lab: /, ''))
    document.title = title.textContent
  }
  const name = document.createElement('p')
  name.className = 'author'
  name.textContent = author
  // Under the question of a lesson, or the goal of a lab
  const question = title?.nextElementSibling
  if (question?.tagName === 'P') question.after(name)
  else title?.after(name)
  const footer = document.createElement('style')
  footer.textContent = `@page { @bottom-left { content: ${JSON.stringify(`Agentic AI Course, by ${author}`)} } }
    @page :first { @bottom-left { content: none } }`
  document.head.append(footer)
  const top = document.createElement('p')
  top.className = 'label'
  top.textContent = label
  cover.prepend(top)
  // The top of the cover is a block of color: the label, the title, the question and the author. The number of the
  // lesson stands behind them.
  const head = document.createElement('div')
  head.className = 'head'
  head.dataset.number = label.match(/[\d.]+$/)?.[0] ?? ''
  const last = [...cover.children].indexOf(name)
  head.append(...[...cover.children].slice(0, last + 1))
  cover.prepend(head)

  if (kind === 'lesson') {
    addContents()
    addPageHeaders()
    // In a lesson, most words in `code` are key words and not code. They look like the text around them.
    for (const code of document.querySelectorAll('.cover code, section :not(pre) > code')) {
      if (/^[\p{L}\p{N}][\p{L}\p{N} +-]*$/u.test(code.textContent)) code.className = 'term'
    }
    // These widths fill the page on GitHub. In a booklet, the text of each column gives a better width.
    for (const cell of document.querySelectorAll('th[width]')) cell.removeAttribute('width')
    // Chrome keeps a block with the list that follows it, but not a table alone.
    for (const table of document.querySelectorAll('section > table')) {
      const block = document.createElement('div')
      block.align = 'center'
      table.replaceWith(block)
      block.append(table)
    }
  }
  // "Go further" is clearer than "Tip": a note that starts with a title in bold uses it as its own title.
  for (const name of document.querySelectorAll('.markdown-alert-title')) {
    const first = name.nextElementSibling
    const strong = first?.firstElementChild
    if (strong?.tagName !== 'STRONG' || first.textContent.trim() !== strong.textContent) continue
    name.lastChild.replaceWith(strong.textContent)
    first.remove()
  }

  for (const p of document.querySelectorAll('p')) {
    if (p.firstElementChild?.textContent === 'Check:') p.className = 'check'
  }
  // The style of the booklet is stronger than the `align` of a cell written in HTML.
  for (const cell of document.querySelectorAll(':is(th, td)[align]')) cell.style.textAlign = cell.align
  // Empty cells are there for the student to write in.
  for (const cell of document.querySelectorAll('td')) {
    if (!cell.childNodes.length) cell.className = 'blank'
  }
  for (const cell of document.querySelectorAll('section :is(th, td)')) {
    if (cell.textContent.trim().length <= 16) cell.classList.add('short')
  }
  for (const code of document.querySelectorAll('section :not(pre) > code:not(.term)')) {
    if (code.textContent.length > 12) code.classList.add('long-code')
  }
  // Answers and hints are folded on GitHub, but a PDF cannot unfold them.
  for (const details of document.querySelectorAll('details')) details.open = true

  // The second page: every part with its page, then the notes that would hide the cover.
  // The export fills the page numbers, because CSS cannot do it yet.
  function addContents() {
    const contents = document.createElement('section')
    contents.className = 'contents'
    const name = document.createElement('h2')
    name.textContent = 'Contents'
    const list = document.createElement('ul')
    for (const title of document.querySelectorAll('section:is(:not([class]), .key-points, .sources) :is(h2, h3)')) {
      const item = document.createElement('li')
      item.className = title.tagName === 'H2' ? 'part' : 'detail'
      const a = document.createElement('a')
      a.href = `#${title.id}`
      const text = document.createElement('span')
      text.append(...title.cloneNode(true).childNodes)
      const page = document.createElement('span')
      page.className = 'page'
      page.dataset.target = title.id
      a.append(text, page)
      item.append(a)
      list.append(item)
    }
    const about = document.createElement('p')
    about.className = 'about'
    const source = document.createElement('a')
    source.href = link
    source.textContent = 'Read the latest version on GitHub'
    about.append(`Agentic AI Course, by ${author}. `, 'License: CC BY 4.0. ', source, '.')
    contents.append(name, list, ...cover.querySelectorAll('.markdown-alert'), about)
    cover.after(contents)
  }

  // Each page shows the lesson and the current part.
  function addPageHeaders() {
    let page
    const css = [...document.querySelectorAll('section:not(.contents, .goals, .before)')].map((section, index) => {
      const name = section.classList.length ? '' : section.querySelector('h2')?.textContent.trim()
      // The key points follow the last part on its page. The sources have their own page.
      if (name) page = `part-${index}`
      else if (section.className === 'sources') page = 'sources'
      if (page) section.style.page = page
      return name ? `@page ${page} { @top-right { content: ${JSON.stringify(name)} } }` : ''
    })
    const style = document.createElement('style')
    style.textContent = `@page { @top-left { content: ${JSON.stringify(`${label}: ${document.title}`)} } }
      @page :first { @top-left { content: none } }
      ${css.join('\n')}`
    document.head.append(style)
  }

  return { coverIsFull: cover.scrollHeight > cover.clientHeight + 1 }
}
