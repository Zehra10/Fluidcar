import type { Locale } from "@/i18n/config";
import type { HomePageContent, NewsItem } from "@/content/schema";

/** A content source the site can read from. Implemented by `local` and `wordpress`. */
export type ContentAdapter = {
  getHomePage: (locale: Locale) => Promise<HomePageContent>;
  getLatestNews: (locale: Locale, limit: number) => Promise<NewsItem[]>;
};
