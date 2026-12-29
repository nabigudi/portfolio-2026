import { getLocale } from '../locales'
import { PageHeading, PageShell } from '../page-shell'

export default async function AboutPage() {
  const dict = await getLocale()

  return (
    <PageShell>
      <PageHeading title={dict.about.title} />
      <div className="space-y-6 text-base leading-8 text-muted-foreground">
        {dict.about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </PageShell>
  )
}