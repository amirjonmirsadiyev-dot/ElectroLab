import { ArrowRight, LayoutGrid, Search, X } from 'lucide-react'
import { useDeferredValue, useMemo, useState, type CSSProperties } from 'react'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { buildPreset, PRESET_CATEGORIES, PRESET_INFO, PRESET_ORDER, type PresetCategory, type PresetId, type PresetLevel } from '@/circuit/presets'
import type { PartType } from '@/circuit/types'
import { LevelMark, SHELVES, Thumb } from '@/editor/ExamplesGallery'
import { PartArt } from '@/editor/PartArt'
import { DICTIONARIES, useI18n, type Dictionary } from '@/i18n'
import { useSectionsBook } from '@/i18n/sections'
import { foldSearch } from '@/lib/fold'
import { cn } from '@/lib/utils'
import { useCircuit } from '@/store/circuit'
import { SectionHeader } from '../SectionHeader'

/*
 * The Ready projects section: every finished example as a full page of
 * cards. Each card shows the project's picture, what it does, how hard it is
 * and every part it is built from; one button puts it on the board.
 */

type Shelf = 'all' | PresetCategory

const screenWords = (t: Dictionary) => ({ ...t.gallery.screens, citySign: t.display.samples.citySign })

/** The kinds of parts a project uses, each once, in the order they appear. */
function partsOf(id: PresetId): PartType[] {
  const seen = new Set<PartType>()
  for (const node of buildPreset(id).nodes) seen.add(node.data.type)
  return [...seen]
}

function useSearchIndex(t: Dictionary) {
  return useMemo(() => {
    const en = DICTIONARIES.en
    const parts = new Map<PresetId, PartType[]>()
    const text = new Map<PresetId, string>()
    for (const id of PRESET_ORDER) {
      const used = partsOf(id)
      parts.set(id, used)
      const { category } = PRESET_INFO[id]
      text.set(
        id,
        foldSearch(
          [
            t.presets[id].name,
            t.presets[id].description,
            t.gallery.categories[category].name,
            en.presets[id].name,
            ...used.map((p) => `${t.parts[p]?.name ?? ''} ${en.parts[p]?.name ?? ''}`),
          ].join(' '),
        ),
      )
    }
    return { parts, text }
  }, [t])
}

