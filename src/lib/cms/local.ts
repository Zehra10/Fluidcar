import { homeEn } from "@/content/en/home";
import { homePageSchema, type HomePageContent } from "@/content/schema";
import type { Locale } from "@/i18n/config";
import type { ContentAdapter } from "./types";

const homeByLocale: Record<Locale, HomePageContent> = {
  en: homeEn,
};

/** Reads content bundled with the site. Used until WordPress is connected. */
export const localAdapter: ContentAdapter = {
  getHomePage: async (locale) => homePageSchema.parse(homeByLocale[locale]),
  // No news has been published yet; the section renders its placeholder.
  getLatestNews: async () => [],
};
