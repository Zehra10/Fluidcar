import { cn } from "@/lib/cn";

/**
 * PLACEHOLDER WORDMARK. Typeset text only; replace with the official FLUIDCAR
 * logo files once supplied (do not redraw or restyle the official logo).
 */
export const Wordmark = ({ className }: { className?: string }) => (
  <span className={cn("text-fg font-mono text-[15px] font-semibold tracking-[0.32em]", className)}>
    FLUIDCAR
  </span>
);
