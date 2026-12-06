import { BookOpen, Calculator, RotateCcw, Search, Users, X } from 'lucide-react'
import { useDeferredValue, useMemo, useState, type CSSProperties } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useSectionsBook } from '@/i18n/sections'
import type { SectionsBook } from '@/i18n/sections/types'
import { foldSearch } from '@/lib/fold'
import { cn } from '@/lib/utils'
import { SectionHeader } from '../SectionHeader'
import { FIELD_COLORS, FIELDS, formatValue, LAWS, SCIENTISTS, startValues, type Field, type Law, type Scientist } from './laws'

/*
 * The Physicists section: the scientists in the order they lived, each with
 * the laws they found. Every law opens a card with its formula, what it says,
 * where you meet it, and a calculator that answers as you type.
 */

const year = (value: number, book: SectionsBook) => (value < 0 ? book.physics.bc(-value) : String(value))

/** Two letters for the portrait, from the name in the reader's language. */
const initials = (name: string) => {
  const words = name.split(/[\s-]+/).filter(Boolean)
  const last = words[words.length - 1] ?? name
  return (words.length > 1 ? words[0][0] + last[0] : last.slice(0, 2)).toUpperCase()
}

function Portrait({ scientist, name, size = 56 }: { scientist: Scientist; name: string; size?: number }) {
  const color = FIELD_COLORS[scientist.field]
  return (
    <span
      aria-hidden
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-2xl font-bold text-white shadow-sm"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `radial-gradient(120% 120% at 20% 10%, color-mix(in oklch, ${color} 55%, white), ${color} 55%, color-mix(in oklch, ${color} 70%, black))`,
      }}
    >
      {/* faint orbits, like an atom, behind the letters */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full opacity-25">
        <ellipse cx="50" cy="50" rx="46" ry="16" fill="none" stroke="white" strokeWidth="2" />
        <ellipse cx="50" cy="50" rx="46" ry="16" fill="none" stroke="white" strokeWidth="2" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="46" ry="16" fill="none" stroke="white" strokeWidth="2" transform="rotate(120 50 50)" />
      </svg>
      <span className="relative">{initials(name)}</span>
    </span>
  )
}

function FieldChip({ field, small }: { field: Field; small?: boolean }) {
  const book = useSectionsBook()
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full font-medium', small ? 'px-1.5 py-px text-[10.5px]' : 'px-2 py-0.5 text-xs')}
      style={{ color: FIELD_COLORS[field], background: `color-mix(in oklch, ${FIELD_COLORS[field]} 12%, transparent)` }}
    >
      {book.physics.fields[field]}
    </span>
  )
}

/** The calculator of one law: an input for each letter and the answer underneath, worked out as you type. */
function LawCalculator({ law }: { law: Law }) {
  const book = useSectionsBook()
  const texts = book.physics.lawTexts[law.id]
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(startValues(law)).map(([k, v]) => [k, String(v)])),
  )
  const numbers = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, Number(v.replace(',', '.'))]))
  const valid = law.vars.every((v) => values[v.key].trim() !== '' && Number.isFinite(numbers[v.key]) && (v.min === undefined || numbers[v.key] >= v.min))
  const answer = valid ? law.solve(numbers) : NaN
  const color = FIELD_COLORS[law.field]

  return (
    <div className="rounded-2xl border bg-muted/40 p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{book.physics.inputs}</p>
        <button
          type="button"
          onClick={() => setValues(Object.fromEntries(Object.entries(startValues(law)).map(([k, v]) => [k, String(v)])))}
          className="flex items-center gap-1 rounded-md px-1.5 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          {book.physics.reset}
        </button>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {law.vars.map((v) => (
          <label key={v.key} className="block">
            <span className="mb-1 block text-xs text-muted-foreground">
              <b className="font-serif text-sm text-foreground italic">{v.sym}</b> — {texts.vars[v.key]}
            </span>
            <span className="flex items-center rounded-lg border bg-background focus-within:ring-3 focus-within:ring-ring/40">
              <input
                inputMode="decimal"
                value={values[v.key]}
                onChange={(e) => setValues((s) => ({ ...s, [v.key]: e.target.value }))}
                className="h-9 min-w-0 flex-1 bg-transparent px-2.5 text-sm tabular-nums outline-none"
                dir="ltr"
              />
              {v.unit && <span className="pe-2.5 text-xs text-muted-foreground">{v.unit}</span>}
            </span>
          </label>
        ))}
      </div>
      <div
        className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-xl px-4 py-3"
        style={{ background: `color-mix(in oklch, ${color} 12%, transparent)` }}
        aria-live="polite"
      >
        <span className="text-xs font-semibold tracking-wide uppercase" style={{ color }}>
          {book.physics.answer}
        </span>
        <span className="text-xs text-muted-foreground">{texts.result}:</span>
        {Number.isFinite(answer) ? (
          <span className="text-xl font-bold tabular-nums" dir="ltr">
            <span className="font-serif italic">{law.result.sym}</span> = {formatValue(answer)}{' '}
            <span className="text-sm font-medium text-muted-foreground">{law.result.unit}</span>
          </span>
        ) : (
          <span className="text-sm font-medium text-muted-foreground">{book.physics.impossible}</span>
        )}
      </div>
    </div>
  )
}

