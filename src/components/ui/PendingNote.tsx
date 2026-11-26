import type { Placeholder } from "@/content/schema";
import { cn } from "@/lib/cn";

type PendingNoteProps = Placeholder & { className?: string };

/** Visibly marks content that still needs approved information or assets. */
export const PendingNote = ({ label, note, className }: PendingNoteProps) => (
  <div
    className={cn(
      "border-pending/40 bg-pending/[0.04] rounded-xl border border-dashed px-4 py-3",
      className,
    )}
    data-placeholder
  >
    <p className="text-pending flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase">
      <span aria-hidden className="bg-pending size-1.5 rounded-full" />
      Placeholder · {label}
    </p>
    <p className="text-fg-muted mt-1.5 text-sm">{note}</p>
  </div>
);
