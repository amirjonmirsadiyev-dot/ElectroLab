import type { Field, LawId, ScientistId } from '@/sections/physics/laws'

/** The words of the Projects, Physics and Drone sections. */
export type SectionsBook = {
  labs: Record<'projects' | 'physics' | 'drone', { name: string; hint: string }>
  back: string

  projects: {
    title: string
    intro: (count: number) => string
    search: string
    all: string
    open: string
    parts: string
    count: (count: number) => string
    empty: string
    replaceTitle: string
    replaceText: string
    cancel: string
    replace: string
    opened: (name: string) => string
  }

  physics: {
    title: string
    intro: string
    search: string
    allFields: string
    fields: Record<Field, string>
    lived: (born: string, died: string) => string
    bc: (year: number) => string
    laws: (count: number) => string
    calculate: string
    formula: string
    statement: string
    example: string
    inputs: string
    answer: string
    impossible: string
    reset: string
    close: string
    empty: string
    scientists: Record<ScientistId, { name: string; country: string; bio: string }>
    lawTexts: Record<
      LawId,
      {
        name: string
        statement: string
        example: string
        vars: Record<string, string>
        result: string
      }
    >
  }

  drone: {
    title: string
    intro: string
    start: string
    restart: string
    free: string
    course: string
    kind: string
    mode: string
    modes: { easy: string; pro: string }
    modeHints: { easy: string; pro: string }
    wind: string
    winds: { calm: string; breeze: string; storm: string }
    camera: string
    cameras: { chase: string; fpv: string; ground: string }
    sound: string
    hud: {
      altitude: string
      speed: string
      battery: string
      rings: string
      time: string
      wind: string
      throttle: string
      motors: string
      best: string
    }
    status: {
      ready: string
      flying: string
      landed: string
      crashed: string
      empty: string
      finished: (time: string) => string
      nextRing: string
      lowBattery: string
    }
    crashWhy: { hard: string; tilt: string; obstacle: string }
    controls: string
    keys: string[]
    touch: string
    physics: string
    physicsLines: string[]
  }
}
