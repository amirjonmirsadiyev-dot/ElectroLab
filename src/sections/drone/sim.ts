import { Euler, MathUtils, Quaternion, Vector3 } from 'three'

/*
 * A quadcopter in plain physics, separate from any drawing so it can be
 * tested. Four motors in an X push along the body's up axis; a flight
 * computer turns the pilot's sticks into four motor commands, as a real one
 * does; gravity, quadratic air drag, gusting wind and a battery whose voltage
 * sags as it empties act on the result. Everything is in SI units, with
 * three.js axes: y is up and the drone's nose points along −z.
 */

export const GRAVITY = 9.81

/** A racing-class drone of about 1.2 kg, 1500 mAh 3S battery. */
export const DRONE = {
  mass: 1.2,
  /** distance from the middle to each motor, m */
  arm: 0.23,
  /** moments of inertia about the body x (pitch), y (yaw) and z (roll) axes, kg·m² */
  inertia: new Vector3(0.012, 0.022, 0.012),
  /** most push one motor gives on a full battery, N */
  maxThrust: 7.2,
  /** how fast a motor follows its command, s */
  motorLag: 0.045,
  /** reaction torque of a propeller per newton of push, m */
  yawMoment: 0.035,
  /** quadratic air drag, N per (m/s)² */
  drag: new Vector3(0.09, 0.16, 0.09),
  /** angular drag, N·m per (rad/s) */
  spinDrag: 0.004,
  /** usable battery energy, J (11.1 V × 1.5 Ah) */
  battery: 11.1 * 1.5 * 3600,
  /** electrical power for a push T on one motor: k · T^1.5, W */
  powerFactor: 9.5,
  /** steepest tilt the flight computer will ask for, rad */
  maxTilt: 32 * MathUtils.DEG2RAD,
  /** fastest climb and fall in easy mode, m/s */
  maxClimb: 4,
  /** fastest flight in easy mode, m/s */
  maxSpeed: 11,
  /** fastest turn, rad/s */
  maxYawRate: 2.6,
} as const

export type FlightMode = 'easy' | 'pro'

/** The pilot's sticks, each from −1 to 1. In pro mode `throttle` runs from −1 (off) to 1 (full). */
export type Sticks = { throttle: number; yaw: number; pitch: number; roll: number }

export const CENTERED: Sticks = { throttle: 0, yaw: 0, pitch: 0, roll: 0 }

export type CrashCause = 'hard' | 'tilt' | 'obstacle'

export type DroneState = {
  position: Vector3
  velocity: Vector3
  orientation: Quaternion
  /** body rates about its own x, y, z axes, rad/s */
  spin: Vector3
  /** the push each motor gives right now, N: front-right, front-left, rear-left, rear-right */
  motors: [number, number, number, number]
  /** the heading the flight computer holds, rad */
  heading: number
  /** 0 to 1 */
  charge: number
  onGround: boolean
  crashed: CrashCause | null
  /** seconds since take-off */
  time: number
}

/** A solid box the drone can hit: buildings, trees' trunks. */
export type Obstacle = { min: Vector3; max: Vector3 }

export type World = {
  /** steady wind, m/s */
  wind: Vector3
  /** how strong the gusts are, m/s */
  gust: number
  obstacles: readonly Obstacle[]
  /** height of the ground under a point */
  groundAt?: (x: number, z: number) => number
}

const D = DRONE.arm / Math.SQRT2
/** where the motors sit in the body (x right, z back) and which way each propeller turns */
const MOTORS = [
  { x: D, z: -D, turn: 1 },
  { x: -D, z: -D, turn: -1 },
  { x: -D, z: D, turn: 1 },
  { x: D, z: D, turn: -1 },
] as const

export function createDrone(at = new Vector3(0, 0, 0), heading = 0): DroneState {
  return {
    position: at.clone(),
    velocity: new Vector3(),
    orientation: new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), heading),
    spin: new Vector3(),
    motors: [0, 0, 0, 0],
    heading,
    charge: 1,
    onGround: true,
    crashed: null,
    time: 0,
  }
}

/** How much push the battery still allows: a tired battery's voltage sags. */
export const thrustLimit = (charge: number) => DRONE.maxThrust * (charge <= 0 ? 0 : 0.72 + 0.28 * charge)

/** The wind at a moment: the steady part plus slow, smooth gusts. */
export function windAt(world: World, time: number, out = new Vector3()) {
  const g = world.gust
  return out.set(
    world.wind.x + g * (Math.sin(time * 0.53) * 0.6 + Math.sin(time * 1.7 + 1) * 0.4),
    g * 0.25 * Math.sin(time * 0.9 + 2),
    world.wind.z + g * (Math.sin(time * 0.71 + 3) * 0.6 + Math.sin(time * 2.3) * 0.4),
  )
}

