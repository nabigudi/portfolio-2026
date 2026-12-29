import NextLink from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const linkVariants = cva(
  "transition-colors hover:text-foreground hover:underline hover:decoration-2 hover:underline-offset-8",
  {
    variants: {
      variant: {
        accent:
          "text-primary font-semibold underline decoration-secondary decoration-2 underline-offset-8",
        muted: "text-muted-foreground",
      },
      size: {
        sm: "text-sm",
        base: "text-base font-bold",
      },
    },
    defaultVariants: {
      variant: "accent",
      size: "sm",
    },
  },
);

type LinkProps = React.ComponentProps<typeof NextLink> &
  VariantProps<typeof linkVariants>;

function Link({ className, variant, size, ...props }: LinkProps) {
  return (
    <NextLink
      className={cn(linkVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type AnchorLinkProps = React.ComponentProps<"a"> &
  VariantProps<typeof linkVariants>;

function AnchorLink({ className, variant, size, ...props }: AnchorLinkProps) {
  return (
    <a className={cn(linkVariants({ variant, size }), className)} {...props} />
  );
}

export { Link, AnchorLink, linkVariants };
