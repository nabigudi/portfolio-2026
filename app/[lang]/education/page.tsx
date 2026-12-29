import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { getLocale } from '../locales'
import { PageHeading, PageShell } from '../page-shell'

export default async function EducationPage() {
  const dict = await getLocale()

  return (
    <PageShell>
      <PageHeading
        title={dict.education.title}
        description={dict.education.description}
      />
      <ul className="grid gap-6 sm:grid-cols-2">
        {dict.education.items.map((item) => (
          <li key={item.title}>
            <Card className="h-full border border-border shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription className="text-base font-medium text-primary">
                  {item.institution}
                </CardDescription>
                <CardDescription>{item.period}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}