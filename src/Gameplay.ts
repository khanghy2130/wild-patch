import type { Position } from './utils'
import type { Animal, Item } from './data'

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
