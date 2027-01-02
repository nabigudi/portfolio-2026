'use client'

import { usePathname, useRouter } from 'next/navigation'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Locale } from "@/app/[lang]/locales";

type LocaleSwitchProps = {
  lang: Locale
}

export function LocaleSwitch({ lang }: LocaleSwitchProps) {
  const pathname = usePathname()
  const router = useRouter()
  const pathAfterLocale = pathname.replace(/^\/(en|es)(?=\/|$)/, '') || ''

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={0}
      value={[lang]}
      onValueChange={(next) => {
        const locale = next[next.length - 1]
        if (locale === 'en' || locale === 'es') {
          router.push(`/${locale}${pathAfterLocale}`)
        }
      }}
      aria-label="Language"
    >
      <ToggleGroupItem value="en" aria-label="English">
        EN
      </ToggleGroupItem>
      <ToggleGroupItem value="es" aria-label="Español">
        ES
      </ToggleGroupItem>
    </ToggleGroup>
  )
}