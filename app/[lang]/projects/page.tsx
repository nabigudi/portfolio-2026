import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { lang } from 'next/root-params'
import { Link } from '@/components/ui/link'
import { getLocale } from '../locales'
import { PageShell } from '@/components/layout/page-shell'
import { PageTitle } from '@/components/layout/page-title'

export default async function ProjectsPage() {
  const dict = await getLocale()
  const locale = await lang()

  return (
    <PageShell>
      <PageTitle
        title={dict.projects.title}
        description={dict.projects.description}
      />
      <ul className="grid gap-6 sm:grid-cols-2">
        {dict.projects.items.map((project) => (
          <li key={project.slug}>
            <Card className="h-full border border-border shadow-none">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">
                    {project.type}
                  </span>
                </div>
                <CardDescription>
                  {project.date}
                  <span className="text-border"> · </span>
                  {project.stack}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <p className="text-sm leading-6 text-muted-foreground">
                  {project.summary}
                </p>
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="mt-4"
                >
                  {dict.projects.viewProject}
                </Link>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}