import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AnchorLink, Link } from "@/components/ui/link";
import { generateProjectStaticParams, getProjectBySlug } from "@/lib/projects";
import { getLocaleDictionary, hasLocale, type Locale } from "../../locales";
import { PageShell } from "../../page-shell";

export async function generateStaticParams() {
  return generateProjectStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};

  const project = await getProjectBySlug(lang, slug);
  if (!project) return {};

  return {
    title: `${project.title} | Nabila Gudiño Ochoa`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;

  if (!hasLocale(lang)) notFound();

  const dict = await getLocaleDictionary(lang as Locale);
  const project = await getProjectBySlug(lang as Locale, slug);

  if (!project) notFound();

  const { projects } = dict;

  return (
    <PageShell className="max-w-5xl">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 text-sm text-muted-foreground"
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href={`/${lang}/projects`} variant="muted">
              {projects.breadcrumbProjects}
            </Link>
          </li>
          <li aria-hidden className="text-border">
            /
          </li>
          <li className="font-medium text-foreground">{project.name}</li>
        </ol>
      </nav>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {project.title}
          </h1>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">
            {project.type}
          </span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{project.date}</p>
      </header>

      <div className="space-y-10">
        <section className="space-y-4">
          {project.story.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="text-base leading-8 text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {project.images.length > 0 ? (
          <section>
            <h2 className="mb-4 text-sm font-medium text-primary">
              {projects.screenshotsHeading}
            </h2>
            <ul className="flex flex-col gap-6">
              {project.images.map((image) => (
                <li key={image.src}>
                  <figure className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="relative w-full">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={1200}
                        height={800}
                        className="h-auto w-full"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                      />
                    </div>
                    <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                      {image.alt}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="border-t border-border pt-8">
          <h2 className="text-sm font-medium text-primary">
            {projects.stackLabel}
          </h2>
          <p className="mt-2 text-base leading-7 text-foreground">
            {project.stack}
          </p>
        </section>
        <div className="flex flex-row justify-between">
          {project.urlCode && (
            <AnchorLink
              href={project.urlCode}
              target="_blank"
              rel="noopener noreferrer"
              size="base"
            >
              {projects.viewProject}
            </AnchorLink>
          )}
          <AnchorLink
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            size="base"
          >
            {projects.visitLiveProject}
          </AnchorLink>
        </div>

        <p>
          <Link href={`/${lang}/projects`} variant="muted" size="base">
            ← {projects.backToProjects}
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
