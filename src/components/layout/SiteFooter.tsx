import type { HomePageContent } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { EuAcknowledgement } from "./EuAcknowledgement";
import { Wordmark } from "./Wordmark";

type SiteFooterProps = { content: HomePageContent["footer"] };

export const SiteFooter = ({ content }: SiteFooterProps) => (
  <footer className="border-line bg-graphite-950 border-t">
    <Container className="py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Wordmark />
          <p className="text-fg-muted mt-3 text-sm">{content.projectExpansion}</p>
          <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {content.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-fg-subtle font-mono text-[11px] tracking-[0.14em] uppercase">
                  {fact.label}
                </dt>
                <dd className="text-fg mt-1 text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <EuAcknowledgement {...content.euAcknowledgement} />
      </div>

      <div className="border-line text-fg-subtle mt-14 flex flex-col gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>FLUIDCAR project website · development preview</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal (pending)">
          {content.legalLinks.map((link) => (
            <li key={link.label} data-placeholder>
              {link.label} <span className="text-pending">({link.note.toLowerCase()})</span>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </footer>
);
