import type { ReactNode } from 'react'
import { Separator } from '@/components/ui/separator'
import { LabSwitcher, type Lab } from '@/editor/LabSwitcher'
import { LanguageMenu, ThemeToggle } from '@/editor/TopBar'

/** The bar on top of the Projects, Physics and Drone sections: the lab menu, the section's own tools, language and theme. */
export function SectionHeader({ current, title, children }: { current: Lab; title: string; children?: ReactNode }) {
  return (
    <header className="relative z-20 flex h-14 shrink-0 items-center gap-1 border-b bg-background px-2 sm:gap-2 sm:px-3">
      <h1 className="sr-only">{title}</h1>
      <LabSwitcher current={current} />
      {children ? (
        <>
          <Separator orientation="vertical" className="mx-0.5 !h-6 max-sm:hidden" />
          <div className="flex min-w-0 items-center gap-1 overflow-x-auto">{children}</div>
        </>
      ) : null}
      <div className="ms-auto flex shrink-0 items-center gap-0.5">
        <LanguageMenu />
        <ThemeToggle />
      </div>
    </header>
  )
}
