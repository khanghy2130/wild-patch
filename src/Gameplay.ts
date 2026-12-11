import { randomInt, type Position } from './utils'
import {
  ANIMALS,
  ORDERED_SETS,
  UPGRADES,
  type Animal,
  type Upgrade,
} from './data'
import type { GlobalVars } from './sketch'

type MapCell = Animal['habitat'] | null
type SuperResourceBonus = {
  habitat: Animal['habitat']
  pos: Position
  amount: number
}
// positions of 2 cells (horizontal: top & bottom; vertical: left & right)
export type Wall = [Position, Position]

// shape blueprint
type ShapeInfo = {
  cells: Position[]
  offset: Position
}

type TagsSet = {
  requiredTag: Animal['habitat'] | Animal['size']
  upgrade: Upgrade
  counter: number
}

type LivePatch = {
  animal: Animal
  shapeInfo: ShapeInfo
  strength: number
}

export default class Gameplay {
  readonly SHAPE_INFOS: Record<Animal['shape'], ShapeInfo> = {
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

  gv: GlobalVars

  // all below are set up in initializeDailyData()
  map2D!: MapCell[][] // map2D[y][x]
  animalsPool!: Animal[]
  superResourceBonuses!: SuperResourceBonus[]
  walls!: Wall[]
  tagSets!: TagsSet[]
  queue1!: [LivePatch, LivePatch]
  queue2!: [LivePatch, LivePatch]

  patchesCounter: number = 0

  constructor(gv: GlobalVars) {
    this.gv = gv
    this.setup()
  }

  setup(): void {
    this.initializeDailyData()
    this.patchesCounter = 0
  }

  initializeDailyData(): void {
    const dailyData = this.gv.dailyData

    // initialize 9x9 array of null values
    this.map2D = Array.from({ length: 9 }, () => Array<MapCell>(9).fill(null))

    // walls
    this.walls = dailyData.walls.slice()

    // preplaced positions
    const PREPLACED_HABITATS: Animal['habitat'][] = ['WATER', 'PLAIN', 'FOREST']
    this.superResourceBonuses = []
    for (let i = 0; i < dailyData.preplacedPositions.length; i++) {
      const pos = dailyData.preplacedPositions[i]
      // set habitats on map
      this.map2D[pos[1]][pos[0]] = PREPLACED_HABITATS[i]
      this.superResourceBonuses.push({
        pos,
        habitat: PREPLACED_HABITATS[i],
        amount: 50, // super resource starting amount
      })
    }

    // upgrades
    this.tagSets = dailyData.upgrades.map((upgradeIndex, i) => ({
      requiredTag: ORDERED_SETS[i],
      upgrade: UPGRADES[upgradeIndex],
      counter: 0,
    }))

    // patch queues
    this.animalsPool = ANIMALS.slice() // copy new pool
    const startingAnimals: Animal[] = dailyData.startingAnimals.map(
      (i) => ANIMALS[i],
    )
    const animalIndicesSorted = dailyData.startingAnimals
      .slice()
      .sort((a, b) => b - a)
    // remove starting animals from pool, from big to small indices to preserve the order
    for (let i = 0; i < animalIndicesSorted.length; i++) {
      this.animalsPool.splice(animalIndicesSorted[i], 1)
    }
    // set to queues
    this.queue1 = [
      this.generateLivePatch(startingAnimals[0]),
      this.generateLivePatch(startingAnimals[1]),
    ]
    this.queue2 = [
      this.generateLivePatch(startingAnimals[2]),
      this.generateLivePatch(startingAnimals[3]),
    ]

    console.table(this.map2D)
    console.table(dailyData.upgrades.map((i) => UPGRADES[i]))
    console.log(this.queue1)
    console.log(this.queue2)
  }

  generateLivePatch(preselectedAnimal?: Animal): LivePatch {
    let selectedAnimal: Animal
    if (preselectedAnimal) {
      // already removed from pool durng initialization
      selectedAnimal = preselectedAnimal
    } else {
      // failsafe for no animals in pool
      if (this.animalsPool.length === 0) {
        selectedAnimal = ANIMALS[0]
      } else {
        // pick random from pool then remove from pool
        const randomIndex = randomInt(this.animalsPool.length)
        selectedAnimal = this.animalsPool[randomIndex]
        this.animalsPool.splice(randomIndex, 1) // remove from pool
      }
    }

    return {
      animal: selectedAnimal,
      shapeInfo: this.SHAPE_INFOS[selectedAnimal.shape],
      strength: this.getAnimalStrength(selectedAnimal),
    }
  }

  getAnimalStrength(animal: Animal): number {
    return 1
  }

  consumePatch(queueNumber: 1 | 2): void {
    this.patchesCounter++

    // update queue: replace used patch with following one, then get a new following patch.
    const queue = queueNumber === 1 ? this.queue1 : this.queue2
    const consumedAnimalLivePatch = queue[0]
    queue[0] = queue[1]
    queue[1] = this.generateLivePatch()

    // update tag sets
    for (let i = 0; i < this.tagSets.length; i++) {
      const tagSet = this.tagSets[i]
      if (tagSet.counter < 3) {
        if (
          tagSet.requiredTag === consumedAnimalLivePatch.animal.habitat ||
          tagSet.requiredTag === consumedAnimalLivePatch.animal.size
        ) {
          tagSet.counter++
          // todo: if counter is now 3, update all existing patches strength
        }
      }
    }
  }
}

export type DailyData = {
  startingAnimals: number[] // 4 indices
  upgrades: number[] // 6 indices
  preplacedPositions: Position[] // 3 positons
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

  const upgrades: number[] = []

  const UPGRADES_COPY: (Upgrade | null)[] = UPGRADES.slice()
  while (upgrades.length < 6) {
    const randomIndex = randomInt(UPGRADES_COPY.length)
    const upgradeObject = UPGRADES_COPY[randomIndex]
    // not allowing target matching set
    if (
      upgradeObject &&
      upgradeObject.target !== ORDERED_SETS[upgrades.length]
    ) {
      upgrades.push(randomIndex)
      UPGRADES_COPY[randomIndex] = null // easily ignored next time this index is picked
    }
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

  let preplacedPositions: Position[] = []
  let safeResetCounter = 0
  while (preplacedPositions.length < 3) {
    // safe reset
    if (safeResetCounter++ > 100) {
      preplacedPositions = []
      safeResetCounter = 0
    }

    const positions = getCellAreaPositions([randomInt(8), randomInt(8)])
    if (
      !areaIsOccupied(positions, walls.flat(1)) &&
      !positionIsLinedUpWithOthers(positions[0], preplacedPositions)
    ) {
      preplacedPositions.push(positions[0])
    }
  }

  return {
    startingAnimals,
    upgrades,
    preplacedPositions,
    walls,
  }
}
