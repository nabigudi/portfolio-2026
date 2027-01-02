"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@/components/ui/link";
import { cn } from "cn";

export type PageTitleBreadcrumb = {
  href: string;
  label: string;
  current: string;
};

export type PageTitleMeta = {
  tags?: React.ReactNode;
  date?: string;
};

type PageTitleProps = {
  title: string;
  breadcrumb?: PageTitleBreadcrumb;
  description?: string;
  meta?: PageTitleMeta;
  /** Matches page content width; project detail uses wider layout. */
  contentWidth?: "default" | "wide";
  className?: string;
};

const COMPACT_SCROLL_THRESHOLD = 48;

export function PageTitle({
  title,
  breadcrumb,
  description,
  meta,
  contentWidth = "default",
  className,
}: PageTitleProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [barHeight, setBarHeight] = useState(0);
  const [compact, setCompact] = useState(false);

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const updateHeight = () => {
      setBarHeight(bar.offsetHeight);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(bar);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [title, breadcrumb, description, meta, compact]);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > COMPACT_SCROLL_THRESHOLD);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasDetails =
    Boolean(description) || Boolean(meta?.tags) || Boolean(meta?.date);
  const showDetails = hasDetails && !compact;

  const maxWidthClass = contentWidth === "wide" ? "max-w-5xl" : "max-w-3xl";

  return (
    <>
      <div
        ref={barRef}
        className={cn(
          "fixed inset-x-0 z-50 pt-2 sm:pt-3",
          compact ? "pb-10 sm:pb-12" : "pb-6",
          className,
        )}
        style={{ top: "var(--site-header-height)" }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-background from-70% to-transparent"
          aria-hidden
        />
        <div className={cn("relative mx-auto w-full px-6", maxWidthClass)}>
          {breadcrumb ? (
            <nav
              aria-label="Breadcrumb"
              className={cn(
                "text-sm text-muted-foreground",
                showDetails ? "mb-4" : "mb-2",
              )}
            >
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href={breadcrumb.href} variant="muted">
                    {breadcrumb.label}
                  </Link>
                </li>
                <li aria-hidden className="text-border">
                  /
                </li>
                <li className="font-medium text-foreground">
                  {breadcrumb.current}
                </li>
              </ol>
            </nav>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <h1
              className={cn(
                "font-semibold tracking-tight text-primary transition-all duration-300 pt-3",
                compact ? "text-xl sm:text-2xl" : "text-3xl sm:text-4xl",
              )}
            >
              {title}
            </h1>
            {showDetails && meta?.tags ? (
              <div className="flex flex-wrap items-center gap-2">
                {meta.tags}
              </div>
            ) : null}
          </div>

          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
              showDetails
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            )}
            aria-hidden={!showDetails}
          >
            <div className="overflow-hidden">
              {description ? (
                <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                  {description}
                </p>
              ) : null}
              {meta?.date ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  {meta.date}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div
        className="shrink-0"
        style={{ height: barHeight > 0 ? barHeight : undefined }}
        aria-hidden
      />
    </>
  );
}
