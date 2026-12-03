import { randomInt, type Position } from './utils'
import { ANIMALS, ITEMS, type Animal, type Item } from './data'

type CellValue = Animal['habitat'] | null
type PlaceItem = {
  item: Item
  pos: Position
}
// positions of 2 squares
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

// only generate compact data to be initialized later
export function generateDailyData(): {
  startingAnimals: number[] // 4 indices
  startingItems: number[] // 3 indices
  startingItemsPositons: Position[] // 3 positons
  rewardItems: number[] // 6 indices (cannot match habitat/target)
  walls: Wall[]
} {
  const startingAnimals: number[] = []
  while (startingAnimals.length < 4) {
    const randomIndex = randomInt(ANIMALS.length)
    if (!startingAnimals.includes(randomIndex)) {
      startingAnimals.push(randomIndex)
    }
  }

  const rewardItems: number[] = []
  // enforce getting 3 unique habitats for each habitat tracker
  const habitatTracker1: Animal['habitat'][] = []
  const habitatTracker2: Animal['habitat'][] = []
  let protect = 0
  while (rewardItems.length < 6 && protect < 1000) {
    protect++
    const randomIndex = randomInt(ITEMS.length)
    const itemObject = ITEMS[randomIndex]
    // check each item by order to avoid matching habitat/target.
    // order: Water, Plain, Forest, Small, Medium, Big.
    if (rewardItems.length === 0) {
      // skip first tracker1 check
      if (itemObject.habitat !== 'WATER') {
        rewardItems.push(randomIndex)
        habitatTracker1.push(itemObject.habitat)
      }
    } else if (rewardItems.length === 1) {
      // if first one in tracker is PLAIN, this one MUST NOT be WATER because that leads to FOREST getting FOREST
      if (habitatTracker1[0] === 'PLAIN' && itemObject.habitat === 'WATER')
        continue
      if (
        itemObject.habitat !== 'PLAIN' &&
        !habitatTracker1.includes(itemObject.habitat)
      ) {
        rewardItems.push(randomIndex)
        habitatTracker1.push(itemObject.habitat)
      }
    } else if (rewardItems.length === 2) {
      if (
        itemObject.habitat !== 'FOREST' &&
        !habitatTracker1.includes(itemObject.habitat)
      ) {
        rewardItems.push(randomIndex)
        // skip last tracker1 push
      }
    } else if (rewardItems.length === 3) {
      // skip first tracker2 check
      if (itemObject.target !== 'SMALL') {
        rewardItems.push(randomIndex)
        habitatTracker2.push(itemObject.habitat)
      }
    } else if (rewardItems.length === 4) {
      if (
        itemObject.target !== 'MEDIUM' &&
        !habitatTracker2.includes(itemObject.habitat)
      ) {
        rewardItems.push(randomIndex)
        habitatTracker2.push(itemObject.habitat)
      }
    } else if (rewardItems.length === 5) {
      if (
        itemObject.target !== 'BIG' &&
        !habitatTracker2.includes(itemObject.habitat)
      ) {
        rewardItems.push(randomIndex)
        // skip last tracker2 push
      }
    }
  }

  const startingItems: number[] = []
  const habitatTracker3: Animal['habitat'][] = []
  while (startingItems.length < 3 && protect < 1000) {
    protect++
    const randomIndex = randomInt(ITEMS.length)
    const itemHabitat = ITEMS[randomIndex].habitat
    // also must not be already in reward items
    if (
      !rewardItems.includes(randomIndex) &&
      !startingItems.includes(randomIndex) &&
      !habitatTracker3.includes(itemHabitat)
    ) {
      startingItems.push(randomIndex)
      habitatTracker3.push(itemHabitat)
    }
  }

  const startingItemsPositons: Position[] = []
  // must not adj to other starting items

  const walls: Wall[] = []
  // each wall cell must not be adj to starting items or different walls

  ////
  console.table(rewardItems.map((i) => ITEMS[i]))
  console.table(startingItems.map((i) => ITEMS[i]))

  if (protect > 900) throw 'infinite loop while picking items'
  return {
    startingAnimals,
    startingItems,
    startingItemsPositons,
    rewardItems,
    walls,
  }
}
