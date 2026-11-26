import type { HomePageContent } from "@/content/schema";

type EuAcknowledgementProps = HomePageContent["footer"]["euAcknowledgement"];

/**
 * PLACEHOLDER. The official EU emblem and funding statement must be supplied
 * by the project team; neither may be improvised.
 */
export const EuAcknowledgement = ({ emblem, text }: EuAcknowledgementProps) => (
  <div
    className="border-pending/40 bg-pending/[0.03] flex flex-col gap-4 rounded-2xl border border-dashed p-5 sm:flex-row sm:items-center"
    data-placeholder
  >
    <div
      role="img"
      aria-label={`${emblem.label} placeholder`}
      className="border-pending/50 text-pending flex aspect-[3/2] w-28 shrink-0 items-center justify-center rounded-md border border-dashed font-mono text-[10px] tracking-[0.14em] uppercase"
    >
      {emblem.label}
    </div>
    <div>
      <p className="text-pending font-mono text-[11px] tracking-[0.14em] uppercase">
        Placeholder · {text.label}
      </p>
      <p className="text-fg-muted mt-1.5 text-sm">{text.note}</p>
      <p className="text-fg-subtle mt-1 text-sm">{emblem.note}</p>
    </div>
  </div>
);
