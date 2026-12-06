import { Atom, Blocks, ChevronDown, Drone, Droplets, RadioTower, Workflow, Zap, type LucideIcon } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useI18n } from '@/i18n'
import { useSectionsBook } from '@/i18n/sections'
import { cn } from '@/lib/utils'

/*
 * The site's logo and name are a menu of its labs: the circuit board, the
 * Power Lab (grid, AC, safety), the Hydraulics Lab (water and oil under pressure), the
 * Telecom Lab (phones, towers, 2G–5G) and the Pipeline Lab (GitHub Actions
 * simulated like a circuit). Each lab is a page in the address bar, so the
 * menu only changes the address.
 */

export type Lab = 'board' | 'projects' | 'physics' | 'drone' | 'power' | 'hydraulics' | 'telecom' | 'pipelines'

export const POWER_HASH = '#/power'
export const HYDRAULICS_HASH = '#/hydraulics'
export const TELECOM_HASH = '#/telecom'
export const PIPELINES_HASH = '#/pipelines'
export const PROJECTS_HASH = '#/projects'
export const PHYSICS_HASH = '#/physics'
export const DRONE_HASH = '#/drone'

const ADDRESS: Record<Lab, string> = {
  board: '#/',
  projects: PROJECTS_HASH,
  physics: PHYSICS_HASH,
  drone: DRONE_HASH,
  power: POWER_HASH,
  hydraulics: HYDRAULICS_HASH,
  telecom: TELECOM_HASH,
  pipelines: PIPELINES_HASH,
}
const LABS: Lab[] = ['board', 'projects', 'physics', 'drone', 'power', 'hydraulics', 'telecom', 'pipelines']

/** Starts loading the other labs before one is picked, e.g. when the pointer reaches the menu. */
const preload = () => {
  void import('@/power/PowerLab')
  void import('@/hydraulics/HydraulicsLab')
  void import('@/telecom/TelecomLab')
  void import('@/pipeline/PipelineLab')
  void import('@/sections/projects/ProjectsPage')
  void import('@/sections/physics/PhysicsPage')
  void import('@/sections/drone/DronePage')
}

const MARKS: Record<Exclude<Lab, 'board'>, { icon: LucideIcon; color: string }> = {
  power: { icon: Zap, color: 'oklch(0.68 0.17 60)' },
  hydraulics: { icon: Droplets, color: 'oklch(0.62 0.14 215)' },
  telecom: { icon: RadioTower, color: 'oklch(0.55 0.17 250)' },
  pipelines: { icon: Workflow, color: 'var(--primary)' },
  projects: { icon: Blocks, color: 'oklch(0.6 0.16 150)' },
  physics: { icon: Atom, color: 'oklch(0.56 0.2 300)' },
  drone: { icon: Drone, color: 'oklch(0.6 0.19 25)' },
}

function LabMark({ lab, className }: { lab: Exclude<Lab, 'board'>; className?: string }) {
  const { icon: Icon, color } = MARKS[lab]
  return (
    <span className={cn('grid place-items-center rounded-lg text-white', className)} style={{ background: color }} aria-hidden>
      <Icon className="size-[58%]" />
    </span>
  )
}

export function LabSwitcher({ current }: { current: Lab }) {
  const { t } = useI18n()
  const sections = useSectionsBook()
  const name: Record<Lab, string> = {
    board: t.app.title,
    projects: sections.labs.projects.name,
    physics: sections.labs.physics.name,
    drone: sections.labs.drone.name,
    power: t.toolbar.power,
    hydraulics: t.toolbar.hydraulics,
    telecom: t.toolbar.telecom,
    pipelines: t.toolbar.pipelines,
  }
  const hint: Record<Lab, string> = {
    board: t.app.subtitle,
    projects: sections.labs.projects.hint,
    physics: sections.labs.physics.hint,
    drone: sections.labs.drone.hint,
    power: t.toolbar.powerHint,
    hydraulics: t.toolbar.hydraulicsHint,
    telecom: t.toolbar.telecomHint,
    pipelines: t.toolbar.pipelinesHint,
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${name[current]} · ${t.toolbar.labs}`}
          onPointerEnter={preload}
          onFocus={preload}
          className="group flex min-w-0 shrink-0 items-center gap-2.5 rounded-xl py-1 ps-1 pe-1.5 transition outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-muted"
        >
          <span className="relative shrink-0">
            <BrandLogo className="size-9" />
            {current !== 'board' ? (
              <LabMark lab={current} className="absolute -end-1 -bottom-1 size-[18px] rounded-md ring-2 ring-background" />
            ) : null}
          </span>
          <span className="min-w-0 text-start leading-tight max-sm:hidden">
            <span className="block truncate text-[15px] font-semibold tracking-tight">{name[current]}</span>
            <span className="block truncate text-[11px] text-muted-foreground max-lg:hidden">{hint[current]}</span>
          </span>
          <ChevronDown
            className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
            aria-hidden
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-80 max-w-[calc(100vw-1rem)]">
        <DropdownMenuLabel className="text-xs text-muted-foreground">{t.toolbar.labs}</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={current}
          onValueChange={(lab) => {
            window.location.hash = ADDRESS[lab as Lab]
          }}
        >
          {LABS.map((lab) => (
            <DropdownMenuRadioItem key={lab} value={lab} className="items-start gap-2.5 py-2">
              {lab === 'board' ? <BrandLogo className="size-8" /> : <LabMark lab={lab} className="size-8" />}
              <span className="min-w-0">
                <span className="block font-medium">{name[lab]}</span>
                <span className="block text-xs leading-snug text-muted-foreground">{hint[lab]}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
