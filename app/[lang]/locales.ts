import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'
import {
  educationConstants,
  experienceCompanies,
  getSharedProject,
  homeConstants,
  site,
} from '@/lib/content'

const locales = {
  en: () => import('../locales/en.json').then((module) => module.default),
  es: () => import('../locales/es.json').then((module) => module.default),
}

export type Locale = keyof typeof locales

type LocaleMessages = Awaited<ReturnType<(typeof locales)['en']>>

export type ProjectImage = {
  src: string
  alt: string
}

export type ProjectItem = {
  slug: string
  name: string
  title: string
  type: string
  date: string
  stack: string
  summary: string
  story: string[]
  images: ProjectImage[]
  url: string
  urlCode?: string
}

export type LocaleDictionary = {
  nav: LocaleMessages['nav'] & { brand: string }
  home: Omit<LocaleMessages['home'], 'status' | 'hiring' | 'explore'> & {
    status: LocaleMessages['home']['status'] & {
      roleCompany: string
    }
    hiring: LocaleMessages['home']['hiring'] & {
      role: string
      stack: string
    }
    explore: Omit<LocaleMessages['home']['explore'], 'cards'> & {
      cards: Array<
        Omit<LocaleMessages['home']['explore']['cards'][number], 'slug'> & {
          key: string
        }
      >
    }
  }
  education: Omit<LocaleMessages['education'], 'items'> & {
    items: Array<{
      title: string
      institution: string
      period: string
    }>
  }
  about: LocaleMessages['about']
  experience: Omit<LocaleMessages['experience'], 'items'> & {
    items: Array<
      LocaleMessages['experience']['items'][number] & {
        company: string
        stack: string
      }
    >
  }
  projects: Omit<LocaleMessages['projects'], 'items'> & {
    items: ProjectItem[]
  }
  contact: LocaleMessages['contact'] & typeof site.contact
}

function mergeDictionary(raw: LocaleMessages): LocaleDictionary {
  const educationItems = [
    ...raw.education.items,
    { ...educationConstants.sharedItem },
  ]

  const experienceItems = raw.experience.items.map((item, index) => {
    const shared = experienceCompanies[index]
    if (!shared) {
      throw new Error(
        `Experience item count (${raw.experience.items.length}) does not match shared companies (${experienceCompanies.length})`,
      )
    }
    return {
      ...item,
      company: shared.company,
      stack: shared.stack,
    }
  })

  const projectItems: ProjectItem[] = raw.projects.items.map((item) => {
    const shared = getSharedProject(item.slug)
    if (!shared) {
      throw new Error(`Unknown project slug in locale: ${item.slug}`)
    }
    if (item.images.length !== shared.imageSrcs.length) {
      throw new Error(
        `Image count mismatch for project ${item.slug}: locale has ${item.images.length}, shared has ${shared.imageSrcs.length}`,
      )
    }
    const images: ProjectImage[] = item.images.map((image, index) => ({
      alt: image.alt,
      src: shared.imageSrcs[index]!,
    }))
    return {
      slug: shared.slug,
      name: shared.name,
      title: item.title,
      type: item.type,
      date: item.date,
      stack: shared.stack,
      summary: item.summary,
      story: item.story,
      images,
      url: shared.url,
      ...(shared.urlCode !== undefined ? { urlCode: shared.urlCode } : {}),
    }
  })

  const exploreCards = raw.home.explore.cards.map((card, index) => {
    const key = homeConstants.exploreCardKeys[index]
    if (!key) {
      throw new Error(`Explore card at index ${index} has no shared key`)
    }
    return {
      key,
      title: card.title,
      description: card.description,
      hint: card.hint,
      cta: card.cta,
    }
  })

  return {
    nav: {
      ...raw.nav,
      brand: site.brand,
    },
    home: {
      ...raw.home,
      status: {
        ...raw.home.status,
        roleCompany: homeConstants.status.roleCompany,
      },
      hiring: {
        ...raw.home.hiring,
        role: homeConstants.hiring.role,
        stack: homeConstants.hiring.stack,
      },
      explore: {
        ...raw.home.explore,
        cards: exploreCards,
      },
    },
    education: {
      ...raw.education,
      items: educationItems,
    },
    about: raw.about,
    experience: {
      ...raw.experience,
      items: experienceItems,
    },
    projects: {
      ...raw.projects,
      items: projectItems,
    },
    contact: {
      ...raw.contact,
      ...site.contact,
    },
  }
}

export const hasLocale = (locale: string): locale is Locale =>
  locale in locales

export const getLocaleDictionary = async (
  locale: Locale,
): Promise<LocaleDictionary> => {
  if (!hasLocale(locale)) notFound()
  const raw = await locales[locale]()
  return mergeDictionary(raw)
}

export const getLocale = async (): Promise<LocaleDictionary> => {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return getLocaleDictionary(locale)
}