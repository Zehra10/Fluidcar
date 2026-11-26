import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TechnologyProps = { content: HomePageContent["technology"] };

export const Technology = ({ content }: TechnologyProps) => (
  <section
    id="technology"
    aria-labelledby="technology-title"
    className="border-line bg-graphite-950/60 border-t py-24 lg:py-32"
  >
    <Reveal>
      <Container>
        <SectionHeading id="technology-title" {...content} />
        <ul className="border-line bg-line mt-14 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item) => (
            <li
              key={item.title}
              data-reveal
              className="group bg-graphite-950 hover:bg-graphite-900 relative p-7 transition-colors duration-300"
            >
              <span
                aria-hidden
                className="bg-signal ease-out-quart absolute inset-x-7 top-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
              />
              <p className="text-signal font-mono text-[11px] tracking-[0.16em] uppercase">
                {item.tag}
              </p>
              <h3 className="text-fg mt-8 text-xl font-medium">{item.title}</h3>
              <p className="text-fg-muted mt-3 leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Reveal>
  </section>
);
