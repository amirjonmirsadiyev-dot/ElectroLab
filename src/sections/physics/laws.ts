/*
 * The physicists and their laws, without words: who lived when, which field
 * each law belongs to, its formula and a small calculator for it. The names,
 * stories and explanations are in the sections book, in every language.
 */

export type Field = 'mechanics' | 'fluids' | 'heat' | 'electricity' | 'magnetism' | 'waves' | 'modern' | 'space'

export const FIELDS: readonly Field[] = ['mechanics', 'fluids', 'heat', 'electricity', 'magnetism', 'waves', 'modern', 'space']

export const FIELD_COLORS: Record<Field, string> = {
  mechanics: '#2563eb',
  fluids: '#0891b2',
  heat: '#ea580c',
  electricity: '#ca8a04',
  magnetism: '#dc2626',
  waves: '#7c3aed',
  modern: '#db2777',
  space: '#4f46e5',
}

export type ScientistId =
  | 'archimedes'
  | 'beruni'
  | 'galileo'
  | 'kepler'
  | 'snell'
  | 'pascal'
  | 'boyle'
  | 'newton'
  | 'hooke'
  | 'bernoulli'
  | 'coulomb'
  | 'ampere'
  | 'ohm'
  | 'faraday'
  | 'doppler'
  | 'joule'
  | 'kirchhoff'
  | 'maxwell'
  | 'hertz'
  | 'planck'
  | 'einstein'
  | 'bohr'

export type Scientist = {
  id: ScientistId
  /** negative years are BC */
  born: number
  died: number
  field: Field
}

export const SCIENTISTS: readonly Scientist[] = [
  { id: 'archimedes', born: -287, died: -212, field: 'fluids' },
  { id: 'beruni', born: 973, died: 1048, field: 'space' },
  { id: 'galileo', born: 1564, died: 1642, field: 'mechanics' },
  { id: 'kepler', born: 1571, died: 1630, field: 'space' },
  { id: 'snell', born: 1580, died: 1626, field: 'waves' },
  { id: 'pascal', born: 1623, died: 1662, field: 'fluids' },
  { id: 'boyle', born: 1627, died: 1691, field: 'heat' },
  { id: 'hooke', born: 1635, died: 1703, field: 'mechanics' },
  { id: 'newton', born: 1643, died: 1727, field: 'mechanics' },
  { id: 'bernoulli', born: 1700, died: 1782, field: 'fluids' },
  { id: 'coulomb', born: 1736, died: 1806, field: 'electricity' },
  { id: 'ampere', born: 1775, died: 1836, field: 'magnetism' },
  { id: 'ohm', born: 1789, died: 1854, field: 'electricity' },
  { id: 'faraday', born: 1791, died: 1867, field: 'magnetism' },
  { id: 'doppler', born: 1803, died: 1853, field: 'waves' },
  { id: 'joule', born: 1818, died: 1889, field: 'heat' },
  { id: 'kirchhoff', born: 1824, died: 1887, field: 'electricity' },
  { id: 'maxwell', born: 1831, died: 1879, field: 'waves' },
  { id: 'hertz', born: 1857, died: 1894, field: 'waves' },
  { id: 'planck', born: 1858, died: 1947, field: 'modern' },
  { id: 'einstein', born: 1879, died: 1955, field: 'modern' },
  { id: 'bohr', born: 1885, died: 1962, field: 'modern' },
]

export type LawId =
  | 'buoyancy'
  | 'lever'
  | 'earthRadius'
  | 'freeFall'
  | 'kepler3'
  | 'refraction'
  | 'pressure'
  | 'boyle'
  | 'hooke'
  | 'newton2'
  | 'gravitation'
  | 'bernoulli'
  | 'coulomb'
  | 'ampere'
  | 'ohm'
  | 'power'
  | 'induction'
  | 'doppler'
  | 'jouleHeat'
  | 'junction'
  | 'lightWave'
  | 'period'
  | 'photon'
  | 'massEnergy'
  | 'bohrLevels'

/** One input of a law's calculator: its letter, unit and starting value. */
export type LawVar = {
  key: string
  sym: string
  unit: string
  value: number
  min?: number
  step?: number
}

export type Law = {
  id: LawId
  scientist: ScientistId
  field: Field
  /** the formula as it is written in books */
  formula: string
  vars: readonly LawVar[]
  /** the letter and unit of what the calculator finds */
  result: { sym: string; unit: string }
  solve: (v: Record<string, number>) => number
}

