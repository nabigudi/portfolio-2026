import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { getLocale } from '../locales'
import { PageShell } from '@/components/layout/page-shell'
import { PageTitle } from '@/components/layout/page-title'

export default async function EducationPage() {
  const dict = await getLocale()

  return (
    <PageShell>
      <PageTitle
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