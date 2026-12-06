import { Canvas } from '@react-three/fiber'
import { Battery, Camera, Gauge, Mountain, Play, RotateCcw, Timer, Trophy, Volume2, VolumeX, Wind } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { Vector3 } from 'three'
import { useSectionsBook } from '@/i18n/sections'
import { cn } from '@/lib/utils'
import { SectionHeader } from '../SectionHeader'
import { OBSTACLES, PAD, RINGS } from './course'
import { DroneWorld, type CameraMode, type Game } from './DroneWorld'
import { CENTERED, createDrone, readings, thrustLimit, type FlightMode, type Sticks, type World } from './sim'
import { MotorSound } from './sound'

/*
 * The Drone flight section: a menu to pick the mode, the wind and the
 * course, then the 3D field with the pilot's instruments over it. Keys,
 * a gamepad or two touch sticks fly the drone.
 */

type WindChoice = 'calm' | 'breeze' | 'storm'

const WINDS: Record<WindChoice, Pick<World, 'wind' | 'gust'>> = {
  calm: { wind: new Vector3(0, 0, 0), gust: 0 },
  breeze: { wind: new Vector3(2.2, 0, -1.4), gust: 1.4 },
  storm: { wind: new Vector3(5.5, 0, -3), gust: 3.6 },
}

const CAMERAS: CameraMode[] = ['chase', 'fpv', 'ground']
const BEST_KEY = 'drone-best-time'

const newGame = (mode: FlightMode, wind: WindChoice, course: boolean, camera: CameraMode, phase: Game['phase']): Game => ({
  drone: createDrone(new Vector3(PAD.x, 0, PAD.z)),
  sticks: { ...CENTERED, throttle: mode === 'pro' ? -1 : 0 },
  mode,
  world: { ...WINDS[wind], obstacles: OBSTACLES },
  camera,
  phase,
  ring: 0,
  course,
  result: null,
})

const clock = (seconds: number) => {
  const m = Math.floor(seconds / 60)
  const s = seconds - m * 60
  return `${m}:${s.toFixed(1).padStart(4, '0')}`
}

/* ---- touch sticks ---- */

type StickValue = { x: number; y: number; active: boolean }

/** A round thumb stick. It springs back to the middle, except a throttle stick, which stays where it is left. */
function TouchStick({ value, sticky = false, label }: { value: RefObject<StickValue>; sticky?: boolean; label: string }) {
  const [knob, setKnob] = useState({ x: 0, y: sticky ? 1 : 0 })
  const base = useRef<HTMLDivElement>(null)
  const move = (event: ReactPointerEvent) => {
    const box = base.current!.getBoundingClientRect()
    const r = box.width / 2
    let x = (event.clientX - box.left - r) / r
    let y = -(event.clientY - box.top - r) / r
    const length = Math.hypot(x, y)
    if (length > 1) {
      x /= length
      y /= length
    }
    value.current = { x, y, active: true }
    setKnob({ x, y: -y })
  }
  const release = () => {
    const y = sticky ? value.current.y : 0
    value.current = { x: 0, y, active: sticky }
    setKnob({ x: 0, y: -y })
  }
  return (
    <div
      ref={base}
      aria-label={label}
      className="relative size-32 touch-none rounded-full border-2 border-white/40 bg-black/25 backdrop-blur-sm select-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={(e) => e.buttons && move(e)}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span className="absolute inset-x-1/2 inset-y-3 w-px -translate-x-1/2 bg-white/25" />
      <span className="absolute inset-x-3 inset-y-1/2 h-px -translate-y-1/2 bg-white/25" />
      <span
        className="absolute top-1/2 left-1/2 size-12 rounded-full border-2 border-white/80 bg-white/40 shadow-lg"
        style={{ transform: `translate(calc(-50% + ${knob.x * 40}px), calc(-50% + ${knob.y * 40}px))` }}
      />
    </div>
  )
}

/* ---- instruments ---- */

