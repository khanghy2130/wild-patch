import { randomInt, type Position } from './utils'
import { ANIMALS, ITEMS, type Animal, type Item } from './data'

type CellValue = Animal['habitat'] | null
type PlaceItem = {
  item: Item
  pos: Position
}
// positions of 2 cells (horizontal: top & bottom; vertical: left & right)
type Wall = [Position, Position]

// shape blueprint
type ShapeInfo = {
  cells: Position[]
  offset: Position
}

export default class Gameplay {
  static readonly SHAPE_INFOS: Record<Animal['shape'], ShapeInfo> = {
    T: {
      cells: [
        [0, 0],
        [1, 0],
        [2, 0],
        [1, 1],
      ],
      offset: [1.5, 1],
    },
    I: {
      cells: [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
      ],
      offset: [2, 0.5],
    },
    O: {
      cells: [
        [0, 0],
        [1, 0],
        [1, 0],
        [1, 1],
      ],
      offset: [1, 1],
    },
    S: {
      cells: [
        [0, 0],
        [0, 1],
        [1, 1],
        [2, 1],
      ],
      offset: [1.5, 1],
    },
    L: {
      cells: [
        [2, 0],
        [1, 0],
        [1, 1],
        [1, 2],
      ],
      offset: [1.5, 1],
    },
  } as const

  // initialize 9x9 array of null values
  map2D: CellValue[][] = Array.from({ length: 9 }, () =>
    Array<CellValue>(9).fill(null),
  )
  placedItems: PlaceItem[] = []
  walls: Wall[] = []
}

export type DailyData = {
  startingAnimals: number[] // 4 indices
  items: number[] // 9 indices. Ordered by 3 habitats, 3 sizes, 3 pre-placed
  itemsPositions: Position[] // 3 positons
  walls: Wall[]
}

// only generate compact data to be initialized later
export function generateDailyData(): DailyData {
  const startingAnimals: number[] = []
  while (startingAnimals.length < 4) {
    const randomIndex = randomInt(ANIMALS.length)
    if (!startingAnimals.includes(randomIndex)) {
      startingAnimals.push(randomIndex)
    }
  }

  const itemsUnordered: number[] = [] // items indices pool for the final array to pick from
  // pick 9 items. pick 3 random items from each habitat
  for (let i = 0; i < 3; i++) {
    const pickedIndices: number[] = []
    while (pickedIndices.length < 3) {
      const randomIndex = randomInt(8) // 8 items each habitat
      if (!pickedIndices.includes(randomIndex)) {
        pickedIndices.push(randomIndex)
      }
    }
    pickedIndices.forEach((pi) => itemsUnordered.push(pi + i * 8))
  }

  const items: number[] = [] // must have final items ordering
  const habitatsOrder: Animal['habitat'][] = ['WATER', 'PLAIN', 'FOREST']
  const sizesOrder: Animal['size'][] = ['SMALL', 'MEDIUM', 'BIG']

  // first 3 are habitat related sets
  while (items.length < 3) {
    const randomIndex = randomInt(itemsUnordered.length)
    const itemObject = ITEMS[itemsUnordered[randomIndex]]
    // if not matching then add item and remove from pool
    if (itemObject.habitat !== habitatsOrder[items.length]) {
      items.push(itemsUnordered[randomIndex])
      itemsUnordered.splice(randomIndex, 1)
    }
  }

  // next 3 are size related sets
  while (items.length < 6) {
    const randomIndex = randomInt(itemsUnordered.length)
    const itemObject = ITEMS[itemsUnordered[randomIndex]]
    // if not matching then add item and remove from pool. Length - 3
    if (itemObject.target !== sizesOrder[items.length - 3]) {
      items.push(itemsUnordered[randomIndex])
      itemsUnordered.splice(randomIndex, 1)
    }
  }

  // add the rest randomly
  while (items.length < 9) {
    const randomIndex = randomInt(itemsUnordered.length)
    items.push(itemsUnordered[randomIndex])
    itemsUnordered.splice(randomIndex, 1)
  }

  const areaIsOccupied = function (
    targetPositions: Position[],
    occupiedPositions: Position[],
  ): boolean {
    for (let i = 0; i < targetPositions.length; i++) {
      const t = targetPositions[i]
      for (let j = 0; j < occupiedPositions.length; j++) {
        const o = occupiedPositions[j]
        if (t[0] === o[0] && t[1] === o[1]) {
          return true
        }
      }
    }
    return false
  }

  const getWallAreaPositions = function (center: Position): Position[] {
    const [x, y] = center
    return [
      // main area
      center,
      [x + 1, y],
      [x, y + 1],
      [x + 1, y + 1],
      // adjacent (top, right, bottom, left)
      [x, y - 1],
      [x + 1, y - 1],
      [x + 2, y],
      [x + 2, y + 1],
      [x, y + 2],
      [x + 1, y + 2],
      [x - 1, y],
      [x - 1, y + 1],
    ]
  }

  const walls: Wall[] = []
  // generate 3 long walls (each is made of 2 walls so there will be 6 walls)
  while (walls.length < 6) {
    // random number from 0 to 6 (inclusive) to avoid edge since a wall is 2x2
    const positions = getWallAreaPositions([randomInt(7), randomInt(7)])
    if (!areaIsOccupied(positions, walls.flat(1))) {
      // first 4 positions are main area
      const [topLeft, topRight, bottomLeft, bottomRight] = positions
      const isHorizontal = Math.random() > 0.5
      if (isHorizontal) {
        walls.push([topLeft, bottomLeft])
        walls.push([topRight, bottomRight])
      } else {
        walls.push([topLeft, topRight])
        walls.push([bottomLeft, bottomRight])
      }
    }
  }

  const getCellAreaPositions = function (center: Position): Position[] {
    const [x, y] = center
    return [center, [x, y - 1], [x + 1, y], [x, y + 1], [x - 1, y]]
  }

  const positionIsLinedUpWithOthers = function (
    t: Position,
    otherPositions: Position[],
  ): boolean {
    for (let j = 0; j < otherPositions.length; j++) {
      const o = otherPositions[j]
      const isDiagonallyAdj =
        Math.abs(t[0] - o[0]) === 1 && Math.abs(t[1] - o[1]) === 1
      if (t[0] === o[0] || t[1] === o[1] || isDiagonallyAdj) {
        return true
      }
    }
    return false
  }

  const itemsPositions: Position[] = []
  while (itemsPositions.length < 3) {
    const positions = getCellAreaPositions([randomInt(8), randomInt(8)])
    if (
      !areaIsOccupied(positions, walls.flat(1)) &&
      !positionIsLinedUpWithOthers(positions[0], itemsPositions)
    ) {
      itemsPositions.push(positions[0])
    }
  }

  // console.table(items.map((i) => ITEMS[i]))

  return {
    startingAnimals,
    items,
    itemsPositions,
    walls,
  }
}
