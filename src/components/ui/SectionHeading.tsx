import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
};

export const SectionHeading = ({ id, eyebrow, title, intro, className }: SectionHeadingProps) => (
  <header className={cn("max-w-3xl", className)} data-reveal>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2
      id={id}
      className="text-fg mt-5 text-3xl leading-[1.1] font-semibold tracking-tight sm:text-4xl lg:text-5xl"
    >
      {title}
    </h2>
    {intro ? <p className="text-fg-muted mt-5 text-lg leading-relaxed">{intro}</p> : null}
  </header>
);
