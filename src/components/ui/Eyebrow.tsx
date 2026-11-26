import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = { children: ReactNode; className?: string };

export const Eyebrow = ({ children, className }: EyebrowProps) => (
  <p
    className={cn(
      "text-signal flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase",
      className,
    )}
  >
    <span aria-hidden className="bg-signal/70 h-px w-6" />
    {children}
  </p>
);
