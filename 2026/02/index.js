import { getLines } from '../../utils/fileStreamUtils.js'

const waypoints = 'roygbv'.split('')

export const getPart1 = (filePath) => {
  const program = getLines(filePath)[0]
  if (program === '') {
    throw new Error(`2026 Day 02 Part 1 has not been implemented.`)
  }

  let traveledDistance = 0
  let lastPosition = 0
  program.split('').forEach((instruction) => {
    const nextWaypointIndex = waypoints.indexOf(instruction)
    const distanceToNextWaypoint =
      nextWaypointIndex - lastPosition > 0
        ? nextWaypointIndex - lastPosition
        : nextWaypointIndex - lastPosition + waypoints.length
    traveledDistance += distanceToNextWaypoint
    lastPosition = nextWaypointIndex
  })

  return traveledDistance
}

export const getPart2 = (filePath) => {
  const program = getLines(filePath)[0]
  if (program === '') {
    throw new Error(`2026 Day 02 Part 2 has not been implemented.`)
  }

  const instructions = {}
  program.split('').forEach((instruction) => {
    if (instructions[instruction]) {
      instructions[instruction]++
    } else {
      instructions[instruction] = 1
    }
  })

  const usedInstructions = []

  let travelDistance = 0
  let lastPosition = 0
  let moves = 0
  let color = waypoints[lastPosition]

  while (usedInstructions.length < Object.keys(instructions).length) {
    if (!usedInstructions.includes(color) && instructions[color]) {
      usedInstructions.push(color)
      travelDistance += instructions[color] * waypoints.length + moves
      lastPosition = waypoints.indexOf(color)
      moves = 0
    } else {
      moves--
      color = waypoints[lastPosition + moves < 0 ? waypoints.length + lastPosition + moves : lastPosition + moves]
    }
  }

  return travelDistance
}
