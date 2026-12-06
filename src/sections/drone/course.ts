import { Vector3 } from 'three'
import type { Obstacle } from './sim'

/*
 * The flying field: a landing pad in the middle, a loop of rings around a
 * tower, a few buildings and a scattered wood. Built once, the same every
 * time, so a pilot can learn the course and beat their time.
 */

export const RING_RADIUS = 2.3

const POINTS = [
  new Vector3(0, 4, -18),
  new Vector3(12, 6.5, -34),
  new Vector3(31, 9, -30),
  new Vector3(38, 5, -12),
  new Vector3(30, 11, 6),
  new Vector3(12, 7, 15),
  new Vector3(-8, 4, 8),
]

export type Ring = { center: Vector3; normal: Vector3 }

/** Each ring faces along the line from the one before it to the one after it. */
export const RINGS: readonly Ring[] = POINTS.map((center, i) => {
  const before = i === 0 ? new Vector3(0, 2, 0) : POINTS[i - 1]
  const after = i === POINTS.length - 1 ? new Vector3(0, 2, 0) : POINTS[i + 1]
  return { center, normal: after.clone().sub(before).normalize() }
})

export type Building = { x: number; z: number; w: number; d: number; h: number; color: string }

export const BUILDINGS: readonly Building[] = [
  { x: 18, z: -12, w: 5, d: 5, h: 13, color: '#cbd5e1' },
  { x: -26, z: -22, w: 9, d: 8, h: 15, color: '#e2e8f0' },
  { x: -34, z: -4, w: 7, d: 10, h: 8, color: '#fde68a' },
  { x: 52, z: -42, w: 10, d: 9, h: 21, color: '#bfdbfe' },
  { x: 58, z: 4, w: 8, d: 8, h: 11, color: '#fecaca' },
  { x: -28, z: 30, w: 10, d: 7, h: 9, color: '#e9d5ff' },
  { x: 30, z: 36, w: 8, d: 12, h: 14, color: '#e2e8f0' },
  { x: 2, z: -58, w: 14, d: 8, h: 18, color: '#d1fae5' },
]

/** A small, repeatable random number source, so the wood grows the same way each time. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

function distanceToPath(x: number, z: number) {
  const path = [new Vector3(0, 0, 0), ...POINTS, new Vector3(0, 0, 0)]
  let best = Infinity
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i]
    const b = path[i + 1]
    const abx = b.x - a.x
    const abz = b.z - a.z
    const t = Math.max(0, Math.min(1, ((x - a.x) * abx + (z - a.z) * abz) / (abx * abx + abz * abz)))
    best = Math.min(best, Math.hypot(x - (a.x + abx * t), z - (a.z + abz * t)))
  }
  return best
}

export type Tree = { x: number; z: number; height: number; kind: 0 | 1 }

export const TREES: readonly Tree[] = (() => {
  const random = seeded(7)
  const trees: Tree[] = []
  while (trees.length < 140) {
    const x = (random() - 0.5) * 180
    const z = (random() - 0.5) * 180
    if (distanceToPath(x, z) < 7 || Math.hypot(x, z) < 10) continue
    if (BUILDINGS.some((b) => Math.abs(x - b.x) < b.w / 2 + 2 && Math.abs(z - b.z) < b.d / 2 + 2)) continue
    trees.push({ x, z, height: 3.5 + random() * 4, kind: random() < 0.55 ? 0 : 1 })
  }
  return trees
})()

/** Everything solid the drone can fly into. */
export const OBSTACLES: readonly Obstacle[] = [
  ...BUILDINGS.map((b) => ({
    min: new Vector3(b.x - b.w / 2, 0, b.z - b.d / 2),
    max: new Vector3(b.x + b.w / 2, b.h, b.z + b.d / 2),
  })),
  ...TREES.map((t) => {
    const r = t.kind === 0 ? t.height * 0.22 : t.height * 0.2
    return { min: new Vector3(t.x - r, 0, t.z - r), max: new Vector3(t.x + r, t.height, t.z + r) }
  }),
]

/** The pad the drone starts from and should land on at the end. */
export const PAD = { x: 0, z: 0, radius: 2.2 }
