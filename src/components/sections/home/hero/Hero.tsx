import type { HomePageContent } from "@/content/schema";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroIntro } from "./HeroIntro";
import { HeroVisual } from "./HeroVisual";

type HeroProps = { content: HomePageContent["hero"] };

export const Hero = ({ content }: HeroProps) => (
  <section
    id="top"
    aria-labelledby="hero-title"
    className="relative isolate flex flex-col overflow-hidden pt-16 lg:min-h-[100svh] lg:justify-center"
  >
    {/* Subtle radial glow behind the vehicle. */}
    <div
      aria-hidden
      className="absolute inset-0 -z-20 bg-[radial-gradient(60%_55%_at_70%_55%,rgb(108_200_255/0.09),transparent_70%)]"
    />

    <Container className="relative z-10 pt-14 pb-4 lg:pt-0 lg:pb-0">
      <HeroIntro>
        <div className="max-w-xl xl:max-w-2xl">
          <div data-hero-fade>
            <Eyebrow>{content.eyebrow}</Eyebrow>
          </div>
          <h1
            id="hero-title"
            data-hero-title
            className="text-fg mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl"
          >
            {content.title}
          </h1>
          <p
            data-hero-fade
            className="text-fg-muted mt-6 max-w-lg text-base leading-relaxed sm:text-lg"
          >
            {content.lead}
          </p>
          <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={content.primaryCta.href}>{content.primaryCta.label}</ButtonLink>
            <ButtonLink href={content.secondaryCta.href} variant="secondary">
              {content.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </HeroIntro>
    </Container>

    <HeroVisual className="relative -z-10 aspect-[4/3] w-full sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto" />

    {/* Keeps the copy legible over the 3D scene on wide layouts. */}
    <div
      aria-hidden
      className="from-ink via-ink/75 pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[55%] bg-gradient-to-r to-transparent lg:block"
    />
    <div
      aria-hidden
      className="from-ink pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t to-transparent"
    />

    <Container className="relative z-10 pb-8 lg:absolute lg:inset-x-0 lg:bottom-0">
      <p className="text-fg-subtle font-mono text-[11px] tracking-[0.08em] lg:text-right">
        {content.visualNote}
      </p>
    </Container>
  </section>
);