/** Earth's gravity near the ground, m/s² */
export const G_EARTH = 9.81
const G = 6.674e-11
const K_COULOMB = 8.988e9
const MU0 = 4 * Math.PI * 1e-7
const C = 299_792_458
const H_PLANCK = 6.626e-34
const EV = 1.602e-19
const SOUND = 343
const RAD = Math.PI / 180

export const LAWS: readonly Law[] = [
  {
    id: 'buoyancy',
    scientist: 'archimedes',
    field: 'fluids',
    formula: 'F = ρ · g · V',
    vars: [
      { key: 'rho', sym: 'ρ', unit: 'kg/m³', value: 1000, min: 0 },
      { key: 'V', sym: 'V', unit: 'm³', value: 0.05, min: 0, step: 0.01 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ rho, V }) => rho * G_EARTH * V,
  },
  {
    id: 'lever',
    scientist: 'archimedes',
    field: 'mechanics',
    formula: 'F₁ · l₁ = F₂ · l₂',
    vars: [
      { key: 'F1', sym: 'F₁', unit: 'N', value: 100, min: 0 },
      { key: 'l1', sym: 'l₁', unit: 'm', value: 0.5, min: 0, step: 0.1 },
      { key: 'l2', sym: 'l₂', unit: 'm', value: 2, min: 0.001, step: 0.1 },
    ],
    result: { sym: 'F₂', unit: 'N' },
    solve: ({ F1, l1, l2 }) => (F1 * l1) / l2,
  },
  {
    id: 'earthRadius',
    scientist: 'beruni',
    field: 'space',
    formula: 'R = h · cos α / (1 − cos α)',
    vars: [
      { key: 'h', sym: 'h', unit: 'm', value: 652, min: 1 },
      { key: 'alpha', sym: 'α', unit: '°', value: 0.82, min: 0.01, step: 0.01 },
    ],
    result: { sym: 'R', unit: 'km' },
    solve: ({ h, alpha }) => {
      const c = Math.cos(alpha * RAD)
      return (h * c) / (1 - c) / 1000
    },
  },
  {
    id: 'freeFall',
    scientist: 'galileo',
    field: 'mechanics',
    formula: 'h = g · t² / 2',
    vars: [{ key: 't', sym: 't', unit: 's', value: 3, min: 0, step: 0.5 }],
    result: { sym: 'h', unit: 'm' },
    solve: ({ t }) => (G_EARTH * t * t) / 2,
  },
  {
    id: 'kepler3',
    scientist: 'kepler',
    field: 'space',
    formula: 'T² = a³',
    vars: [{ key: 'a', sym: 'a', unit: 'AU', value: 1.52, min: 0, step: 0.1 }],
    result: { sym: 'T', unit: 'yr' },
    solve: ({ a }) => Math.pow(a, 1.5),
  },
  {
    id: 'refraction',
    scientist: 'snell',
    field: 'waves',
    formula: 'n₁ · sin θ₁ = n₂ · sin θ₂',
    vars: [
      { key: 'n1', sym: 'n₁', unit: '', value: 1, min: 1, step: 0.01 },
      { key: 'a1', sym: 'θ₁', unit: '°', value: 30, min: 0, step: 1 },
      { key: 'n2', sym: 'n₂', unit: '', value: 1.33, min: 1, step: 0.01 },
    ],
    result: { sym: 'θ₂', unit: '°' },
    solve: ({ n1, a1, n2 }) => {
      const s = (n1 * Math.sin(a1 * RAD)) / n2
      // past the critical angle the light does not get out at all
      return Math.abs(s) > 1 ? NaN : Math.asin(s) / RAD
    },
  },
  {
    id: 'pressure',
    scientist: 'pascal',
    field: 'fluids',
    formula: 'p = F / S',
    vars: [
      { key: 'F', sym: 'F', unit: 'N', value: 600, min: 0 },
      { key: 'S', sym: 'S', unit: 'm²', value: 0.03, min: 0.0001, step: 0.01 },
    ],
    result: { sym: 'p', unit: 'Pa' },
    solve: ({ F, S }) => F / S,
  },
  {
    id: 'boyle',
    scientist: 'boyle',
    field: 'heat',
    formula: 'p₁ · V₁ = p₂ · V₂',
    vars: [
      { key: 'p1', sym: 'p₁', unit: 'kPa', value: 100, min: 0 },
      { key: 'V1', sym: 'V₁', unit: 'L', value: 6, min: 0 },
      { key: 'p2', sym: 'p₂', unit: 'kPa', value: 300, min: 0.001 },
    ],
    result: { sym: 'V₂', unit: 'L' },
    solve: ({ p1, V1, p2 }) => (p1 * V1) / p2,
  },
  {
    id: 'hooke',
    scientist: 'hooke',
    field: 'mechanics',
    formula: 'F = k · x',
    vars: [
      { key: 'k', sym: 'k', unit: 'N/m', value: 200, min: 0 },
      { key: 'x', sym: 'x', unit: 'm', value: 0.05, min: 0, step: 0.01 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ k, x }) => k * x,
  },
  {
    id: 'newton2',
    scientist: 'newton',
    field: 'mechanics',
    formula: 'F = m · a',
    vars: [
      { key: 'm', sym: 'm', unit: 'kg', value: 1200, min: 0 },
      { key: 'a', sym: 'a', unit: 'm/s²', value: 3, step: 0.5 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ m, a }) => m * a,
  },
  {
    id: 'gravitation',
    scientist: 'newton',
    field: 'space',
    formula: 'F = G · m₁ · m₂ / r²',
    vars: [
      { key: 'm1', sym: 'm₁', unit: 'kg', value: 5.97e24, min: 0 },
      { key: 'm2', sym: 'm₂', unit: 'kg', value: 70, min: 0 },
      { key: 'r', sym: 'r', unit: 'm', value: 6.371e6, min: 0.001 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ m1, m2, r }) => (G * m1 * m2) / (r * r),
  },
  {
    id: 'bernoulli',
    scientist: 'bernoulli',
    field: 'fluids',
    formula: 'p + ρv²/2 + ρgh = const',
    vars: [
      { key: 'dp', sym: 'Δp', unit: 'Pa', value: 2000, min: 0 },
      { key: 'rho', sym: 'ρ', unit: 'kg/m³', value: 1000, min: 0.001 },
    ],
    result: { sym: 'v', unit: 'm/s' },
    solve: ({ dp, rho }) => Math.sqrt((2 * dp) / rho),
  },
  {
    id: 'coulomb',
    scientist: 'coulomb',
    field: 'electricity',
    formula: 'F = k · q₁ · q₂ / r²',
    vars: [
      { key: 'q1', sym: 'q₁', unit: 'µC', value: 2 },
      { key: 'q2', sym: 'q₂', unit: 'µC', value: 3 },
      { key: 'r', sym: 'r', unit: 'm', value: 0.1, min: 0.0001, step: 0.01 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ q1, q2, r }) => (K_COULOMB * q1 * 1e-6 * q2 * 1e-6) / (r * r),
  },
  {
    id: 'ampere',
    scientist: 'ampere',
    field: 'magnetism',
    formula: 'F = μ₀ · I₁ · I₂ · l / (2π · d)',
    vars: [
      { key: 'I1', sym: 'I₁', unit: 'A', value: 10 },
      { key: 'I2', sym: 'I₂', unit: 'A', value: 10 },
      { key: 'l', sym: 'l', unit: 'm', value: 1, min: 0 },
      { key: 'd', sym: 'd', unit: 'm', value: 0.01, min: 0.0001, step: 0.01 },
    ],
    result: { sym: 'F', unit: 'N' },
    solve: ({ I1, I2, l, d }) => (MU0 * I1 * I2 * l) / (2 * Math.PI * d),
  },
  {
    id: 'ohm',
    scientist: 'ohm',
    field: 'electricity',
    formula: 'I = U / R',
    vars: [
      { key: 'U', sym: 'U', unit: 'V', value: 9 },
      { key: 'R', sym: 'R', unit: 'Ω', value: 220, min: 0.001 },
    ],
    result: { sym: 'I', unit: 'A' },
    solve: ({ U, R }) => U / R,
  },
  {
    id: 'power',
    scientist: 'ohm',
    field: 'electricity',
    formula: 'P = U · I',
    vars: [
      { key: 'U', sym: 'U', unit: 'V', value: 220 },
      { key: 'I', sym: 'I', unit: 'A', value: 5 },
    ],
    result: { sym: 'P', unit: 'W' },
    solve: ({ U, I }) => U * I,
  },
  {
    id: 'induction',
    scientist: 'faraday',
    field: 'magnetism',
    formula: 'ℰ = N · ΔΦ / Δt',
    vars: [
      { key: 'N', sym: 'N', unit: '', value: 100, min: 0, step: 10 },
      { key: 'dPhi', sym: 'ΔΦ', unit: 'Wb', value: 0.01, step: 0.001 },
      { key: 'dt', sym: 'Δt', unit: 's', value: 0.1, min: 0.0001, step: 0.05 },
    ],
    result: { sym: 'ℰ', unit: 'V' },
    solve: ({ N, dPhi, dt }) => (N * dPhi) / dt,
  },
  {
    id: 'doppler',
    scientist: 'doppler',
    field: 'waves',
    formula: 'f′ = f · v / (v − vₛ)',
    vars: [
      { key: 'f', sym: 'f', unit: 'Hz', value: 440, min: 0 },
      { key: 'vs', sym: 'vₛ', unit: 'm/s', value: 30, step: 5 },
    ],
    result: { sym: 'f′', unit: 'Hz' },
    solve: ({ f, vs }) => (vs >= SOUND ? NaN : (f * SOUND) / (SOUND - vs)),
  },
  {
    id: 'jouleHeat',
    scientist: 'joule',
    field: 'heat',
    formula: 'Q = I² · R · t',
    vars: [
      { key: 'I', sym: 'I', unit: 'A', value: 2 },
      { key: 'R', sym: 'R', unit: 'Ω', value: 50, min: 0 },
      { key: 't', sym: 't', unit: 's', value: 60, min: 0 },
    ],
    result: { sym: 'Q', unit: 'J' },
    solve: ({ I, R, t }) => I * I * R * t,
  },
  {
    id: 'junction',
    scientist: 'kirchhoff',
    field: 'electricity',
    formula: 'I = I₁ + I₂ + I₃',
    vars: [
      { key: 'I1', sym: 'I₁', unit: 'A', value: 0.5, step: 0.1 },
      { key: 'I2', sym: 'I₂', unit: 'A', value: 0.3, step: 0.1 },
      { key: 'I3', sym: 'I₃', unit: 'A', value: 0.2, step: 0.1 },
    ],
    result: { sym: 'I', unit: 'A' },
    solve: ({ I1, I2, I3 }) => I1 + I2 + I3,
  },
  {
    id: 'lightWave',
    scientist: 'maxwell',
    field: 'waves',
    formula: 'c = λ · f',
    vars: [{ key: 'f', sym: 'f', unit: 'MHz', value: 100, min: 0.000001 }],
    result: { sym: 'λ', unit: 'm' },
    solve: ({ f }) => C / (f * 1e6),
  },
  {
    id: 'period',
    scientist: 'hertz',
    field: 'waves',
    formula: 'T = 1 / f',
    vars: [{ key: 'f', sym: 'f', unit: 'Hz', value: 50, min: 0.000001 }],
    result: { sym: 'T', unit: 's' },
    solve: ({ f }) => 1 / f,
  },
  {
    id: 'photon',
    scientist: 'planck',
    field: 'modern',
    formula: 'E = h · f',
    vars: [{ key: 'f', sym: 'f', unit: 'THz', value: 540, min: 0 }],
    result: { sym: 'E', unit: 'eV' },
    solve: ({ f }) => (H_PLANCK * f * 1e12) / EV,
  },
  {
    id: 'massEnergy',
    scientist: 'einstein',
    field: 'modern',
    formula: 'E = m · c²',
    vars: [{ key: 'm', sym: 'm', unit: 'g', value: 1, min: 0 }],
    result: { sym: 'E', unit: 'J' },
    solve: ({ m }) => (m / 1000) * C * C,
  },
  {
    id: 'bohrLevels',
    scientist: 'bohr',
    field: 'modern',
    formula: 'Eₙ = −13.6 eV / n²',
    vars: [{ key: 'n', sym: 'n', unit: '', value: 2, min: 1, step: 1 }],
    result: { sym: 'Eₙ', unit: 'eV' },
    solve: ({ n }) => (n < 1 ? NaN : -13.6 / (Math.round(n) * Math.round(n))),
  },
]

/** The values a law's calculator starts with. */
export const startValues = (law: Law) => Object.fromEntries(law.vars.map((v) => [v.key, v.value]))

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }

/** A number as a person reads it: 686, 0.041, 2.23 or 8.99 × 10¹³. */
export function formatValue(value: number): string {
  if (!Number.isFinite(value)) return '—'
  if (value === 0) return '0'
  const size = Math.abs(value)
  if (size >= 1e6 || size < 1e-3) {
    const [mantissa, exponent] = value.toExponential(2).split('e')
    const power = String(Number(exponent)).replace(/./g, (d) => SUPERSCRIPT[d] ?? d)
    return `${Number(mantissa)} × 10${power}`
  }
  const digits = size >= 100 ? 1 : size >= 1 ? 3 : 4
  return String(Number(value.toFixed(digits)))
}
