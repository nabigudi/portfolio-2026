import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { getLocaleDictionary, hasLocale, type Locale } from './locales'
import { SiteNav } from '@/components/layout/site-nav'
import { ThemeProvider } from '@/components/layout/theme-provider'
import '../globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Nabila Gudiño Ochoa',
  description: 'Senior Frontend Engineer portfolio',
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }]
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params

  if (!hasLocale(lang)) notFound()

  const dict = await getLocaleDictionary(lang)

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <SiteNav
            lang={lang as Locale}
            labels={dict.nav}
            writeMe={dict.home.writeMe}
            linkedinUrl={dict.contact.linkedinUrl}
            githubUrl={dict.contact.githubUrl}
            linkedinLabel={dict.contact.linkedinLabel}
            githubLabel={dict.contact.githubLabel}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}