function LawDialog({ law, onClose }: { law: Law | null; onClose: () => void }) {
  const book = useSectionsBook()
  const scientist = law ? SCIENTISTS.find((s) => s.id === law.scientist)! : null
  const texts = law ? book.physics.lawTexts[law.id] : null
  return (
    <Dialog open={law !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-xl">
        {law && scientist && texts && (
          <>
            <div className="flex items-center gap-3 pe-6">
              <Portrait scientist={scientist} name={book.physics.scientists[scientist.id].name} size={44} />
              <div className="min-w-0">
                <DialogTitle className="text-lg leading-tight">{texts.name}</DialogTitle>
                <DialogDescription className="mt-0.5">
                  {book.physics.scientists[scientist.id].name} · {year(scientist.born, book)}
                </DialogDescription>
              </div>
            </div>
            <div
              className="my-1 rounded-2xl border px-4 py-5 text-center font-serif text-2xl tracking-wide sm:text-3xl"
              dir="ltr"
              style={{ background: `linear-gradient(135deg, color-mix(in oklch, ${FIELD_COLORS[law.field]} 10%, transparent), transparent)` }}
            >
              {law.formula}
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{book.physics.statement}</p>
                <p className="mt-1 leading-relaxed">{texts.statement}</p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{book.physics.example}</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">{texts.example}</p>
              </div>
            </div>
            <LawCalculator key={law.id} law={law} />
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function ScientistCard({ scientist, laws, onLaw }: { scientist: Scientist; laws: Law[]; onLaw: (law: Law) => void }) {
  const book = useSectionsBook()
  const person = book.physics.scientists[scientist.id]
  return (
    <article
      className="relative flex flex-col rounded-2xl border bg-card p-4 shadow-xs transition hover:shadow-md"
      style={{ '--field': FIELD_COLORS[scientist.field] } as CSSProperties}
    >
      <div className="flex items-start gap-3">
        <Portrait scientist={scientist} name={person.name} />
        <div className="min-w-0 flex-1">
          <h3 className="text-base leading-tight font-semibold">{person.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            {book.physics.lived(year(scientist.born, book), year(scientist.died, book))}
          </p>
          <p className="text-xs text-muted-foreground">{person.country}</p>
        </div>
        <FieldChip field={scientist.field} small />
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{person.bio}</p>
      <ul className="mt-3 space-y-2">
        {laws.map((law) => (
          <li key={law.id}>
            <button
              type="button"
              onClick={() => onLaw(law)}
              className="group flex w-full items-center gap-3 rounded-xl border bg-background px-3 py-2.5 text-start transition hover:border-[var(--field)] focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium">{book.physics.lawTexts[law.id].name}</span>
                <span className="mt-0.5 block truncate font-serif text-[15px] text-foreground/80" dir="ltr">
                  {law.formula}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[var(--field)] transition group-hover:bg-[color-mix(in_oklch,var(--field)_12%,transparent)]">
                <Calculator className="size-3.5" aria-hidden />
                {book.physics.calculate}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function PhysicsPage() {
  const book = useSectionsBook()
  const [field, setField] = useState<Field | 'all'>('all')
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const [law, setLaw] = useState<Law | null>(null)

  const cards = useMemo(() => {
    const words = foldSearch(deferred).split(/\s+/).filter(Boolean)
    return SCIENTISTS.map((scientist) => {
      const person = book.physics.scientists[scientist.id]
      const own = LAWS.filter((l) => l.scientist === scientist.id)
      const shown = own.filter((l) => {
        if (field !== 'all' && l.field !== field && scientist.field !== field) return false
        if (words.length === 0) return true
        const text = foldSearch(`${person.name} ${person.country} ${book.physics.lawTexts[l.id].name} ${l.formula}`)
        return words.every((w) => text.includes(w))
      })
      return { scientist, laws: shown }
    }).filter((card) => card.laws.length > 0)
  }, [deferred, field, book])

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <SectionHeader current="physics" title={book.physics.title} />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <section className="border-b bg-gradient-to-b from-violet-500/10 to-transparent">
          <div className="mx-auto max-w-6xl px-4 pt-8 pb-5 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{book.physics.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">{book.physics.intro}</p>
            <p className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 font-medium tabular-nums">
                <Users className="size-3.5" aria-hidden />
                {SCIENTISTS.length}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 font-medium">
                <BookOpen className="size-3.5" aria-hidden />
                {book.physics.laws(LAWS.length)}
              </span>
            </p>
            <label className="relative mt-5 flex max-w-lg items-center">
              <Search className="pointer-events-none absolute start-3 size-4 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={book.physics.search}
                aria-label={book.physics.search}
                className="h-10 w-full rounded-xl border bg-background ps-9 pe-9 text-sm shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="absolute end-2 rounded p-1 text-muted-foreground hover:text-foreground" aria-label={book.physics.close}>
                  <X className="size-4" />
                </button>
              )}
            </label>
          </div>
          <nav className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pb-4 sm:px-6" aria-label={book.physics.allFields}>
            {(['all', ...FIELDS] as const).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={field === id}
                onClick={() => setField(id)}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  field === id ? 'border-transparent bg-foreground text-background' : 'bg-background text-muted-foreground hover:text-foreground',
                )}
              >
                {id !== 'all' && <span className="size-2 rounded-full" style={{ background: FIELD_COLORS[id] }} aria-hidden />}
                {id === 'all' ? book.physics.allFields : book.physics.fields[id]}
              </button>
            ))}
          </nav>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          {cards.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">{book.physics.empty}</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {cards.map(({ scientist, laws }) => (
                <ScientistCard key={scientist.id} scientist={scientist} laws={laws} onLaw={setLaw} />
              ))}
            </div>
          )}
        </div>
      </main>
      <LawDialog law={law} onClose={() => setLaw(null)} />
    </div>
  )
}
