// Compare the slides with their lesson: same titles in the same order, same diagrams and recordings, and no new number.
// It cannot compare the meaning of the sentences.

const IGNORED = ['What you will learn', 'Before you start', 'Sources']
const plain = (text) => text.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").trim()

function withoutCode(text) {
  return text.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '')
}

function headings(text) {
  return [...withoutCode(text).matchAll(/^(#+) (.+)$/gm)].map(([, marks, title]) => ({
    level: marks.length,
    title: plain(title),
  }))
}

function diagrams(text) {
  // The header of a lesson and the strips between its sections are not diagrams.
  const files = [...text.replace(/<h1>.*<\/h1>|images\/sections\/[\w-]+\.svg/g, '').matchAll(/([\w-]+)\.svg|(opencode-[\w-]+)\.(?:gif|png)/g)].map((match) => match[1] ?? match[2])
  return [...new Set(files)].filter((name) => !name.endsWith('-dark'))
}

function numbers(text) {
  const visible = withoutCode(text)
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<img[^>]*\balt="([^"]*)"[^>]*>/g, '$1') // The description of a picture counts as text
    .replace(/<[^>]*>/g, '')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/!\[[wh]:\d+/g, '![') // The size of an image in Marp
  return new Set(visible.match(/\d+(?:[.,]\d+)*/g) ?? [])
}

export function findDifferences(lesson, slides) {
  const differences = []
  const lessonTitles = headings(lesson).filter(({ level, title }) => level > 1 && !IGNORED.includes(title))
  // The first title of the slides is the name of the lesson.
  const slideTitles = headings(slides)
    .slice(1)
    .filter(({ level, title }) => level < 3 && !IGNORED.includes(title))

  // "Title: detail" is a second slide about the same part of the lesson.
  const find = (title) => lessonTitles.findIndex((heading) => heading.title === title)
  const position = (title) => Math.max(find(title), find(title.split(': ')[0]))
  let last = -1
  for (const { title } of slideTitles) {
    const index = position(title)
    if (index < 0) differences.push(`This slide title is not in the lesson: ${title}`)
    else if (index < last) differences.push(`This slide is not in the order of the lesson: ${title}`)
    else last = index
  }
  for (const [index, { level, title }] of lessonTitles.entries()) {
    const isShown = slideTitles.some((slide) => position(slide.title) === index)
    // The slides support a talk: a subsection of the lesson can have no slide.
    if (level < 3 && !isShown) differences.push(`This part of the lesson has no slide: ${title}`)
  }

  // The slides show a choice of the lesson's diagrams, in the order of the lesson.
  const [expected, actual] = [diagrams(lesson), diagrams(slides)]
  let from = 0
  for (const diagram of actual) {
    const index = expected.indexOf(diagram, from)
    if (index < 0) {
      const reason = expected.includes(diagram) ? 'is not in the order of the lesson' : 'is not in the lesson'
      differences.push(`This diagram ${reason}: ${diagram}`)
    } else from = index + 1
  }
  const known = numbers(lesson)
  const added = [...numbers(slides)].filter((number) => !known.has(number))
  if (added.length) differences.push(`These numbers are not in the lesson: ${added.join(', ')}`)
  return differences
}
