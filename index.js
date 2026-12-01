import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { formatDuration, printResult, printTitle } from './utils/consoleUtils.js'

const [, , inputType, dayArgument, yearArgument = '2026'] = process.argv
const yearLoaders = {
  2022: () => import('./2022/solutions.js'),
  2023: () => import('./2023/solutions.js'),
  2024: () => import('./2024/solutions.js'),
  2025: () => import('./2025/solutions.js'),
  2026: () => import('./2026/solutions.js'),
}

const usage = 'Usage: node index.js <test|real> <day 1-25> [year]'

if (!['test', 'real'].includes(inputType) || !dayArgument || !/^\d{1,2}$/.test(dayArgument)) {
  throw new Error(usage)
}

const dayNumber = Number(dayArgument)
if (dayNumber < 1 || dayNumber > 25) {
  throw new Error(`Invalid day "${dayArgument}". Day must be between 1 and 25.\n${usage}`)
}

const year = Number(yearArgument)
if (!Number.isInteger(year) || !Object.prototype.hasOwnProperty.call(yearLoaders, year)) {
  throw new Error(`Unsupported year "${yearArgument}". Available years: ${Object.keys(yearLoaders).join(', ')}`)
}

const { solutions } = await yearLoaders[year]()
const day = String(dayNumber).padStart(2, '0')
const daySolutions = solutions[day]
if (!daySolutions) {
  throw new Error(`No solution entry found for ${year} Day ${day}.`)
}
if (year === 2026 && (daySolutions.length !== 2 || daySolutions.some((solution) => typeof solution !== 'function'))) {
  throw new Error(`${year} Day ${day} must define both Part 1 and Part 2.`)
}

const rootPath = path.dirname(fileURLToPath(import.meta.url))
const filePath = path.join(rootPath, String(year), day, `${inputType}.txt`)
if (!fs.existsSync(filePath)) {
  throw new Error(`Input file not found: ${filePath}`)
}

const [solutionPart1, solutionPart2] = daySolutions

printTitle()
console.log(`
  🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄  Day ${day}, ${year} 🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄🎄
`)

for (const [partNumber, solution] of [solutionPart1, solutionPart2].entries()) {
  if (!solution) continue

  const start = new Date()
  const result = await solution(filePath)
  const duration = formatDuration(start, new Date())

  printResult(`Part ${partNumber + 1}: ${result}, took ${duration}`)
}
