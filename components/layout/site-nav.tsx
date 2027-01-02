"use client";

import Image from "next/image";
import NextLink from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GithubIcon } from "@/components/icons/github";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { cn } from "cn";
import type { Locale } from "@/app/[lang]/locales";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { ThemeSwitch } from "@/components/layout/theme-switch";

type NavKey = "home" | "about" | "experience" | "projects" | "contact";

type SiteNavProps = {
  lang: Locale;
  labels: {
    brand: string;
    brandHomeAria: string;
    openMenu: string;
    closeMenu: string;
    home: string;
    about: string;
    experience: string;
    projects: string;
    contact: string;
  };
  writeMe: string;
  linkedinUrl: string;
  githubUrl: string;
  linkedinLabel: string;
  githubLabel: string;
};

const navItems: { key: NavKey; href: string }[] = [
  { key: "home", href: "" },
  { key: "about", href: "/about" },
  { key: "experience", href: "/experience" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
];

const desktopNavItems = navItems.filter((item) => item.key !== "home");

function NavBrand({
  lang,
  brand,
  brandHomeAria,
  onNavigate,
  className,
}: {
  lang: Locale;
  brand: string;
  brandHomeAria: string;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={`/${lang}`}
      variant="muted"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 font-semibold text-foreground no-underline hover:text-foreground",
        className,
      )}
      aria-label={brandHomeAria}
      onClick={onNavigate}
    >
      <span className="relative block h-8 w-11 shrink-0">
        <Image
          src="/logo-light.png"
          alt=""
          width={109}
          height={74}
          className="h-8 w-auto dark:hidden"
          preload
        />
        <Image
          src="/logo-dark.png"
          alt=""
          width={109}
          height={74}
          className="hidden h-8 w-auto dark:block"
          preload
        />
      </span>
      <span className="text-base tracking-tight">{brand}</span>
    </Link>
  );
}

function NavLinkList({
  lang,
  labels,
  isActive,
  keys,
  onNavigate,
  className,
  linkClassName,
}: {
  lang: Locale;
  labels: SiteNavProps["labels"];
  isActive: (href: string) => boolean;
  keys: NavKey[];
  onNavigate?: () => void;
  className?: string;
  linkClassName?: string;
}) {
  return (
    <ul className={className}>
      {keys.map((key) => {
        const item = navItems.find((entry) => entry.key === key);
        if (!item) return null;
        const { href } = item;
        const active = isActive(href);
        return (
          <li key={key}>
            <Link
              href={`/${lang}${href}`}
              variant={active ? "accent" : "muted"}
              className={cn("font-medium", linkClassName)}
              onClick={onNavigate}
            >
              {labels[key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function MenuButton({
  open,
  openLabel,
  closeLabel,
  controlsId,
  onClick,
}: {
  open: boolean;
  openLabel: string;
  closeLabel: string;
  controlsId: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="relative flex size-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? closeLabel : openLabel}
      onClick={onClick}
    >
      <span className="sr-only">{open ? closeLabel : openLabel}</span>
      <span className="relative block h-4 w-5" aria-hidden>
        <span
          className={cn(
            "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
            open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
          )}
        />
        <span
          className={cn(
            "absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-out",
            open ? "scale-x-0 opacity-0" : "opacity-100",
          )}
        />
        <span
          className={cn(
            "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
            open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
          )}
        />
      </span>
    </button>
  );
}

export function SiteNav({
  lang,
  labels,
  writeMe,
  linkedinUrl,
  githubUrl,
  linkedinLabel,
  githubLabel,
}: SiteNavProps) {
  const pathname = usePathname();
  const menuId = useId();
  const headerBarRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  useLayoutEffect(() => {
    const headerBar = headerBarRef.current;
    if (!headerBar) return;

    const updateHeaderHeight = () => {
      const height = headerBar.offsetHeight;
      setHeaderHeight(height);
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${height}px`,
      );
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(headerBar);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  const isActive = (href: string) => {
    const full = `/${lang}${href}`;
    if (href === "") return pathname === `/${lang}` || pathname === `/${lang}/`;
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] border-b border-border bg-card backdrop-blur-sm md:bg-card/80">
        <div
          ref={headerBarRef}
          className="relative z-[71] mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4"
        >
          <NavBrand
            lang={lang}
            brand={labels.brand}
            brandHomeAria={labels.brandHomeAria}
            onNavigate={closeMenu}
          />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            <NavLinkList
              lang={lang}
              labels={labels}
              isActive={isActive}
              keys={desktopNavItems.map((item) => item.key)}
              className="flex items-center gap-6"
            />
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeSwitch />
            <LocaleSwitch lang={lang} />
          </div>

          <div className="md:hidden">
            <MenuButton
              open={menuOpen}
              openLabel={labels.openMenu}
              closeLabel={labels.closeMenu}
              controlsId={menuId}
              onClick={() => setMenuOpen((value) => !value)}
            />
          </div>
        </div>

        <div
          id={menuId}
          className={cn(
            "fixed inset-0 z-60 flex h-dvh flex-col bg-transparent transition-[visibility,opacity] duration-300 md:hidden",
            menuOpen
              ? "visible opacity-100"
              : "pointer-events-none invisible opacity-0",
          )}
          style={{
            paddingTop: headerHeight > 0 ? headerHeight : ("4.5rem" as const),
          }}
          aria-hidden={!menuOpen}
        >
          <div className="flex min-h-0 flex-1 flex-col border-t border-border">
            <div className="flex min-h-0 flex-1 flex-col bg-card dark:bg-muted">
              <nav
                className="flex-1 overflow-y-auto px-6 py-8"
                aria-label="Main"
              >
                <NavLinkList
                  lang={lang}
                  labels={labels}
                  isActive={isActive}
                  keys={navItems.map((item) => item.key)}
                  onNavigate={closeMenu}
                  className="flex flex-col gap-6 text-lg"
                  linkClassName="text-lg"
                />
              </nav>

              <div className="flex shrink-0 items-center gap-3 px-6 pb-6">
                <ThemeSwitch />
                <LocaleSwitch lang={lang} />
              </div>
            </div>

            <div className="shrink-0 border-t border-border bg-background px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="flex items-center justify-between gap-4">
                <MobileSocialLinks
                  linkedinUrl={linkedinUrl}
                  githubUrl={githubUrl}
                  linkedinLabel={linkedinLabel}
                  githubLabel={githubLabel}
                />
                <Button
                  className="rounded-full px-5"
                  nativeButton={false}
                  render={
                    <NextLink href={`/${lang}/contact`} onClick={closeMenu} />
                  }
                >
                  {writeMe}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        className="shrink-0"
        style={{
          height: headerHeight > 0 ? headerHeight : "4.5rem",
        }}
        aria-hidden
      />
    </>
  );
}

function MobileSocialLinks({
  linkedinUrl,
  githubUrl,
  linkedinLabel,
  githubLabel,
}: {
  linkedinUrl: string;
  githubUrl: string;
  linkedinLabel: string;
  githubLabel: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex size-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-muted"
        aria-label={linkedinLabel}
      >
        <LinkedinIcon className="size-5" />
      </a>
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex size-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-muted"
        aria-label={githubLabel}
      >
        <GithubIcon className="size-5" />
      </a>
    </div>
  );
}
