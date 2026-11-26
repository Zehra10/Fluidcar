import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { PendingNote } from "@/components/ui/PendingNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TimelineProps = { content: HomePageContent["timeline"] };

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

const monthsBetween = (startIso: string, endIso: string) => {
  const start = new Date(`${startIso}T00:00:00Z`);
  const end = new Date(`${endIso}T00:00:00Z`);
  return (
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    end.getUTCMonth() -
    start.getUTCMonth() +
    1
  );
};

/** Year boundaries inside the project period, as a fraction of its length. */
const yearMarkers = (startIso: string, totalMonths: number) => {
  const start = new Date(`${startIso}T00:00:00Z`);
  return Array.from({ length: totalMonths }, (_, i) => {
    const date = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1));
    return { month: date.getUTCMonth(), year: date.getUTCFullYear(), position: i / totalMonths };
  }).filter((entry) => entry.month === 0);
};

export const Timeline = ({ content }: TimelineProps) => {
  const totalMonths = monthsBetween(content.start.date, content.end.date);
  const years = yearMarkers(content.start.date, totalMonths);

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="border-line border-t py-24 lg:py-32"
    >
      <Reveal>
        <Container>
          <SectionHeading id="timeline-title" {...content} />

          <div data-reveal className="mt-16">
            {/* Month scale */}
            <div aria-hidden className="relative h-10">
              {Array.from({ length: totalMonths + 1 }, (_, i) => (
                <span
                  key={i}
                  className="bg-line-strong absolute bottom-0 w-px"
                  style={{ left: `${(i / totalMonths) * 100}%`, height: i % 3 === 0 ? 12 : 6 }}
                />
              ))}
              {years.map((year) => (
                <span
                  key={year.year}
                  className="text-fg-subtle absolute top-0 -translate-x-1/2 font-mono text-xs"
                  style={{ left: `${year.position * 100}%` }}
                >
                  {year.year}
                </span>
              ))}
            </div>

            {/* Project bar: verified start and end; everything between is pending. */}
            <div aria-hidden className="bg-graphite-700 relative mt-2 h-1.5 rounded-full">
              <div className="from-signal via-signal/30 to-signal absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r" />
              <span className="border-ink bg-signal absolute top-1/2 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" />
              <span className="border-ink bg-signal absolute top-1/2 right-0 size-3.5 translate-x-1/2 -translate-y-1/2 rounded-full border-2" />
            </div>

            <ol className="mt-8 grid gap-6 sm:grid-cols-[1fr_1.4fr_1fr] sm:items-start">
              <li>
                <p className="text-signal font-mono text-xs tracking-[0.14em] uppercase">
                  <time dateTime={content.start.date}>{formatDate(content.start.date)}</time>
                </p>
                <p className="text-fg mt-1.5 text-lg font-medium">{content.start.title}</p>
              </li>
              <li className="sm:order-none">
                <PendingNote {...content.milestonesPlaceholder} />
              </li>
              <li className="sm:text-right">
                <p className="text-signal font-mono text-xs tracking-[0.14em] uppercase">
                  <time dateTime={content.end.date}>{formatDate(content.end.date)}</time>
                </p>
                <p className="text-fg mt-1.5 text-lg font-medium">{content.end.title}</p>
              </li>
            </ol>
          </div>
        </Container>
      </Reveal>
    </section>
  );
};
