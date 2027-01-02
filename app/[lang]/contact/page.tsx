import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { Link } from "@/components/ui/link";
import { getLocale } from "../locales";
import { PageShell } from "@/components/layout/page-shell";
import { PageTitle } from "@/components/layout/page-title";

export default async function ContactPage() {
  const dict = await getLocale();

  return (
    <PageShell>
      <PageTitle
        title={dict.contact.title}
        description={dict.contact.intro}
      />
      <address className="not-italic">
        <Card className="border border-border shadow-none">
          <CardHeader>
            <CardTitle className="text-xl">{dict.contact.name}</CardTitle>
            <p className="text-muted-foreground">{dict.contact.location}</p>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              <li>
                <Link
                  className="inline-flex items-center gap-2 font-medium"
                  href={dict.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedinIcon />
                  {dict.contact.linkedinLabel}
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex items-center gap-2 font-medium"
                  href={dict.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon />
                  {dict.contact.githubLabel}
                </Link>
              </li>
            </ul>
            <Button
              nativeButton={false}
              className="mt-8 rounded-full px-6"
              variant="secondary"
              render={
                <a href={`mailto:${dict.contact.email}`}>
                  {dict.contact.emailCta}
                </a>
              }
            />
          </CardContent>
        </Card>
      </address>
    </PageShell>
  );
}