const up = new Vector3()
const tmp = new Vector3()
const tmp2 = new Vector3()
const relative = new Vector3()
const want = new Quaternion()
const error = new Quaternion()
const inverse = new Quaternion()
const euler = new Euler(0, 0, 0, 'YXZ')
const delta = new Quaternion()

/**
 * The flight computer: from the sticks to the four motor commands, in
 * newtons. Easy mode holds the height and the speed the sticks ask for; pro
 * mode passes the throttle through and only keeps the drone at the tilt asked for.
 */
export function flightComputer(
  state: DroneState,
  sticks: Sticks,
  mode: FlightMode,
  dt: number,
  /** height above the ground, for the gentle landing in easy mode */
  altitude = Infinity,
): [number, number, number, number] {
  const limit = thrustLimit(state.charge)
  const tilt = up.set(0, 1, 0).applyQuaternion(state.orientation).y

  state.heading -= sticks.yaw * DRONE.maxYawRate * dt
  const sin = Math.sin(state.heading)
  const cos = Math.cos(state.heading)

  let pitch: number
  let roll: number
  let total: number
  if (mode === 'easy') {
    // the sticks ask for a speed; the computer tilts to reach it and levels off to stop
    const forward = sticks.pitch * DRONE.maxSpeed
    const right = sticks.roll * DRONE.maxSpeed
    // speeds the drone has now, along its heading
    const vForward = -state.velocity.x * sin - state.velocity.z * cos
    const vRight = state.velocity.x * cos - state.velocity.z * sin
    const aForward = MathUtils.clamp((forward - vForward) * 1.6, -8, 8)
    const aRight = MathUtils.clamp((right - vRight) * 1.6, -8, 8)
    pitch = -Math.atan(aForward / GRAVITY)
    roll = -Math.atan(aRight / GRAVITY)
    // close to the ground the computer slows the fall, so a landing is always soft
    const climb = Math.max(sticks.throttle * DRONE.maxClimb, -(0.6 + altitude * 1.1))
    const lift = DRONE.mass * (GRAVITY + MathUtils.clamp((climb - state.velocity.y) * 3.2, -GRAVITY * 0.85, 12))
    // standing on the ground with the stick down, the motors rest
    total = state.onGround && sticks.throttle <= 0.05 ? 0 : lift / Math.max(0.55, tilt)
  } else {
    pitch = -sticks.pitch * DRONE.maxTilt
    roll = -sticks.roll * DRONE.maxTilt
    total = ((sticks.throttle + 1) / 2) * 4 * limit
  }
  pitch = MathUtils.clamp(pitch, -DRONE.maxTilt, DRONE.maxTilt)
  roll = MathUtils.clamp(roll, -DRONE.maxTilt, DRONE.maxTilt)

  // the attitude asked for, then the turn that takes the drone there, in its own axes
  want.setFromEuler(euler.set(pitch, state.heading, roll, 'YXZ'))
  error.copy(inverse.copy(state.orientation).invert()).multiply(want)
  if (error.w < 0) error.set(-error.x, -error.y, -error.z, -error.w)
  const I = DRONE.inertia
  // a stiff, well-damped loop: about 12 rad/s for pitch and roll, 5 rad/s for heading
  const torque = tmp.set(
    I.x * (2 * error.x * 144 - 2 * 0.85 * 12 * state.spin.x),
    I.y * (2 * error.y * 25 - 2 * 1 * 5 * state.spin.y),
    I.z * (2 * error.z * 144 - 2 * 0.85 * 12 * state.spin.z),
  )

  // the mixer: share the total push and the three torques among the motors
  const commands = MOTORS.map(
    (m) => total / 4 + (torque.x * -m.z) / (4 * D * D) + (torque.z * m.x) / (4 * D * D) + (torque.y * m.turn) / (4 * DRONE.yawMoment),
  )
  return commands.map((c) => MathUtils.clamp(c, 0, limit)) as [number, number, number, number]
}

const hitsObstacle = (p: Vector3, o: Obstacle, r = DRONE.arm) =>
  p.x > o.min.x - r && p.x < o.max.x + r && p.y > o.min.y - r * 0.5 && p.y < o.max.y + r * 0.5 && p.z > o.min.z - r && p.z < o.max.z + r

