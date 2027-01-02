import { getLocale } from '../locales'
import { PageShell } from '@/components/layout/page-shell'
import { PageTitle } from '@/components/layout/page-title'

export default async function AboutPage() {
  const dict = await getLocale()

  return (
    <PageShell>
      <PageTitle title={dict.about.title} />
      <div className="space-y-6 text-base leading-8 text-muted-foreground">
        {dict.about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </PageShell>
  )
}