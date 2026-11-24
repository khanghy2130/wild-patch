import p5 from 'p5';

new p5((p) => {
  let mx = 0;
  let my = 0;
  let lastTouchTime = 0;

  // @ts-ignore  => allow initiate as {}
  let buttons: Record<ButtonKey, Button> = {};

  const getCanvasSize = (): [number, number] => {
    const HEIGHT_RATIO = 9 / 6; // width: 600; height: 900
    const CANVAS_WIDTH = Math.min(
      window.innerWidth,
      window.innerHeight / HEIGHT_RATIO,
    );
    return [CANVAS_WIDTH, CANVAS_WIDTH * HEIGHT_RATIO];
  };

  function initGame() {
    // reset
  }

  p.setup = async function () {
    const [w, h] = getCanvasSize();
    p.createCanvas(
      w,
      h,
      p.P2D,
      document.getElementById('game-canvas') as HTMLCanvasElement,
    );
    console.log(document.getElementById('game-canvas'));

    p.textAlign(p.CENTER, p.CENTER);
    p.rectMode(p.CENTER);
    p.imageMode(p.CENTER);
    p.angleMode(p.RADIANS);
    p.strokeJoin(p.ROUND);
    p.frameRate(60);

    initGame();

    const font = await p.loadFont('Dangrek-Regular.ttf');
    p.textFont(font);
  };

  p.draw = function () {
    p.clear();

    // rescale canvas and mouse position
    mx = (p.mouseX * 600) / p.width;
    my = (p.mouseY * 600) / p.width;
    p.scale(p.width / 600);

    p.background(20);
  };

  p.mousePressed = () => {};

  p.mouseReleased = () => {};

  p.windowResized = () => {
    const [w, h] = getCanvasSize();
    p.resizeCanvas(w, h);
  };

  function randomInt(start: number, end: number) {
    return Math.floor(Math.random() * end + start);
  }
});
