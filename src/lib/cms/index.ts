import { cacheLife, cacheTag } from "next/cache";
import { defaultLocale, type Locale } from "@/i18n/config";
import { localAdapter } from "./local";
import { wordpressAdapter } from "./wordpress";
import type { ContentAdapter } from "./types";

const selectAdapter = (): ContentAdapter =>
  process.env.CMS_SOURCE === "wordpress" ? wordpressAdapter : localAdapter;

export const getHomePage = async (locale: Locale = defaultLocale) => {
  "use cache";
  cacheLife("hours");
  cacheTag("home");
  return selectAdapter().getHomePage(locale);
};

export const getLatestNews = async (locale: Locale = defaultLocale, limit = 3) => {
  "use cache";
  cacheLife("hours");
  cacheTag("news");
  return selectAdapter().getLatestNews(locale, limit);
};
