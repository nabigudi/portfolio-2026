type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main
      className={`mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-12 sm:py-16 ${className}`}
    >
      {children}
    </main>
  );
}

type PageHeadingProps = {
  title: string;
  description?: string;
};

export function PageHeading({ title, description }: PageHeadingProps) {
  return (
    <header className="mb-10">
      <h1 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
          {description}
        </p>
      )}
    </header>
  );
}
