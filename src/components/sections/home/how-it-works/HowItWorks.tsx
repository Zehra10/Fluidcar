import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PipelineStepper } from "./PipelineStepper";

type HowItWorksProps = { content: HomePageContent["howItWorks"] };

export const HowItWorks = ({ content }: HowItWorksProps) => (
  <section
    id="how-it-works"
    aria-labelledby="how-title"
    className="border-line bg-graphite-950/60 relative border-t py-24 lg:py-32"
  >
    <Container>
      <Reveal>
        <SectionHeading id="how-title" {...content} />
      </Reveal>
      <div className="mt-14 lg:mt-6">
        <PipelineStepper steps={content.steps} />
      </div>
    </Container>
  </section>
);
