type PageShellProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <main
      className={`mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pb-12 pt-4 sm:pb-16 sm:pt-6 ${className}`}
    >
      {children}
    </main>
  );
}
