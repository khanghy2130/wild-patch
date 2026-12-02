export type Position = [number, number]

export function randomInt(start: number, end: number) {
  return Math.floor(Math.random() * end + start)
}
