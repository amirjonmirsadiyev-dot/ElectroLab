import { Sky } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { BUILDINGS, PAD, RING_RADIUS, RINGS, TREES } from './course'
import { DRONE, passedRing, step, thrustLimit, type DroneState, type FlightMode, type Sticks, type World } from './sim'

/*
 * The 3D field and the drone in it. The physics runs here, at a fixed
 * 240 steps a second whatever the screen's frame rate, and the page reads the
 * results through the shared `game` object.
 */

export type CameraMode = 'chase' | 'fpv' | 'ground'
export type Phase = 'menu' | 'flying' | 'crashed' | 'empty' | 'finished'

/** State the page and the 3D world share without re-rendering on every frame. */
export type Game = {
  drone: DroneState
  sticks: Sticks
  mode: FlightMode
  world: World
  camera: CameraMode
  phase: Phase
  /** next ring to fly through; equal to RINGS.length when all are done */
  ring: number
  course: boolean
  /** seconds the course took, once finished */
  result: number | null
}

const STEP = 1 / 240

/* ---- textures made in code, no image files ---- */

function grassTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#5f8f3e'
  ctx.fillRect(0, 0, size, size)
  // blades and patches of different greens
  for (let i = 0; i < 9000; i++) {
    const g = 110 + Math.random() * 70
    ctx.fillStyle = `rgba(${60 + Math.random() * 40},${g},${40 + Math.random() * 30},${0.25 + Math.random() * 0.4})`
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2.5, 1 + Math.random() * 5)
  }
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '120,140,60' : '70,110,45'},0.18)`
    ctx.beginPath()
    ctx.arc(Math.random() * size, Math.random() * size, 20 + Math.random() * 60, 0, Math.PI * 2)
    ctx.fill()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(40, 40)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

function padTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#334155'
  ctx.beginPath()
  ctx.arc(128, 128, 128, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#facc15'
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.arc(128, 128, 110, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = '#f8fafc'
  ctx.font = 'bold 150px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('H', 128, 136)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function windowTexture(color: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 64, 128)
  for (let y = 6; y < 128; y += 16) {
    for (let x = 6; x < 64; x += 16) {
      ctx.fillStyle = Math.random() < 0.25 ? '#fef3c7' : '#64748b'
      ctx.fillRect(x, y, 9, 10)
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/* ---- the field ---- */

function Ground() {
  const grass = useMemo(grassTexture, [])
  const pad = useMemo(padTexture, [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[600, 600]} />
        <meshStandardMaterial map={grass} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PAD.x, 0.02, PAD.z]} receiveShadow>
        <circleGeometry args={[PAD.radius, 48]} />
        <meshStandardMaterial map={pad} roughness={0.7} />
      </mesh>
      {/* far hills, softened by the haze */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const a = (i / 12) * Math.PI * 2
        const r = 190 + (i % 3) * 25
        return (
          <mesh key={i} position={[Math.cos(a) * r, -2, Math.sin(a) * r]} scale={[60 + (i % 4) * 15, 25 + (i % 5) * 8, 50]}>
            <sphereGeometry args={[1, 16, 10]} />
            <meshStandardMaterial color={i % 2 ? '#6b8f5a' : '#5d7f52'} roughness={1} />
          </mesh>
        )
      })}
    </group>
  )
}

function Buildings() {
  return (
    <group>
      {BUILDINGS.map((b, i) => (
        <Building key={i} {...b} />
      ))}
    </group>
  )
}

function Building({ x, z, w, d, h, color }: (typeof BUILDINGS)[number]) {
  const texture = useMemo(() => {
    const t = windowTexture(color)
    t.repeat.set(Math.max(1, Math.round(w / 3)), Math.max(1, Math.round(h / 6)))
    return t
  }, [color, w, h])
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial map={texture} roughness={0.8} />
      </mesh>
      <mesh position={[0, h + 0.15, 0]} castShadow>
        <boxGeometry args={[w + 0.3, 0.3, d + 0.3]} />
        <meshStandardMaterial color="#475569" roughness={0.6} />
      </mesh>
      {/* a red warning light on the roof, as on real tall buildings */}
      <mesh position={[0, h + 0.6, 0]}>
        <sphereGeometry args={[0.18, 12, 8]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}

function Trees() {
  const trunks = useRef<THREE.InstancedMesh>(null)
  const pines = useRef<THREE.InstancedMesh>(null)
  const rounds = useRef<THREE.InstancedMesh>(null)
  const pineTrees = TREES.filter((t) => t.kind === 0)
  const roundTrees = TREES.filter((t) => t.kind === 1)
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const color = new THREE.Color()
    TREES.forEach((t, i) => {
      m.compose(new THREE.Vector3(t.x, t.height * 0.2, t.z), q, new THREE.Vector3(1, t.height * 0.4, 1))
      trunks.current?.setMatrixAt(i, m)
    })
    pineTrees.forEach((t, i) => {
      m.compose(new THREE.Vector3(t.x, t.height * 0.58, t.z), q, new THREE.Vector3(t.height * 0.24, t.height * 0.8, t.height * 0.24))
      pines.current?.setMatrixAt(i, m)
      pines.current?.setColorAt(i, color.setHSL(0.33 + Math.sin(i) * 0.03, 0.45, 0.24 + (i % 5) * 0.015))
    })
    roundTrees.forEach((t, i) => {
      m.compose(new THREE.Vector3(t.x, t.height * 0.62, t.z), q, new THREE.Vector3(t.height * 0.22, t.height * 0.26, t.height * 0.22))
      rounds.current?.setMatrixAt(i, m)
      rounds.current?.setColorAt(i, color.setHSL(0.27 + Math.sin(i * 3) * 0.04, 0.5, 0.3 + (i % 4) * 0.02))
    })
    for (const mesh of [trunks.current, pines.current, rounds.current]) {
      if (!mesh) continue
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }, [pineTrees, roundTrees])
  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, TREES.length]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 1, 7]} />
        <meshStandardMaterial color="#6b4a2f" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={pines} args={[undefined, undefined, pineTrees.length]} castShadow>
        <coneGeometry args={[1, 1, 8]} />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={rounds} args={[undefined, undefined, roundTrees.length]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.9} flatShading />
      </instancedMesh>
    </group>
  )
}

/** The rings of the course: the next one glows, the ones flown through turn green, the rest wait in white. */
function Rings({ game }: { game: RefObject<Game> }) {
  const materials = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  const groups = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }) => {
    const g = game.current
    RINGS.forEach((_, i) => {
      const material = materials.current[i]
      const group = groups.current[i]
      if (!material || !group) return
      group.visible = g.course
      const done = i < g.ring
      const next = i === g.ring
      material.color.set(done ? '#22c55e' : next ? '#f59e0b' : '#e2e8f0')
      material.emissive.set(done ? '#16a34a' : next ? '#f59e0b' : '#000000')
      material.emissiveIntensity = next ? 0.8 + Math.sin(clock.elapsedTime * 5) * 0.4 : done ? 0.4 : 0
      material.opacity = done ? 0.45 : 1
    })
  })
  return (
    <group>
      {RINGS.map((ring, i) => (
        <group
          key={i}
          ref={(el) => {
            groups.current[i] = el
          }}
        >
          <group position={ring.center} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), ring.normal)}>
            <mesh castShadow>
              <torusGeometry args={[RING_RADIUS, 0.16, 12, 48]} />
              <meshStandardMaterial
                ref={(el) => {
                  materials.current[i] = el
                }}
                transparent
                roughness={0.35}
                metalness={0.2}
              />
            </mesh>
          </group>
          {/* a thin pole down to the ground, so the height can be judged */}
          <mesh position={[ring.center.x, (ring.center.y - RING_RADIUS) / 2, ring.center.z]}>
            <cylinderGeometry args={[0.05, 0.05, Math.max(0.1, ring.center.y - RING_RADIUS), 6]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ---- the drone ---- */

const MOTOR_SPOTS: [number, number][] = [
  [DRONE.arm / Math.SQRT2, -DRONE.arm / Math.SQRT2],
  [-DRONE.arm / Math.SQRT2, -DRONE.arm / Math.SQRT2],
  [-DRONE.arm / Math.SQRT2, DRONE.arm / Math.SQRT2],
  [DRONE.arm / Math.SQRT2, DRONE.arm / Math.SQRT2],
]
const TURN = [1, -1, 1, -1]

function DroneModel({ game }: { game: RefObject<Game> }) {
  const root = useRef<THREE.Group>(null)
  const props = useRef<(THREE.Group | null)[]>([])
  const blades = useRef<(THREE.Mesh | null)[]>([])
  const discs = useRef<(THREE.Mesh | null)[]>([])
  const shadow = useRef<THREE.Mesh>(null)
  const angles = useRef([0, 0, 0, 0])
  const carbon = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.35, metalness: 0.4 }), [])

  useFrame((_, dt) => {
    const g = game.current
    const d = g.drone
    if (!root.current) return
    root.current.position.copy(d.position)
    root.current.quaternion.copy(d.orientation)
    const limit = thrustLimit(1)
    d.motors.forEach((push, i) => {
      const speed = push / limit
      angles.current[i] += TURN[i] * (8 + speed * 260) * dt * (push > 0.01 ? 1 : 0)
      props.current[i]?.rotation.set(0, angles.current[i], 0)
      // fast propellers blur into a see-through disc
      const blur = THREE.MathUtils.clamp((speed - 0.15) * 3, 0, 1)
      if (blades.current[i]) ((blades.current[i]!.material as THREE.MeshStandardMaterial).opacity = 1 - blur * 0.85)
      if (discs.current[i]) ((discs.current[i]!.material as THREE.MeshBasicMaterial).opacity = blur * 0.28)
    })
    if (shadow.current) {
      // a soft shadow on the ground right under the drone, smaller and fainter as it climbs
      const h = Math.max(0, d.position.y)
      shadow.current.position.set(d.position.x, 0.03, d.position.z)
      shadow.current.scale.setScalar(0.9 + h * 0.05)
      ;(shadow.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.45 - h * 0.02)
    }
  })

  return (
    <>
      <group ref={root}>
        {/* the frame: a carbon plate, two crossed arms and a canopy */}
        <mesh material={carbon} castShadow>
          <boxGeometry args={[0.11, 0.018, 0.2]} />
        </mesh>
        {[45, -45].map((deg) => (
          <mesh key={deg} rotation={[0, deg * THREE.MathUtils.DEG2RAD, 0]} material={carbon} castShadow>
            <boxGeometry args={[0.028, 0.014, DRONE.arm * 2]} />
          </mesh>
        ))}
        <mesh position={[0, 0.04, -0.01]} castShadow>
          <boxGeometry args={[0.085, 0.05, 0.14]} />
          <meshStandardMaterial color="#f97316" roughness={0.4} metalness={0.1} />
        </mesh>
        {/* the battery strapped on top */}
        <mesh position={[0, 0.082, 0.01]} castShadow>
          <boxGeometry args={[0.07, 0.034, 0.11]} />
          <meshStandardMaterial color="#0f172a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.082, 0.01]}>
          <boxGeometry args={[0.074, 0.012, 0.02]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
        {/* the camera at the front */}
        <mesh position={[0, 0.03, -0.085]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.035, 0.035, 0.03]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
        <mesh position={[0, 0.03, -0.102]} rotation={[Math.PI / 2 + 0.3, 0, 0]}>
          <cylinderGeometry args={[0.011, 0.011, 0.01, 16]} />
          <meshStandardMaterial color="#60a5fa" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* navigation lights: green at the front, red at the back, like aircraft */}
        <mesh position={[0, 0.0, -0.1]}>
          <sphereGeometry args={[0.009, 8, 6]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={3} />
        </mesh>
        <mesh position={[0, 0.0, 0.1]}>
          <sphereGeometry args={[0.009, 8, 6]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={3} />
        </mesh>
        {/* landing legs */}
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.06, -0.035, 0]}>
            <boxGeometry args={[0.008, 0.05, 0.16]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        ))}
        {MOTOR_SPOTS.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            {/* the motor: a metal bell on a dark stator */}
            <mesh position={[0, 0.012, 0]} castShadow>
              <cylinderGeometry args={[0.022, 0.024, 0.028, 20]} />
              <meshStandardMaterial color="#9ca3af" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.028, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.012, 10]} />
              <meshStandardMaterial color="#e5e7eb" metalness={1} roughness={0.15} />
            </mesh>
            <group
              ref={(el) => {
                props.current[i] = el
              }}
              position={[0, 0.034, 0]}
            >
              <mesh
                ref={(el) => {
                  blades.current[i] = el
                }}
                castShadow
              >
                <boxGeometry args={[0.2, 0.003, 0.018]} />
                <meshStandardMaterial color={i < 2 ? '#e2e8f0' : '#0f172a'} transparent roughness={0.4} />
              </mesh>
              <mesh
                ref={(el) => {
                  discs.current[i] = el
                }}
                rotation={[-Math.PI / 2, 0, 0]}
              >
                <circleGeometry args={[0.1, 32]} />
                <meshBasicMaterial color={i < 2 ? '#f1f5f9' : '#334155'} transparent opacity={0} depthWrite={false} side={THREE.DoubleSide} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
      <mesh ref={shadow} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 24]} />
        <meshBasicMaterial color="#000" transparent opacity={0.4} depthWrite={false} />
      </mesh>
    </>
  )
}

/* ---- physics and camera ---- */

const fpvTilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 12 * THREE.MathUtils.DEG2RAD)
const chaseOffset = new THREE.Vector3()
const look = new THREE.Vector3()
const before = new THREE.Vector3()
const heading = new THREE.Euler(0, 0, 0, 'YXZ')

function Simulation({ game, onRing }: { game: RefObject<Game>; onRing: () => void }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const sun = useRef<THREE.DirectionalLight>(null)
  const carry = useRef(0)
  const smoothLook = useRef(new THREE.Vector3(0, 1, -5))

  useFrame((_, frame) => {
    const g = game.current
    if (g.phase === 'flying' || g.phase === 'crashed' || g.phase === 'empty' || g.phase === 'finished') {
      // the physics keeps its own steady clock, whatever the screen does
      carry.current = Math.min(carry.current + frame, 0.1)
      while (carry.current >= STEP) {
        before.copy(g.drone.position)
        step(g.drone, g.phase === 'flying' ? g.sticks : { throttle: -1, yaw: 0, pitch: 0, roll: 0 }, g.mode, g.world, STEP)
        carry.current -= STEP
        if (g.phase === 'flying' && g.course && g.ring < RINGS.length) {
          const ring = RINGS[g.ring]
          if (passedRing(before, g.drone.position, ring.center, ring.normal, RING_RADIUS)) {
            g.ring += 1
            onRing()
          }
        }
      }
    }

    // cameras
    const d = g.drone
    const smooth = 1 - Math.exp(-frame * 5)
    if (g.camera === 'fpv') {
      camera.position.copy(d.position).add(new THREE.Vector3(0, 0.05, -0.08).applyQuaternion(d.orientation))
      camera.quaternion.copy(d.orientation).multiply(fpvTilt)
      camera.fov = 100
    } else if (g.camera === 'ground') {
      camera.position.set(0, 1.7, 9)
      smoothLook.current.lerp(d.position, smooth * 2)
      camera.lookAt(smoothLook.current)
      camera.fov = Math.max(25, 60 - camera.position.distanceTo(d.position) * 0.4)
    } else {
      heading.setFromQuaternion(d.orientation, 'YXZ')
      chaseOffset.set(Math.sin(heading.y) * 2.6, 1.1, Math.cos(heading.y) * 2.6)
      const target = look.copy(d.position).add(chaseOffset)
      if (target.y < 0.4) target.y = 0.4
      camera.position.lerp(target, smooth)
      smoothLook.current.lerp(d.position, Math.min(1, smooth * 2))
      camera.lookAt(smoothLook.current.x, smoothLook.current.y + 0.25, smoothLook.current.z)
      camera.fov = 62
    }
    camera.updateProjectionMatrix()

    // the sun's shadow box follows the drone
    if (sun.current) {
      sun.current.position.set(d.position.x + 30, 50, d.position.z + 20)
      sun.current.target.position.copy(d.position)
      sun.current.target.updateMatrixWorld()
    }
  })

  return (
    <directionalLight
      ref={sun}
      intensity={2.4}
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-40}
      shadow-camera-right={40}
      shadow-camera-top={40}
      shadow-camera-bottom={-40}
      shadow-camera-far={150}
      shadow-bias={-0.0005}
    />
  )
}

export function DroneWorld({ game, onRing }: { game: RefObject<Game>; onRing: () => void }) {
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    scene.fog = new THREE.Fog('#cfe3f3', 70, 260)
    return () => {
      scene.fog = null
    }
  }, [scene])
  return (
    <>
      <Sky sunPosition={[60, 40, 30]} turbidity={6} rayleigh={1.2} mieCoefficient={0.004} mieDirectionalG={0.85} />
      <hemisphereLight args={['#dbeafe', '#4d6b37', 0.9]} />
      <ambientLight intensity={0.25} />
      <Simulation game={game} onRing={onRing} />
      <Ground />
      <Buildings />
      <Trees />
      <Rings game={game} />
      <DroneModel game={game} />
    </>
  )
}