/** Moves the drone on by `dt` seconds. Call it at a fixed step (1/240 s works well). */
export function step(state: DroneState, sticks: Sticks, mode: FlightMode, world: World, dt: number) {
  if (state.crashed) {
    // a crashed drone only settles: no motors, it slides to a stop
    state.motors = [0, 0, 0, 0]
    state.velocity.multiplyScalar(Math.max(0, 1 - 4 * dt))
    state.spin.multiplyScalar(Math.max(0, 1 - 4 * dt))
    return state
  }
  const ground = world.groundAt?.(state.position.x, state.position.z) ?? 0
  const command = state.charge > 0 ? flightComputer(state, sticks, mode, dt, state.position.y - ground) : [0, 0, 0, 0]
  const follow = 1 - Math.exp(-dt / DRONE.motorLag)
  for (let i = 0; i < 4; i++) state.motors[i] += (command[i] - state.motors[i]) * follow
  const push = state.motors[0] + state.motors[1] + state.motors[2] + state.motors[3]

  // the battery: each motor takes power for the push it gives
  const power = state.motors.reduce((sum, t) => sum + DRONE.powerFactor * Math.pow(t, 1.5), 0) + 2
  if (push > 0.05) state.charge = Math.max(0, state.charge - (power * dt) / DRONE.battery)

  // forces in the world: the push along the body's up axis, gravity, and drag against the moving air
  up.set(0, 1, 0).applyQuaternion(state.orientation)
  const force = tmp2.copy(up).multiplyScalar(push)
  force.y -= DRONE.mass * GRAVITY
  relative.copy(state.velocity).sub(windAt(world, state.time, tmp))
  const speed = relative.length()
  force.x -= DRONE.drag.x * speed * relative.x
  force.y -= DRONE.drag.y * speed * relative.y
  force.z -= DRONE.drag.z * speed * relative.z
  state.velocity.addScaledVector(force, dt / DRONE.mass)

  // turning: the motors' torques about the body's own axes
  const I = DRONE.inertia
  let tx = 0
  let ty = 0
  let tz = 0
  MOTORS.forEach((m, i) => {
    tx += -m.z * state.motors[i]
    tz += m.x * state.motors[i]
    ty += m.turn * DRONE.yawMoment * state.motors[i]
  })
  state.spin.x += ((tx - DRONE.spinDrag * state.spin.x) / I.x) * dt
  state.spin.y += ((ty - DRONE.spinDrag * state.spin.y) / I.y) * dt
  state.spin.z += ((tz - DRONE.spinDrag * state.spin.z) / I.z) * dt
  const angle = state.spin.length() * dt
  if (angle > 0) {
    delta.setFromAxisAngle(tmp.copy(state.spin).normalize(), angle)
    state.orientation.multiply(delta).normalize()
  }

  state.position.addScaledVector(state.velocity, dt)
  if (!state.onGround) state.time += dt

  // the ground: a soft landing stops, a hard or sideways one is a crash
  const bottom = ground + 0.06
  if (state.position.y <= bottom) {
    const falling = -state.velocity.y
    const level = up.y
    const sideways = Math.hypot(state.velocity.x, state.velocity.z)
    if (!state.onGround && (falling > 3.2 || sideways > 5)) state.crashed = 'hard'
    else if (!state.onGround && level < 0.7) state.crashed = 'tilt'
    state.position.y = bottom
    if (state.velocity.y < 0) state.velocity.y = 0
    // friction on the ground and the legs keep it upright
    state.velocity.x *= Math.max(0, 1 - 10 * dt)
    state.velocity.z *= Math.max(0, 1 - 10 * dt)
    state.spin.multiplyScalar(Math.max(0, 1 - 20 * dt))
    if (!state.crashed && push < DRONE.mass * GRAVITY) {
      // standing on its legs: settle level, keeping the heading
      euler.setFromQuaternion(state.orientation, 'YXZ')
      state.orientation.setFromEuler(euler.set(0, euler.y, 0, 'YXZ'))
    }
    state.onGround = push < DRONE.mass * GRAVITY * 1.02
  } else if (state.position.y > bottom + 0.02) {
    state.onGround = false
  }

  for (const o of world.obstacles) {
    if (hitsObstacle(state.position, o)) {
      state.crashed = 'obstacle'
      state.velocity.multiplyScalar(-0.2)
      break
    }
  }
  return state
}

/** Height above the ground, speed and tilt for the instruments. */
export function readings(state: DroneState, world: World) {
  const ground = world.groundAt?.(state.position.x, state.position.z) ?? 0
  euler.setFromQuaternion(state.orientation, 'YXZ')
  return {
    altitude: Math.max(0, state.position.y - ground - 0.06),
    speed: state.velocity.length(),
    climb: state.velocity.y,
    pitch: euler.x,
    roll: euler.z,
    heading: euler.y,
  }
}

/**
 * True when the drone went through a ring between two moments: it crossed
 * the ring's plane inside its radius.
 */
export function passedRing(from: Vector3, to: Vector3, center: Vector3, normal: Vector3, radius: number) {
  const a = tmp.copy(from).sub(center).dot(normal)
  const b = tmp.copy(to).sub(center).dot(normal)
  if (a === b || Math.sign(a) === Math.sign(b)) return false
  const t = a / (a - b)
  const hit = tmp.copy(from).lerp(to, t)
  return hit.distanceTo(center) <= radius
}
