import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type AudiencesProps = { content: HomePageContent["audiences"] };

export const Audiences = ({ content }: AudiencesProps) => (
  <section
    id="audiences"
    aria-labelledby="audiences-title"
    className="border-line bg-graphite-950/60 border-t py-24 lg:py-32"
  >
    <Reveal>
      <Container>
        <SectionHeading id="audiences-title" {...content} />
        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <li key={item.title} data-reveal className="border-line border-t py-7">
              <h3 className="text-fg font-medium">{item.title}</h3>
              <p className="text-fg-muted mt-2 leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Reveal>
  </section>
);
