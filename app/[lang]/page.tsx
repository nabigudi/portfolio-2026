import Image from "next/image";
import NextLink from "next/link";
import { lang } from "next/root-params";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLocale } from "./locales";

const exploreHref: Record<string, string> = {
  experience: "/experience",
  projects: "/projects",
  education: "/education",
  about: "/about",
};

export default async function HomePage() {
  const dict = await getLocale();
  const locale = await lang();
  const { home } = dict;

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-12 sm:gap-16 sm:py-16">
      <section className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
        <div className="flex flex-1 flex-col gap-6">
          <div className="relative mx-auto size-32 shrink-0 overflow-hidden rounded-full bg-muted ring-4 ring-primary/10 sm:mx-0 sm:size-36">
            <Image
              src="/me.jpg"
              alt={home.photoAlt}
              fill
              className="object-cover object-top"
              sizes="144px"
            />
          </div>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-primary sm:text-5xl whitespace-pre-line">
            {home.headline}
          </h1>
          <p className="max-w-xl text-lg leading-8 text-muted-foreground">
            {home.subtitle}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              className="rounded-full px-6"
              render={<a href="/Resume-Nabila-Gudino-Ochoa.pdf" download />}
            >
              {home.downloadCv}
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-primary px-6 text-primary hover:bg-primary/5"
              render={<NextLink href={`/${locale}/contact`} />}
            >
              {home.writeMe}
            </Button>
          </div>
        </div>

        <aside className="flex max-w-md flex-1 flex-col gap-6">
          <Card className="border-0 bg-primary text-primary-foreground shadow-none">
            <CardHeader className="gap-4">
              <CardTitle className="text-2xl font-bold">
                {home.status.title}
              </CardTitle>
              <CardContent className="space-y-3 p-0 text-base leading-7">
                <p>
                  <span className="font-bold">{home.status.roleCompany}</span>{" "}
                  {home.status.roleSuffix}
                </p>
                <p>
                  {home.status.languagesPrefix}{" "}
                  <span className="font-bold">
                    {home.status.languagesHighlight}
                  </span>{" "}
                  {home.status.languagesSuffix}
                </p>
                <p className="inline-flex w-fit rounded-lg bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground">
                  {home.status.availability}
                </p>
              </CardContent>
            </CardHeader>
          </Card>

          <Card className="border border-border shadow-none">
            <CardHeader className="gap-5">
              <CardTitle className="text-2xl font-bold text-foreground">
                {home.hiring.title}
              </CardTitle>
              <CardContent className="space-y-5 p-0">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {home.hiring.lookingForLabel}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {home.hiring.role}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {home.hiring.modalityLabel}
                  </p>
                  <p className="mt-1 text-base text-foreground">
                    {home.hiring.modality}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {home.hiring.timeLabel}
                  </p>
                  <p className="mt-1 text-base text-foreground">
                    {home.hiring.time}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {home.hiring.stackLabel}
                  </p>
                  <p className="mt-1 text-base text-foreground">
                    {home.hiring.stack}
                  </p>
                </div>
              </CardContent>
            </CardHeader>
          </Card>
        </aside>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {home.explore.title}
        </h2>
        <ul className="flex flex-wrap gap-4">
          {home.explore.cards.map((card) => (
            <li
              key={card.key}
              className="w-full min-w-0 sm:w-[calc(50%-0.5rem)]"
            >
              <Card className="h-full border border-border shadow-none">
                <CardHeader className="gap-3">
                  <CardTitle className="text-2xl font-bold">
                    {card.title}
                  </CardTitle>
                  <CardContent className="flex flex-1 flex-col gap-3 p-0">
                    <p className="text-base leading-7 text-foreground">
                      {card.description}
                    </p>
                    <p className="text-sm text-muted-foreground">{card.hint}</p>
                    <Link
                      href={`/${locale}${exploreHref[card.key]}`}
                      size="base"
                      className="mt-auto"
                    >
                      {card.cta}
                    </Link>
                  </CardContent>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
