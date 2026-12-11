import p5 from 'p5'
import Gameplay, { generateDailyData, type DailyData } from './Gameplay'
import Rendering from './Rendering'

type DummyButton = null

type ButtonKey = 'button1' | 'button2'

export type GlobalVars = {
  p: p5
  mx: number
  my: number
  lastTouchTime: number
  dailyData: DailyData
  buttons: Record<ButtonKey, DummyButton>

  gameplay: Gameplay
  rendering: Rendering
}

new p5((p) => {
  const gv: GlobalVars = {
    p: p,
    mx: 0,
    my: 0,
    lastTouchTime: 0,

    // to be initialized right after
    dailyData: null!,
    gameplay: null!,
    rendering: null!,
    buttons: null!,
  }

  gv.dailyData = generateDailyData()
  gv.gameplay = new Gameplay(gv)
  gv.rendering = new Rendering(gv)

  gv.buttons = {
    button1: null,
    button2: null,
  }

  const getCanvasSize = (): [number, number] => {
    const HEIGHT_RATIO = 9 / 6 // width: 600; height: 900
    const CANVAS_WIDTH = Math.min(
      window.innerWidth,
      window.innerHeight / HEIGHT_RATIO,
    )
    return [CANVAS_WIDTH, CANVAS_WIDTH * HEIGHT_RATIO]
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

    const font = await p.loadFont('Dangrek-Regular.ttf')
    p.textFont(font)
  }

  p.draw = function () {
    p.clear()

    // rescale canvas and mouse position
    gv.mx = (p.mouseX * 600) / p.width
    gv.my = (p.mouseY * 600) / p.width
    p.scale(p.width / 600)

    gv.rendering.draw()
  }

  p.mousePressed = () => {}

  p.mouseReleased = () => {}

  p.keyPressed = () => {
    /// test
    // gv.dailyData = generateDailyData()
    // gv.gameplay.setup()
    console.log(
      gv.gameplay.queue1[0].animal.name,
      gv.gameplay.queue1[1].animal.name,
    )
    gv.gameplay.consumePatch(1)
    console.log(
      gv.gameplay.queue1[0].animal.name,
      gv.gameplay.queue1[1].animal.name,
    )
  }

  p.windowResized = () => {
    const [w, h] = getCanvasSize()
    p.resizeCanvas(w, h)
  }
})
