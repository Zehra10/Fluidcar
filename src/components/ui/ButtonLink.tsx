import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const variants = {
  primary: "bg-fg text-ink hover:bg-white",
  secondary: "border border-line-strong text-fg hover:border-fg/40 hover:bg-white/5",
} as const;

export const ButtonLink = ({ href, children, variant = "primary", className }: ButtonLinkProps) => (
  <a
    href={href}
    className={cn(
      "group inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]",
      variants[variant],
      className,
    )}
  >
    {children}
    <span
      aria-hidden
      className="ease-out-quart transition-transform duration-200 group-hover:translate-x-0.5"
    >
      →
    </span>
  </a>
);
