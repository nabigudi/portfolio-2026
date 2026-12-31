import { getAllProjectSlugsFromContent } from '@/lib/content'
import {
  getLocaleDictionary,
  hasLocale,
  type Locale,
  type ProjectItem,
} from '@/app/[lang]/locales'

export type { ProjectItem } from '@/app/[lang]/locales'

export function getAllProjectSlugs(): string[] {
  return getAllProjectSlugsFromContent()
}

export async function getProjectBySlug(
  locale: Locale,
  slug: string,
): Promise<ProjectItem | undefined> {
  if (!hasLocale(locale)) return undefined
  const dict = await getLocaleDictionary(locale)
  return dict.projects.items.find((item) => item.slug === slug)
}

export async function generateProjectStaticParams() {
  const slugs = getAllProjectSlugs()
  const locales: Locale[] = ['en', 'es']

  return locales.flatMap((lang) =>
    slugs.map((slug) => ({ lang, slug })),
  )
}