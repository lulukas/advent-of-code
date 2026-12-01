import { getLines } from '../../utils/fileStreamUtils.js'

export const getPart1 = (filePath) => {
  const lines = getLines(filePath)

  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 01 Part 1 has not been implemented.`)
  }

  const counts = {}

  lines.forEach((line) => {
    if (counts[line]) {
      counts[line]++
    } else {
      counts[line] = 1
    }
  })

  const threeMostCommon = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return threeMostCommon.reduce((acc, [line, count]) => acc * +line, 1)
}

export const getPart2 = (filePath) => {
  const lines = getLines(filePath)

  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 01 Part 1 has not been implemented.`)
  }

  const counts = {}

  lines.forEach((line) => {
    if (counts[line]) {
      counts[line]++
    } else {
      counts[line] = 1
    }
  })

  const threeMostCommon = Object.entries(counts)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)

  return threeMostCommon.reduce((acc, [line, count]) => acc * +line, 1)
}