function Horizon({ pitch, roll }: { pitch: number; roll: number }) {
  const shift = Math.max(-40, Math.min(40, pitch * 90))
  return (
    <div className="relative size-16 overflow-hidden rounded-full border-2 border-white/70 shadow-inner" aria-hidden>
      <div
        className="absolute -inset-8"
        style={{
          transform: `rotate(${roll * (180 / Math.PI)}deg) translateY(${-shift}%)`,
          background: 'linear-gradient(#38bdf8 0 50%, #a16207 50% 100%)',
        }}
      />
      <div className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-yellow-300" />
      <div className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-yellow-300" />
    </div>
  )
}

function MiniMap({ x, z, heading, ring, course }: { x: number; z: number; heading: number; ring: number; course: boolean }) {
  // the map shows 120 m around the field, north up
  const scale = (v: number) => 50 + (v / 120) * 100
  return (
    <svg viewBox="0 0 100 100" className="size-28 rounded-xl border border-white/30 bg-black/35 backdrop-blur-sm" aria-hidden>
      {OBSTACLES.slice(0, 8).map((o, i) => (
        <rect key={i} x={scale(o.min.x)} y={scale(o.min.z)} width={(o.max.x - o.min.x) * (100 / 120)} height={(o.max.z - o.min.z) * (100 / 120)} fill="#cbd5e1" opacity={0.6} />
      ))}
      <circle cx={scale(PAD.x)} cy={scale(PAD.z)} r={2.6} fill="#facc15" />
      {course &&
        RINGS.map((r, i) => (
          <circle key={i} cx={scale(r.center.x)} cy={scale(r.center.z)} r={i === ring ? 3 : 2} fill={i < ring ? '#22c55e' : i === ring ? '#f59e0b' : '#e2e8f0'} />
        ))}
      <g transform={`translate(${scale(x)} ${scale(z)}) rotate(${(-heading * 180) / Math.PI})`}>
        <path d="M0 -5 L3.5 4 L0 2 L-3.5 4 Z" fill="#f97316" stroke="white" strokeWidth={0.8} />
      </g>
    </svg>
  )
}

type Hud = {
  altitude: number
  speed: number
  battery: number
  time: number
  ring: number
  pitch: number
  roll: number
  heading: number
  x: number
  z: number
  motors: number[]
  throttle: number
  onGround: boolean
  phase: Game['phase']
  crash: Game['drone']['crashed']
  result: number | null
}

function readHud(g: Game): Hud {
  const r = readings(g.drone, g.world)
  const limit = thrustLimit(1)
  return {
    altitude: r.altitude,
    speed: r.speed,
    battery: g.drone.charge,
    time: g.drone.time,
    ring: g.ring,
    pitch: r.pitch,
    roll: r.roll,
    heading: r.heading,
    x: g.drone.position.x,
    z: g.drone.position.z,
    motors: g.drone.motors.map((m) => m / limit),
    throttle: g.sticks.throttle,
    onGround: g.drone.onGround,
    phase: g.phase,
    crash: g.drone.crashed,
    result: g.result,
  }
}

