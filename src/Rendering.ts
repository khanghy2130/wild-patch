import type { GlobalVars } from './sketch'

export default class Rendering {
  readonly GRID_CONFIG = { x: 30, y: 150, size: 540 } as const
  gv: GlobalVars

  constructor(gv: GlobalVars) {
    this.gv = gv
  }

  draw() {
    const { preplacedPositions, walls } = this.gv.dailyData
    const GRID_CONFIG = this.GRID_CONFIG
    const { p } = this.gv
    const cellSize = GRID_CONFIG.size / 9

    p.background(20)

    // renders preplaced positions
    p.noStroke()
    p.fill(80, 150, 100)
    for (const [x, y] of preplacedPositions) {
      p.square(
        GRID_CONFIG.x + (x + 0.5) * cellSize,
        GRID_CONFIG.y + (y + 0.5) * cellSize,
        cellSize,
      )
    }

    // render grid
    p.stroke(230)
    p.strokeWeight(2)
    for (let index = 0; index <= 9; index++) {
      const offset = index * cellSize
      p.line(
        GRID_CONFIG.x + offset,
        GRID_CONFIG.y,
        GRID_CONFIG.x + offset,
        GRID_CONFIG.y + GRID_CONFIG.size,
      )
      p.line(
        GRID_CONFIG.x,
        GRID_CONFIG.y + offset,
        GRID_CONFIG.x + GRID_CONFIG.size,
        GRID_CONFIG.y + offset,
      )
    }

    // render walls
    p.stroke(240, 180, 0)
    p.strokeWeight(10)
    for (const [firstCell, secondCell] of walls) {
      const [x, y] = firstCell

      // same x means horizontal
      if (firstCell[0] === secondCell[0]) {
        p.line(
          GRID_CONFIG.x + x * cellSize,
          GRID_CONFIG.y + (y + 1) * cellSize,
          GRID_CONFIG.x + (x + 1) * cellSize,
          GRID_CONFIG.y + (y + 1) * cellSize,
        )
      }
      // same y means vertical
      else if (firstCell[1] === secondCell[1]) {
        p.line(
          GRID_CONFIG.x + (x + 1) * cellSize,
          GRID_CONFIG.y + y * cellSize,
          GRID_CONFIG.x + (x + 1) * cellSize,
          GRID_CONFIG.y + (y + 1) * cellSize,
        )
      }
    }
  }
}
