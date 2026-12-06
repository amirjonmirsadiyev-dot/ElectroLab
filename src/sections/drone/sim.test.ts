import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { CENTERED, createDrone, DRONE, GRAVITY, passedRing, readings, step, type Sticks, type World } from './sim'

const still: World = { wind: new Vector3(), gust: 0, obstacles: [] }
const DT = 1 / 240

function fly(seconds: number, sticks: Sticks, mode: 'easy' | 'pro' = 'easy', world = still, drone = createDrone()) {
  for (let t = 0; t < seconds; t += DT) step(drone, sticks, mode, world, DT)
  return drone
}

describe('drone physics', () => {
  it('stays on the ground with the motors resting until throttle is given', () => {
    const drone = fly(2, CENTERED)
    expect(drone.position.y).toBeLessThan(0.1)
    expect(drone.motors.every((m) => m === 0)).toBe(true)
    expect(drone.charge).toBe(1)
  })

  it('climbs with throttle and then holds its height in easy mode', () => {
    const drone = fly(2, { ...CENTERED, throttle: 1 })
    const climbed = drone.position.y
    expect(climbed).toBeGreaterThan(4)
    fly(4, CENTERED, 'easy', still, drone)
    expect(Math.abs(drone.position.y - climbed)).toBeLessThan(2.5)
    expect(Math.abs(drone.velocity.y)).toBeLessThan(0.3)
    expect(drone.crashed).toBeNull()
  })

  it('hovers when the four pushes match its weight', () => {
    const drone = fly(3, { ...CENTERED, throttle: 0.6 })
    fly(3, CENTERED, 'easy', still, drone)
    const push = drone.motors.reduce((a, b) => a + b, 0)
    expect(push).toBeCloseTo(DRONE.mass * GRAVITY, 0)
  })

  it('tips its nose down to fly forward, along −z', () => {
    const drone = fly(2, { ...CENTERED, throttle: 1 })
    fly(3, { ...CENTERED, pitch: 1 }, 'easy', still, drone)
    expect(drone.velocity.z).toBeLessThan(-5)
    expect(readings(drone, still).pitch).toBeLessThan(0)
    expect(drone.crashed).toBeNull()
  })

  it('lands softly when the stick is held down in easy mode', () => {
    const drone = fly(3, { ...CENTERED, throttle: 1 })
    fly(10, { ...CENTERED, throttle: -1 }, 'easy', still, drone)
    expect(drone.crashed).toBeNull()
    expect(drone.onGround).toBe(true)
  })

  it('crashes when it falls with the motors off', () => {
    const drone = fly(3, { ...CENTERED, throttle: 1 }, 'easy')
    fly(4, { ...CENTERED, throttle: -1 }, 'pro', still, drone)
    expect(drone.crashed).toBe('hard')
  })

  it('is pushed downwind', () => {
    const windy: World = { wind: new Vector3(6, 0, 0), gust: 0, obstacles: [] }
    const drone = fly(2, { ...CENTERED, throttle: 1 }, 'pro', windy)
    expect(drone.velocity.x).toBeGreaterThan(0)
  })

  it('uses up its battery while flying', () => {
    const drone = fly(30, { ...CENTERED, throttle: 0.2 })
    expect(drone.charge).toBeLessThan(0.95)
    expect(drone.charge).toBeGreaterThan(0.8)
  })

  it('counts a ring only when it is flown through', () => {
    const center = new Vector3(0, 5, -10)
    const normal = new Vector3(0, 0, 1)
    expect(passedRing(new Vector3(0, 5, -9), new Vector3(0, 5, -11), center, normal, 2)).toBe(true)
    expect(passedRing(new Vector3(4, 5, -9), new Vector3(4, 5, -11), center, normal, 2)).toBe(false)
    expect(passedRing(new Vector3(0, 5, -8), new Vector3(0, 5, -9), center, normal, 2)).toBe(false)
  })
})
