import { useI18n, type Lang } from '@/i18n'
import { enSections } from './en'
import type { SectionsBook } from './types'
import { uzSections } from './uz'

// Arabic and Persian readers get English here until these sections are translated
const BOOKS: Record<Lang, SectionsBook> = { en: enSections, uz: uzSections, ar: enSections, fa: enSections }

/** The Projects, Physics and Drone sections' words in the reader's language. */
export function useSectionsBook() {
  const { lang } = useI18n()
  return BOOKS[lang] ?? enSections
}

export function sectionsBookFor(lang: Lang) {
  return BOOKS[lang] ?? enSections
}
