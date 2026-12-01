import { getLines } from '../../utils/fileStreamUtils.js'

export const getPart1 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 11 Part 1 has not been implemented.`)
  }

  return lines.length
}

export const getPart2 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 11 Part 2 has not been implemented.`)
  }

  return lines.length
}
