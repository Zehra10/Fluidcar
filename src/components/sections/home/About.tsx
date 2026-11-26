import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

type AboutProps = { content: HomePageContent["about"] };

export const About = ({ content }: AboutProps) => (
  <section id="about" aria-labelledby="about-title" className="relative py-24 lg:py-36">
    <Reveal>
      <Container className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <SectionHeading id="about-title" {...content} />
        <ol className="flex flex-col">
          {content.points.map((point, index) => (
            <li
              key={point.title}
              data-reveal
              className="border-line grid grid-cols-[3rem_1fr] gap-4 border-t py-7 last:border-b"
            >
              <span className="text-signal font-mono text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-fg text-lg font-medium">{point.title}</h3>
                <p className="text-fg-muted mt-2 leading-relaxed">{point.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Reveal>
  </section>
);
