import { lang } from 'next/root-params'
import { notFound } from 'next/navigation'

const locales = {
  en: () => import('../locales/en.json').then((module) => module.default),
  es: () => import('../locales/es.json').then((module) => module.default),
}

export type Locale = keyof typeof locales

export const hasLocale = (locale: string): locale is Locale =>
  locale in locales

export const getLocaleDictionary = async (locale: Locale) => {
  if (!hasLocale(locale)) notFound()
  return locales[locale]()
}

export const getLocale = async () => {
  const locale = await lang()
  if (!hasLocale(locale)) notFound()
  return getLocaleDictionary(locale)
}