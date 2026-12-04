import { getLines } from '../../utils/fileStreamUtils.js'

export const getPart1 = (filePath) => {
  const lines = getLines(filePath)

  let totalPrintingCost = 0

  lines.forEach((barcode) => {
    totalPrintingCost += getMinimalCost(barcode)
  })

  return totalPrintingCost
}

export const getPart2 = (filePath) => {
  const lines = getLines(filePath)

  const longBarcode = lines.reduce((acc, barcode) => acc + barcode, '')

  return getMinimalCost(longBarcode)
}

const getMinimalCost = (barcode) => {
  let minimalCost = 1
  while (minimalCost < barcode.length) {
    const possibleBarcode = '?'.repeat(minimalCost).split('')
    let i = 0
    while (i < barcode.length) {
      if (barcode[i] === '?') {
        i++
      } else if (barcode[i] === possibleBarcode[i % minimalCost]) {
        i++
      } else if (possibleBarcode[i % minimalCost] === '?') {
        possibleBarcode[i % minimalCost] = barcode[i]
        i++
      } else {
        break
      }
    }
    if (i === barcode.length) {
      break
    }
    minimalCost++
  }
  return minimalCost
}
