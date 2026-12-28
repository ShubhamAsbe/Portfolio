import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-[0.95rem] font-medium whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-text hover:text-bg",
  secondary: "border border-line-strong bg-surface/60 text-text hover:border-accent hover:text-accent",
  ghost: "text-muted hover:bg-raised hover:text-text",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = ComponentProps<"a"> & { href: string; variant?: Variant };

/** Uses next/link for pages, and a plain anchor for files and other sites. */
export function ButtonLink({ href, variant, className, ...props }: ButtonLinkProps) {
  const classes = buttonClass(variant, className);
  const external = href.startsWith("http");

  if (external || props.download !== undefined || props.target || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  }
  return <Link href={href} className={classes} {...props} />;
}
