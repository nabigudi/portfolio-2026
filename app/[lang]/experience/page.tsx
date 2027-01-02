import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getLocale } from "../locales";
import { PageShell } from "@/components/layout/page-shell";
import { PageTitle } from "@/components/layout/page-title";

export default async function ExperiencePage() {
  const dict = await getLocale();

  return (
    <PageShell>
      <PageTitle
        title={dict.experience.title}
        description={dict.experience.description}
      />
      <ol className="flex flex-col gap-6">
        {dict.experience.items.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <Card className="border border-border shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">{job.role}</CardTitle>
                <CardDescription className="text-base font-medium text-primary">
                  {job.company}
                </CardDescription>
                <CardDescription>
                  {job.period}
                  <span className="text-border"> · </span>
                  {job.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 ps-5 text-sm leading-7 text-muted-foreground">
                  {job.highlights.map((highlight) => (
                    <li key={highlight.slice(0, 40)}>{highlight}</li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-medium text-primary">
                    {dict.experience.stackLabel}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    {job.stack}
                  </p>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
