// Play a recording again in the same terminal, and take a picture of each screen: node draw.mjs <recording.json> <folder>
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { openTerminal } from './terminal.mjs'

const STEP = 0.1 // Seconds between two pictures
const LONGEST_WAIT = 1.5 // The model computes, and nothing new appears: keep only this time
const LAST_SCREEN = 7

const [file, folder] = process.argv.slice(2)
const { columns, rows, start, end, events } = JSON.parse(readFileSync(file, 'utf8'))
const terminal = await openTerminal({ columns, rows })
rmSync(folder, { recursive: true, force: true })
mkdirSync(folder, { recursive: true })

const screens = []
let [next, waiting, previousText, previousPicture] = [0, 0, '', '']
for (let time = start - 0.3; time <= end; time += STEP) {
  let data = ''
  while (next < events.length && events[next][0] <= time) data += events[next++][1]
  if (data) await terminal.write(data)

  const text = await terminal.text()
  const isBusy = text.includes('interrupt') && !text.includes('Allow once')
  const content = text.replace(/[\u2800-\u28ff⬝■▪•·]|\d+(\.\d+)?s/g, '') // Without the small moving signs
  waiting = isBusy && content === previousText ? waiting + STEP : 0
  previousText = content
  if (waiting > LONGEST_WAIT) continue

  const picture = data || !screens.length ? await terminal.picture() : null
  const key = picture?.toString('base64') ?? previousPicture
  if (key === previousPicture) {
    screens.at(-1)[1] += STEP
    continue
  }
  previousPicture = key
  const name = `${String(screens.length).padStart(4, '0')}.png`
  writeFileSync(join(folder, name), picture)
  screens.push([name, STEP])
}
screens.at(-1)[1] = LAST_SCREEN
writeFileSync(join(folder, 'screens.json'), JSON.stringify(screens))
console.log(`${screens.length} screens, ${Math.round(screens.reduce((sum, [, time]) => sum + time, 0))} seconds`)
await terminal.close()