function Choice<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-white/70">{label}</p>
      <div className="flex rounded-xl bg-white/10 p-0.5" role="group" aria-label={label}>
        {options.map(([id, text]) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={cn('flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition', value === id ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white')}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function DronePage() {
  const book = useSectionsBook()
  const d = book.drone
  const [mode, setMode] = useState<FlightMode>('easy')
  const [wind, setWind] = useState<WindChoice>('breeze')
  const [course, setCourse] = useState(true)
  const [camera, setCamera] = useState<CameraMode>('chase')
  const [soundOn, setSoundOn] = useState(true)
  const [best, setBest] = useState<number | null>(() => {
    const saved = Number(localStorage.getItem(BEST_KEY))
    return saved > 0 ? saved : null
  })
  const game = useRef<Game>(newGame('easy', 'breeze', true, 'chase', 'menu'))
  const [hud, setHud] = useState<Hud>(() => readHud(game.current))
  const keys = useRef(new Set<string>())
  const left = useRef<StickValue>({ x: 0, y: 0, active: false })
  const right = useRef<StickValue>({ x: 0, y: 0, active: false })
  const sound = useRef<MotorSound | null>(null)
  const [touch] = useState(() => window.matchMedia('(pointer: coarse)').matches)

  const start = useCallback(() => {
    game.current = newGame(mode, wind, course, game.current.camera, 'flying')
    left.current = { x: 0, y: mode === 'pro' ? -1 : 0, active: false }
    if (!sound.current) sound.current = new MotorSound()
    sound.current.resume()
    setHud(readHud(game.current))
  }, [mode, wind, course])

  const cycleCamera = useCallback(() => {
    const next = CAMERAS[(CAMERAS.indexOf(game.current.camera) + 1) % CAMERAS.length]
    game.current.camera = next
    setCamera(next)
  }, [])

  // keys
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea, [role="menu"]')) return
      const k = e.key.toLowerCase()
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault()
      if (k === 'c' && !e.repeat) cycleCamera()
      if (k === 'r' && !e.repeat && game.current.phase !== 'menu') start()
      keys.current.add(e.code)
    }
    const up = (e: KeyboardEvent) => keys.current.delete(e.code)
    const blur = () => keys.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [cycleCamera, start])

  // the sticks, the game's rules and the instruments, every frame
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let lastHud = 0
    const approach = (from: number, to: number, rate: number) => from + Math.max(-rate, Math.min(rate, to - from))
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const g = game.current
      const k = keys.current
      const axis = (plus: string[], minus: string[]) => (plus.some((c) => k.has(c)) ? 1 : 0) - (minus.some((c) => k.has(c)) ? 1 : 0)
      const pad = navigator.getGamepads?.().find((p) => p && p.axes.length >= 4)
      const dead = (v: number) => (Math.abs(v) < 0.08 ? 0 : v)

      const target: Sticks = {
        throttle: axis(['KeyW'], ['KeyS']),
        yaw: axis(['KeyD'], ['KeyA']),
        pitch: axis(['ArrowUp', 'KeyI'], ['ArrowDown', 'KeyK']),
        roll: axis(['ArrowRight', 'KeyL'], ['ArrowLeft', 'KeyJ']),
      }
      if (left.current.active || right.current.active) {
        target.yaw ||= left.current.x
        target.pitch ||= right.current.y
        target.roll ||= right.current.x
      }
      if (pad) {
        target.yaw ||= dead(pad.axes[0])
        target.pitch ||= dead(-pad.axes[3])
        target.roll ||= dead(pad.axes[2])
      }
      const s = g.sticks
      const rate = dt * 5
      if (g.mode === 'pro') {
        // the throttle stays where it is put
        if (target.throttle) s.throttle = Math.max(-1, Math.min(1, s.throttle + target.throttle * dt * 0.9))
        else if (left.current.active) s.throttle = left.current.y
        else if (pad && dead(-pad.axes[1])) s.throttle = -pad.axes[1]
      } else {
        const t = target.throttle || (left.current.active ? left.current.y : 0) || (pad ? dead(-pad.axes[1]) : 0)
        s.throttle = approach(s.throttle, t, rate)
      }
      s.yaw = approach(s.yaw, target.yaw, rate)
      s.pitch = approach(s.pitch, target.pitch, rate)
      s.roll = approach(s.roll, target.roll, rate)

      // the rules: crashes, an empty battery, the end of the course
      if (g.phase === 'flying') {
        if (g.drone.crashed) g.phase = 'crashed'
        else if (g.drone.charge <= 0 && g.drone.onGround) g.phase = 'empty'
        else if (
          g.course &&
          g.ring >= RINGS.length &&
          g.drone.onGround &&
          Math.hypot(g.drone.position.x - PAD.x, g.drone.position.z - PAD.z) < PAD.radius + 1
        ) {
          g.phase = 'finished'
          g.result = g.drone.time
          const saved = Number(localStorage.getItem(BEST_KEY))
          if (!(saved > 0) || g.result < saved) {
            localStorage.setItem(BEST_KEY, String(g.result))
            setBest(g.result)
          }
        }
      }
      const flying = g.phase === 'flying'
      const push = g.drone.motors.reduce((a, b) => a + b, 0) / (4 * thrustLimit(1))
      sound.current?.set(flying || push > 0.01 ? push : 0)

      if (now - lastHud > 90) {
        lastHud = now
        setHud(readHud(g))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    sound.current?.mute(!soundOn)
  }, [soundOn])
  useEffect(() => () => sound.current?.close(), [])

  const ringPing = useCallback(() => sound.current?.ping(), [])

  const status =
    hud.phase === 'crashed'
      ? d.status.crashed
      : hud.phase === 'empty'
        ? d.status.empty
        : hud.phase === 'finished' && hud.result !== null
          ? d.status.finished(clock(hud.result))
          : hud.battery < 0.2
            ? d.status.lowBattery
            : hud.onGround && hud.time === 0
              ? d.status.ready
              : hud.onGround
                ? d.status.landed
                : game.current.course && hud.ring < RINGS.length
                  ? d.status.nextRing
                  : d.status.flying

  const over = hud.phase === 'crashed' || hud.phase === 'empty' || hud.phase === 'finished'
  const batteryColor = hud.battery > 0.5 ? 'bg-emerald-400' : hud.battery > 0.2 ? 'bg-amber-400' : 'bg-red-500'

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <SectionHeader current="drone" title={d.title} />
      <main className="relative min-h-0 flex-1 bg-sky-200">
        <Canvas shadows camera={{ fov: 62, near: 0.05, far: 600, position: [0, 1.5, 3] }} dpr={[1, 2]} gl={{ antialias: true }}>
          <DroneWorld game={game} onRing={ringPing} />
        </Canvas>

        {/* the instruments */}
        {hud.phase !== 'menu' && (
          <>
            <div className="pointer-events-none absolute start-3 top-3 flex flex-col gap-2 text-white" dir="ltr">
              <div className="flex items-center gap-3 rounded-2xl bg-black/45 p-3 backdrop-blur-md max-sm:p-2">
                <div className="max-sm:hidden">
                  <Horizon pitch={hud.pitch} roll={hud.roll} />
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs max-sm:gap-x-2 max-sm:text-[11px]">
                  <dt className="flex items-center gap-1 text-white/70">
                    <Mountain className="size-3.5" /> {d.hud.altitude}
                  </dt>
                  <dd className="text-end font-semibold tabular-nums">{hud.altitude.toFixed(1)} m</dd>
                  <dt className="flex items-center gap-1 text-white/70">
                    <Gauge className="size-3.5" /> {d.hud.speed}
                  </dt>
                  <dd className="text-end font-semibold tabular-nums">{(hud.speed * 3.6).toFixed(0)} km/h</dd>
                  <dt className="flex items-center gap-1 text-white/70">
                    <Timer className="size-3.5" /> {d.hud.time}
                  </dt>
                  <dd className="text-end font-semibold tabular-nums">{clock(hud.time)}</dd>
                  {game.current.course && (
                    <>
                      <dt className="flex items-center gap-1 text-white/70">◎ {d.hud.rings}</dt>
                      <dd className="text-end font-semibold tabular-nums">
                        {Math.min(hud.ring, RINGS.length)}/{RINGS.length}
                      </dd>
                    </>
                  )}
                </dl>
              </div>
              <div className="rounded-2xl bg-black/45 p-3 backdrop-blur-md max-sm:p-2">
                <div className="flex items-center gap-2 text-xs">
                  <Battery className="size-4" />
                  <div className="h-2 w-28 overflow-hidden max-sm:w-16 rounded-full bg-white/20">
                    <div className={cn('h-full rounded-full transition-[width]', batteryColor)} style={{ width: `${hud.battery * 100}%` }} />
                  </div>
                  <span className="w-9 text-end font-semibold tabular-nums">{Math.round(hud.battery * 100)}%</span>
                </div>
                <div className="mt-2 flex items-end gap-1.5 text-[10px] text-white/70">
                  <span className="me-1">{d.hud.motors}</span>
                  {hud.motors.map((m, i) => (
                    <span key={i} className="flex h-7 w-2.5 items-end overflow-hidden rounded-sm bg-white/15">
                      <span className="w-full rounded-sm bg-orange-400" style={{ height: `${Math.min(1, m) * 100}%` }} />
                    </span>
                  ))}
                  {game.current.mode === 'pro' && (
                    <span className="ms-2 tabular-nums">
                      {d.hud.throttle} {Math.round(((hud.throttle + 1) / 2) * 100)}%
                    </span>
                  )}
                </div>
                {wind !== 'calm' && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/70">
                    <Wind className="size-3.5" /> {d.hud.wind}: {d.winds[wind]}
                  </p>
                )}
              </div>
            </div>

            <div className="absolute end-3 top-3 flex flex-col items-end gap-2">
              <div className="flex gap-1.5 max-sm:flex-col">
                <button type="button" onClick={cycleCamera} className="flex items-center gap-1.5 rounded-xl bg-black/45 px-3 py-2 text-xs font-medium text-white backdrop-blur-md hover:bg-black/60" aria-label={d.camera}>
                  <Camera className="size-4" /> <span className="max-sm:hidden">{d.cameras[camera]}</span>
                </button>
                <button type="button" onClick={() => setSoundOn((v) => !v)} className="rounded-xl bg-black/45 p-2 text-white backdrop-blur-md hover:bg-black/60" aria-label={d.sound} aria-pressed={soundOn}>
                  {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
                </button>
                <button type="button" onClick={start} className="rounded-xl bg-black/45 p-2 text-white backdrop-blur-md hover:bg-black/60" aria-label={d.restart}>
                  <RotateCcw className="size-4" />
                </button>
              </div>
              <div className="max-sm:hidden">
                <MiniMap x={hud.x} z={hud.z} heading={hud.heading} ring={hud.ring} course={game.current.course} />
              </div>
            </div>

            <p className="pointer-events-none absolute inset-x-0 top-3 mx-auto w-fit max-w-[50%] rounded-full bg-black/45 px-4 py-1.5 text-center text-sm font-medium text-white backdrop-blur-md max-md:top-auto max-md:bottom-40" aria-live="polite">
              {status}
            </p>

            {touch && !over && (
              <div className="absolute inset-x-0 bottom-4 flex justify-between px-5">
                <TouchStick value={left} sticky={game.current.mode === 'pro'} label={`${d.hud.throttle} / yaw`} />
                <TouchStick value={right} label="pitch / roll" />
              </div>
            )}
          </>
        )}

        {/* the menu, and the card after a crash or at the end */}
        {(hud.phase === 'menu' || over) && (
          <div className="absolute inset-0 grid place-items-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-slate-900/85 p-5 text-white shadow-2xl backdrop-blur-xl sm:p-6">
              {over ? (
                <div className="mb-4 text-center">
                  <p className="text-2xl font-bold">{status}</p>
                  {hud.phase === 'crashed' && hud.crash && <p className="mt-1 text-sm text-white/70">{d.crashWhy[hud.crash]}</p>}
                  {best !== null && (
                    <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-amber-300">
                      <Trophy className="size-4" /> {d.hud.best}: {clock(best)}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mb-5">
                  <h2 className="text-2xl font-bold">{d.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">{d.intro}</p>
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <Choice value={course ? 'course' : 'free'} options={[['course', d.course], ['free', d.free]]} onChange={(v) => setCourse(v === 'course')} label={d.kind} />
                <Choice value={mode} options={[['easy', d.modes.easy], ['pro', d.modes.pro]]} onChange={setMode} label={d.mode} />
                <Choice value={wind} options={[['calm', d.winds.calm], ['breeze', d.winds.breeze], ['storm', d.winds.storm]]} onChange={setWind} label={d.wind} />
                <Choice
                  value={camera}
                  options={CAMERAS.map((c) => [c, d.cameras[c]] as [CameraMode, string])}
                  onChange={(c) => {
                    game.current.camera = c
                    setCamera(c)
                  }}
                  label={d.camera}
                />
              </div>
              <p className="mt-2 text-xs text-white/60">{d.modeHints[mode]}</p>
              <button
                type="button"
                onClick={start}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-4 py-3 text-base font-bold shadow-lg shadow-orange-500/30 transition hover:bg-orange-400"
              >
                {over ? <RotateCcw className="size-5" /> : <Play className="size-5" />}
                {over ? d.restart : d.start}
              </button>
              {!over && (
                <div className="mt-5 grid gap-4 text-xs text-white/70 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 font-semibold text-white">{d.controls}</p>
                    <ul className="space-y-0.5">
                      {(touch ? [d.touch] : d.keys).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-1 font-semibold text-white">{d.physics}</p>
                    <ul className="list-disc space-y-0.5 ps-4">
                      {d.physicsLines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
