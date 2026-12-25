// Turns the HTML of a lesson or a lab into a booklet: a cover, then one block per section.
// Runs in the browser, so it cannot use anything from outside the function.
export function makeBooklet({ kind, label }) {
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

  // These banners separate the sections on GitHub. In the booklet, each section already starts a new page.
  for (const image of document.querySelectorAll('img[src*="images/sections/"]')) {
    const picture = image.closest('picture')
    const block = picture.parentElement === document.body ? picture : picture.parentElement
    block.remove()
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
  const top = document.createElement('p')
  top.className = 'label'
  top.textContent = label
  cover.prepend(top)
  const picture = document.createElement('div')
  picture.className = 'picture'
  cover.append(picture)

  for (const p of document.querySelectorAll('p')) {
    if (p.firstElementChild?.textContent === 'Check:') p.className = 'check'
  }
  // Empty cells are there for the student to write in.
  for (const cell of document.querySelectorAll('td')) {
    if (!cell.childNodes.length) cell.className = 'blank'
  }
  // Answers and hints are folded on GitHub, but a PDF cannot unfold them.
  for (const details of document.querySelectorAll('details')) details.open = true

  return { coverIsFull: cover.scrollHeight > cover.clientHeight + 1 }
}
