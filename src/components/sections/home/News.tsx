import type { HomePageContent, NewsItem } from "@/content/schema";
import { Container } from "@/components/ui/Container";
import { PendingNote } from "@/components/ui/PendingNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type NewsProps = { content: HomePageContent["news"]; items: NewsItem[] };

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

const NewsCard = ({ item }: { item: NewsItem }) => (
  <li data-reveal>
    <a
      href={item.href}
      className="group border-line bg-graphite-950 hover:border-line-strong flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300"
    >
      <time dateTime={item.date} className="text-fg-subtle font-mono text-xs">
        {formatDate(item.date)}
      </time>
      <h3 className="text-fg mt-4 text-lg font-medium group-hover:text-white">{item.title}</h3>
      <p className="text-fg-muted mt-2 line-clamp-3">{item.excerpt}</p>
    </a>
  </li>
);

/** Empty-state skeleton cards show where CMS posts will appear. */
const PlaceholderCard = () => (
  <li
    aria-hidden
    className="border-line-strong flex h-44 flex-col gap-3 rounded-2xl border border-dashed p-6"
  >
    <span className="bg-graphite-700 h-2.5 w-20 rounded-full" />
    <span className="bg-graphite-800 mt-3 h-3.5 w-4/5 rounded-full" />
    <span className="bg-graphite-800 h-3.5 w-3/5 rounded-full" />
  </li>
);

export const News = ({ content, items }: NewsProps) => (
  <section id="news" aria-labelledby="news-title" className="border-line border-t py-24 lg:py-32">
    <Reveal>
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="news-title" {...content} />
          {items.length === 0 ? (
            <PendingNote {...content.placeholder} className="lg:max-w-sm" />
          ) : null}
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.length > 0
            ? items.map((item) => <NewsCard key={item.id} item={item} />)
            : [0, 1, 2].map((key) => <PlaceholderCard key={key} />)}
        </ul>
      </Container>
    </Reveal>
  </section>
);
