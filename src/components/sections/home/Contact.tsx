import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PendingNote } from "@/components/ui/PendingNote";
import { Reveal } from "@/components/ui/Reveal";

type ContactProps = { content: HomePageContent["contact"] };

export const Contact = ({ content }: ContactProps) => (
  <section
    id="contact"
    aria-labelledby="contact-title"
    className="border-line relative overflow-hidden border-t py-28 lg:py-40"
  >
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_100%,rgb(108_200_255/0.1),transparent_70%)]"
    />
    <Reveal>
      <Container className="flex flex-col items-center text-center">
        <div data-reveal className="flex flex-col items-center">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2
            id="contact-title"
            className="text-fg mt-6 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {content.title}
          </h2>
          <p className="text-fg-muted mt-6 max-w-xl text-lg">{content.body}</p>
        </div>
        <PendingNote {...content.placeholder} className="mt-10 w-full max-w-md text-left" />
      </Container>
    </Reveal>
  </section>
);
