import { PerspectiveCamera } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

let glowTexture: THREE.Texture | null = null

/** Soft radial sprite used for halos. Generated once, no image assets. */
export function getGlowTexture() {
  if (glowTexture) return glowTexture
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.2, 'rgba(255,255,255,0.6)')
  gradient.addColorStop(0.55, 'rgba(255,255,255,0.14)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  glowTexture = new THREE.CanvasTexture(canvas)
  glowTexture.colorSpace = THREE.SRGBColorSpace
  return glowTexture
}

export const damp = THREE.MathUtils.damp
export const DEG = Math.PI / 180

export type Framing = {
  /** where the camera sits, looking at the model's middle */
  camera?: [number, number, number]
  /** above 1 moves the camera back (the model looks smaller), below 1 moves it closer */
  scale?: number
  /** moves the camera and its aim up or down so the model sits in the middle of its window */
  lift?: number
}

let roomMap: { renderer: THREE.WebGLRenderer; texture: THREE.Texture } | null = null

/**
 * A soft studio room, baked once into a reflection map. Metal pins, screws,
 * chrome and glass reflect it, plastics pick up its gentle fill light, so the
 * parts read as real objects instead of flat coloured shapes. No image file
 * is fetched: three.js builds the room from boxes and lights.
 */
function studioMap(renderer: THREE.WebGLRenderer) {
  if (roomMap?.renderer === renderer) return roomMap.texture
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const texture = pmrem.fromScene(room, 0.04).texture
  room.dispose()
  pmrem.dispose()
  roomMap = { renderer, texture }
  return texture
}

let shadowTexture: THREE.Texture | null = null

/** A dark, soft-edged blot: the shadow a part casts on the board under it. */
function getShadowTexture() {
  if (shadowTexture) return shadowTexture
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(0,0,0,0.85)')
  gradient.addColorStop(0.45, 'rgba(0,0,0,0.5)')
  gradient.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  shadowTexture = new THREE.CanvasTexture(canvas)
  return shadowTexture
}

/** The box of a model's solid meshes: glows, smoke and other see-through effects are left out. */
function solidBox(root: THREE.Object3D, skip: THREE.Object3D) {
  const box = new THREE.Box3()
  const part = new THREE.Box3()
  root.updateWorldMatrix(true, true)
  root.traverse((object) => {
    if (object === skip || !(object as THREE.Mesh).isMesh) return
    const mesh = object as THREE.Mesh
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    if (materials.every((m) => m.transparent && !m.depthWrite)) return
    let hidden = false
    for (let o: THREE.Object3D | null = mesh; o && o !== root; o = o.parent) if (!o.visible) hidden = true
    if (hidden) return
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    part.copy(mesh.geometry.boundingBox!).applyMatrix4(mesh.matrixWorld)
    box.union(part)
  })
  return box
}

/** Puts the model on the board: a soft contact shadow right under its lowest point. */
function GroundShadow({ model }: { model: RefObject<THREE.Group | null> }) {
  const shadow = useRef<THREE.Mesh>(null)
  const placed = useRef(0)
  useFrame(() => {
    // measured on the first frames, once every lazily built geometry is in place
    if (placed.current > 2 || !model.current || !shadow.current) return
    placed.current += 1
    const box = solidBox(model.current, shadow.current)
    if (box.isEmpty()) return
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    shadow.current.position.set(center.x, box.min.y + 0.004, center.z)
    shadow.current.scale.set(Math.max(0.4, size.x * 1.35), Math.max(0.4, size.z * 1.6 + 0.25), 1)
    shadow.current.visible = true
  })
  return (
    <mesh ref={shadow} rotation={[-Math.PI / 2, 0, 0]} visible={false} renderOrder={-1}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={getShadowTexture()} color="#000000" transparent opacity={0.42} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

/** Camera, studio lighting and the board's shadow, shared by every part preview. */
export function Stage({
  children,
  camera = [0, 0.55, 4.6],
  scale = 1,
  lift = 0,
  fov = 30,
}: Framing & {
  children: ReactNode
  fov?: number
}) {
  const position: [number, number, number] = [camera[0] * scale, camera[1] * scale + lift, camera[2] * scale]
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const model = useRef<THREE.Group>(null)
  useLayoutEffect(() => {
    scene.environment = studioMap(gl)
    scene.environmentIntensity = 0.55
    return () => {
      scene.environment = null
    }
  }, [gl, scene])
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={position}
        fov={fov}
        near={0.1}
        far={50}
        onUpdate={(c) => c.lookAt(0, lift, 0)}
      />
      {/* the room map now gives the soft fill, so the flat lights are lower and the key light shapes the parts */}
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#ffffff', '#475569', 0.45]} />
      <directionalLight position={[2.5, 4, 5]} intensity={2.1} />
      <directionalLight position={[-3, 1.5, -2]} intensity={0.8} color="#a5b4fc" />
      <directionalLight position={[-4, 2.5, 3]} intensity={0.35} color="#fff7ed" />
      <group ref={model}>{children}</group>
      <GroundShadow model={model} />
    </>
  )
}

/** Additive glow sprite whose size and opacity follow `intensity`. */
export function Halo({
  color,
  intensity,
  scale = 2.6,
  position = [0, 0, 0],
  tint,
}: {
  color: string
  intensity: { current: number }
  scale?: number
  position?: [number, number, number]
  /** a colour that changes while it glows (the RGB LED); overrides `color` */
  tint?: { current: THREE.Color }
}) {
  const sprite = useRef<THREE.Sprite>(null)
  useFrame(() => {
    const s = sprite.current
    if (!s) return
    const v = intensity.current
    s.visible = v > 0.01
    s.scale.setScalar(scale * (0.45 + 0.75 * Math.min(1.6, v)))
    const material = s.material as THREE.SpriteMaterial
    material.opacity = Math.min(1, v * 0.95)
    if (tint) material.color.copy(tint.current)
  })
  return (
    <sprite ref={sprite} position={position} renderOrder={10}>
      <spriteMaterial
        map={getGlowTexture()}
        color={color}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  )
}

/** A few grey puffs that rise and fade: used for burnt and overheating parts. */
export function Smoke({
  active,
  position = [0, 0.6, 0],
  color = '#9ca3af',
  rise = 0.7,
}: {
  active: boolean
  position?: [number, number, number]
  color?: string
  /** how far the puffs climb before they vanish */
  rise?: number
}) {
  const group = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const g = group.current
    if (!g) return
    g.visible = active
    if (!active) return
    g.children.forEach((child, i) => {
      const t = (clock.elapsedTime * 0.45 + i / g.children.length) % 1
      // short rise and a quick fade so the smoke is gone before it reaches the window's edge
      child.position.set(Math.sin(t * 6 + i) * 0.12, t * rise, Math.cos(t * 5 + i) * 0.05)
      child.scale.setScalar(0.1 + t * 0.24)
      ;((child as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = (1 - t) ** 2 * 0.6
    })
  })
  return (
    <group ref={group} position={position}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i}>
          <sphereGeometry args={[1, 12, 10]} />
          <meshStandardMaterial color={color} transparent opacity={0.4} depthWrite={false} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}