function ProjectCard({ id, parts, onOpen }: { id: PresetId; parts: PartType[]; onOpen: (id: PresetId) => void }) {
  const { t } = useI18n()
  const book = useSectionsBook()
  const { category, level } = PRESET_INFO[id]
  return (
    <article
      className="example-card group flex flex-col"
      style={{ '--shelf': SHELVES[category].accent } as CSSProperties}
      aria-labelledby={`project-${id}`}
    >
      <Thumb id={id} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 px-3.5 pt-3 pb-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 id={`project-${id}`} className="text-[14.5px] leading-snug font-semibold">
            {t.presets[id].name}
          </h3>
          <LevelMark level={level} />
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{t.presets[id].description}</p>
        <div className="mt-1">
          <p className="mb-1 text-[10.5px] font-medium tracking-wide text-muted-foreground/80 uppercase">{book.projects.parts}</p>
          <ul className="flex flex-wrap gap-1">
            {parts.map((part) => (
              <li
                key={part}
                className="flex items-center gap-1 rounded-md bg-muted/70 py-0.5 ps-0.5 pe-1.5 text-[11px] leading-tight"
                title={t.parts[part]?.name}
              >
                <PartArt partType={part} size={16} className="size-4" />
                <span className="max-w-28 truncate">{t.parts[part]?.name ?? part}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onOpen(id)}
          className="mt-auto flex items-center justify-center gap-1.5 rounded-lg bg-[var(--shelf)] px-3 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          style={{ marginTop: 10 }}
        >
          {book.projects.open}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </article>
  )
}

export default function ProjectsPage() {
  const { t } = useI18n()
  const book = useSectionsBook()
  const index = useSearchIndex(t)
  const [shelf, setShelf] = useState<Shelf>('all')
  const [level, setLevel] = useState<'any' | PresetLevel>('any')
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const [pending, setPending] = useState<PresetId | null>(null)

  const matches = useMemo(() => {
    const words = foldSearch(deferred).split(/\s+/).filter(Boolean)
    return PRESET_ORDER.filter(
      (id) =>
        (shelf === 'all' || PRESET_INFO[id].category === shelf) &&
        (level === 'any' || PRESET_INFO[id].level === level) &&
        words.every((w) => index.text.get(id)!.includes(w)),
    )
  }, [deferred, shelf, level, index])

  const counts = useMemo(() => {
    const result = new Map<PresetCategory, number>()
    for (const id of PRESET_ORDER) result.set(PRESET_INFO[id].category, (result.get(PRESET_INFO[id].category) ?? 0) + 1)
    return result
  }, [])

  const open = (id: PresetId) => {
    useCircuit.getState().load(buildPreset(id, screenWords(t)))
    window.location.hash = '#/'
    toast.success(book.projects.opened(t.presets[id].name))
  }
  const ask = (id: PresetId) => (useCircuit.getState().nodes.length > 0 ? setPending(id) : open(id))

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <SectionHeader current="projects" title={book.projects.title} />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <section className="border-b bg-gradient-to-b from-emerald-500/10 to-transparent">
          <div className="mx-auto max-w-6xl px-4 pt-8 pb-5 sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{book.projects.title}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">{book.projects.intro(PRESET_ORDER.length)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <label className="relative flex min-w-0 flex-1 basis-64 items-center">
                <Search className="pointer-events-none absolute start-3 size-4 text-muted-foreground" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={book.projects.search}
                  aria-label={book.projects.search}
                  className="h-10 w-full rounded-xl border bg-background ps-9 pe-9 text-sm shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="absolute end-2 rounded p-1 text-muted-foreground hover:text-foreground" aria-label={t.gallery.clearSearch}>
                    <X className="size-4" />
                  </button>
                )}
              </label>
              <div className="flex rounded-xl border bg-background p-0.5" role="group" aria-label={t.gallery.levelFilter}>
                {(['any', 1, 2, 3] as const).map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    aria-pressed={level === choice}
                    onClick={() => setLevel(choice)}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-medium transition',
                      level === choice ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {choice === 'any' ? book.projects.all : t.gallery.levels[choice]}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <nav className="mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 pb-4 sm:px-6" aria-label={t.gallery.shelves}>
            {(['all', ...PRESET_CATEGORIES] as Shelf[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={shelf === id}
                onClick={() => setShelf(id)}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  shelf === id ? 'border-transparent bg-foreground text-background' : 'bg-background text-muted-foreground hover:text-foreground',
                )}
              >
                {id === 'all' ? <LayoutGrid className="size-3.5" aria-hidden /> : <PartArt partType={SHELVES[id].art} size={16} className="size-4" />}
                {id === 'all' ? book.projects.all : t.gallery.categories[id].short}
                <span className="tabular-nums opacity-60">{id === 'all' ? PRESET_ORDER.length : counts.get(id)}</span>
              </button>
            ))}
          </nav>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          {shelf !== 'all' && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold">{t.gallery.categories[shelf].name}</h3>
              <p className="text-sm text-muted-foreground">{t.gallery.categories[shelf].blurb}</p>
            </div>
          )}
          <p className="mb-3 text-xs text-muted-foreground" aria-live="polite">
            {book.projects.count(matches.length)}
          </p>
          {matches.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">{book.projects.empty}</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {matches.map((id) => (
                <ProjectCard key={id} id={id} parts={index.parts.get(id)!} onOpen={ask} />
              ))}
            </div>
          )}
        </div>
      </main>

      <AlertDialog open={pending !== null} onOpenChange={(next) => !next && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{book.projects.replaceTitle}</AlertDialogTitle>
            <AlertDialogDescription>{book.projects.replaceText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{book.projects.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={() => pending && open(pending)}>{book.projects.replace}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
