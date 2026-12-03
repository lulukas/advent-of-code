import { getLines } from '../../utils/fileStreamUtils.js'

export const getPart1 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 03 Part 1 has not been implemented.`)
  }

  const trees = getTrees(lines)

  let rectangles = 0

  for (const tree of trees) {
    const [x, y] = tree.split(',').map(Number)
    let neighborDist = 0
    while (x + neighborDist < lines.length - 1) {
      neighborDist++
      if (
        trees.has(`${x + neighborDist},${y}`) &&
        trees.has(`${x},${y + neighborDist}`) &&
        trees.has(`${x + neighborDist},${y + neighborDist}`)
      ) {
        rectangles++
      }
    }
  }

  return rectangles
}

export const getPart2 = (filePath) => {
  const lines = getLines(filePath)
  if (lines.length === 1 && lines[0] === '') {
    throw new Error(`2026 Day 03 Part 2 has not been implemented.`)
  }

  const trees = getTrees(lines)

  let rectangles = 0

  for (const tree of trees) {
    const [x, y] = tree.split(',').map(Number)
    let neighborDistX = 0
    while (x + neighborDistX < lines.length - 1) {
      neighborDistX++
      let neighborDistY = -1
      while (y + neighborDistY < lines[0].length - 1) {
        neighborDistY++
        if (
          trees.has(`${x + neighborDistX},${y + neighborDistY}`) &&
          trees.has(`${x + neighborDistX - neighborDistY},${y + neighborDistX + neighborDistY}`) &&
          trees.has(`${x - neighborDistY},${y + neighborDistX}`)
        ) {
          rectangles++
        }
      }
    }
  }

  return rectangles
}

const getTrees = (lines) => {
  const trees = new Set()

  for (let i = 0; i < lines.length; i++) {
    for (let j = 0; j < lines[i].length; j++) {
      if (lines[i][j] === '#') {
        trees.add(`${i},${j}`)
      }
    }
  }

  return trees
}
