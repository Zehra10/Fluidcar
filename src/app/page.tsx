import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/home/About";
import { Audiences } from "@/components/sections/home/Audiences";
import { Contact } from "@/components/sections/home/Contact";
import { Hero } from "@/components/sections/home/hero/Hero";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { News } from "@/components/sections/home/News";
import { ShadowMode } from "@/components/sections/home/shadow-mode/ShadowMode";
import { Technology } from "@/components/sections/home/Technology";
import { Timeline } from "@/components/sections/home/Timeline";
import { defaultLocale } from "@/i18n/config";
import { getHomePage, getLatestNews } from "@/lib/cms";

export default async function HomePage() {
  const [content, news] = await Promise.all([
    getHomePage(defaultLocale),
    getLatestNews(defaultLocale, 3),
  ]);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero content={content.hero} />
        <About content={content.about} />
        <HowItWorks content={content.howItWorks} />
        <ShadowMode content={content.shadowMode} />
        <Technology content={content.technology} />
        <Timeline content={content.timeline} />
        <Audiences content={content.audiences} />
        <News content={content.news} items={news} />
        <Contact content={content.contact} />
      </main>
      <SiteFooter content={content.footer} />
    </>
  );
}
