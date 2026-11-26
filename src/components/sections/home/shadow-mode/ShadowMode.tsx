import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShadowModeChart } from "./ShadowModeChart";

type ShadowModeProps = { content: HomePageContent["shadowMode"] };

const SteeringWheelIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden
  >
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M3.5 10.5 9.8 11.4M20.5 10.5l-6.3.9M12 14.2V21" />
  </svg>
);

const ObserveIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden
  >
    <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

export const ShadowMode = ({ content }: ShadowModeProps) => (
  <section
    id="shadow-mode"
    aria-labelledby="shadow-title"
    className="border-line relative border-t py-24 lg:py-36"
  >
    <Reveal>
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading id="shadow-title" {...content} />
          <ul className="mt-10 flex flex-col gap-3" data-reveal>
            {content.notes.map((note) => (
              <li key={note} className="text-fg-muted flex gap-3">
                <span aria-hidden className="bg-human mt-2.5 size-1.5 shrink-0 rounded-full" />
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="border-line bg-graphite-950 rounded-3xl border p-4 sm:p-7">
          {/* Control status: the human always holds control; the model only observes. */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="border-human/30 bg-human/[0.04] flex items-start gap-3 rounded-2xl border p-4">
              <span className="text-human mt-0.5">
                <SteeringWheelIcon />
              </span>
              <div>
                <p className="text-fg-subtle font-mono text-[11px] tracking-[0.14em] uppercase">
                  {content.controlLabel}
                </p>
                <p className="text-human mt-1 font-medium">{content.controlValue}</p>
              </div>
            </div>
            <div className="border-signal/35 flex items-start gap-3 rounded-2xl border border-dashed p-4">
              <span className="text-signal mt-0.5">
                <ObserveIcon />
              </span>
              <div>
                <p className="text-fg-subtle font-mono text-[11px] tracking-[0.14em] uppercase">
                  {content.modelStatusLabel}
                </p>
                <p className="text-fg-muted mt-1 text-sm">{content.modelStatus}</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <ShadowModeChart
              channels={content.channels}
              humanLabel={content.humanLabel}
              modelLabel={content.modelLabel}
              disclaimer={content.disclaimer}
            />
          </div>
        </div>
      </Container>
    </Reveal>
  </section>
);
