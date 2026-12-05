import { getLines } from '../../utils/fileStreamUtils.js'

export const getPart1 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 05 Part 1 has not been implemented.`)
  }
  const buttons = lines[0].split(' ')

  const possibleNumbers = [0]
  let openNumbers = [0]
  const maxButtonPress = 3
  for (let i = 0; i < maxButtonPress; i++) {
    const newOpenNumbers = []
    for (const num of openNumbers) {
      for (const button of buttons) {
        const result = applyButton(button, num)
        if (!possibleNumbers.includes(result)) {
          possibleNumbers.push(result)
          newOpenNumbers.push(result)
        }
      }
    }
    openNumbers = newOpenNumbers
  }

  return possibleNumbers.reduce((acc, curr) => acc + curr, 0)
}

export const getPart2 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 05 Part 2 has not been implemented.`)
  }

  const buttons = lines[0].split(' ')

  const possibleNumbers = [0]
  let openNumbers = [0]

  while (openNumbers.length > 0) {
    const newOpenNumbers = []
    for (const num of openNumbers) {
      for (const button of buttons) {
        const result = applyButton(button, num)
        if (result < 10000) {
          if (!possibleNumbers.includes(result)) {
            possibleNumbers.push(result)
            newOpenNumbers.push(result)
          }
        }
      }
    }
    openNumbers = newOpenNumbers
  }

  return possibleNumbers.reduce((acc, curr) => acc + curr, 0)
}

const applyButton = (button, current) => {
  if (button.includes('*')) {
    return current * parseInt(button[2])
  }
  if (button.includes('/')) {
    return Math.floor(current / parseInt(button[2]))
  }
  if (button.includes('->')) {
    const currentStr = current.toString()
    return parseInt(currentStr.replaceAll(button[1], button[4]))
  }
  if (button.includes('oct')) {
    return parseInt(current.toString(8))
  }
  if (button.includes('bksp')) {
    const currentStr = current.toString()
    return currentStr.length > 1 ? parseInt(currentStr.substring(0, currentStr.length - 1)) : 0
  }
  return parseInt(current + button[1])
}
