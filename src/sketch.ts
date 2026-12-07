import p5 from 'p5'
import { generateDailyData, type DailyData } from './Gameplay'

new p5((p) => {
  const GRID_CONFIG = { x: 30, y: 150, size: 540 }
  let mx = 0
  let my = 0
  let lastTouchTime = 0

  let dailyData: DailyData

  // @ts-ignore  => allow initiate as {}
  let buttons: Record<ButtonKey, Button> = {}

  const getCanvasSize = (): [number, number] => {
    const HEIGHT_RATIO = 9 / 6 // width: 600; height: 900
    const CANVAS_WIDTH = Math.min(
      window.innerWidth,
      window.innerHeight / HEIGHT_RATIO,
    )
    return [CANVAS_WIDTH, CANVAS_WIDTH * HEIGHT_RATIO]
  }

  function initGame() {
    // reset

    dailyData = generateDailyData()
  }

  p.setup = async function () {
    const [w, h] = getCanvasSize()
    p.createCanvas(
      w,
      h,
      p.P2D,
      document.getElementById('game-canvas') as HTMLCanvasElement,
    )

    p.textAlign(p.CENTER, p.CENTER)
    p.rectMode(p.CENTER)
    p.imageMode(p.CENTER)
    p.angleMode(p.RADIANS)
    p.strokeJoin(p.ROUND)
    p.frameRate(60)

    initGame()

    const font = await p.loadFont('Dangrek-Regular.ttf')
    p.textFont(font)
  }

  p.draw = function () {
    p.clear()

    // rescale canvas and mouse position
    mx = (p.mouseX * 600) / p.width
    my = (p.mouseY * 600) / p.width
    p.scale(p.width / 600)

    p.background(20)

    const { itemsPositions, walls } = dailyData
    const cellSize = GRID_CONFIG.size / 9

    // renders items
    p.noStroke()
    p.fill(80, 150, 100)
    for (const [x, y] of itemsPositions) {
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

  p.mousePressed = () => {}

  p.mouseReleased = () => {}

  p.keyPressed = () => {
    /// test
    dailyData = generateDailyData()
  }

  p.windowResized = () => {
    const [w, h] = getCanvasSize()
    p.resizeCanvas(w, h)
  }
})
