import { z } from "zod";
import { newsItemSchema, type NewsItem } from "@/content/schema";
import type { Locale } from "@/i18n/config";
import type { ContentAdapter } from "./types";

/**
 * WordPress (headless, REST API) adapter. NOT ACTIVE in Milestone 1.
 *
 * Planned WordPress setup:
 * - Homepage fields: a "home" page with ACF fields exposed via REST
 *   (`/wp-json/wp/v2/pages?slug=home&acf_format=standard`).
 * - News: standard posts (`/wp-json/wp/v2/posts?_embed&per_page=N`).
 * - Languages: Polylang or WPML, filtered with `?lang=<locale>`.
 *
 * Every response is validated against the shared content schema, so a CMS
 * change can never silently break the page. Rendered WP HTML must be
 * sanitised before use (add `sanitize-html` when the first HTML field lands).
 */

const REVALIDATE_SECONDS = 300;

const getBaseUrl = (): string => {
  const baseUrl = process.env.WORDPRESS_API_URL;
  if (!baseUrl) {
    throw new Error("WORDPRESS_API_URL is not set. Set CMS_SOURCE=local or configure the CMS URL.");
  }
  return baseUrl.replace(/\/$/, "");
};

const fetchJson = async (path: string, tags: string[]): Promise<unknown> => {
  const response = await fetch(`${getBaseUrl()}/wp-json${path}`, {
    next: { revalidate: REVALIDATE_SECONDS, tags },
  });
  if (!response.ok) {
    throw new Error(`WordPress request failed (${response.status}) for ${path}`);
  }
  return response.json();
};

/** Minimal shape of a WP REST post that we map from. */
const wpPostSchema = z.object({
  id: z.number(),
  date: z.string(),
  link: z.string(),
  title: z.object({ rendered: z.string() }),
  excerpt: z.object({ rendered: z.string() }),
});

const stripTags = (html: string): string => html.replace(/<[^>]*>/g, "").trim();

const toNewsItem = (post: z.infer<typeof wpPostSchema>): NewsItem =>
  newsItemSchema.parse({
    id: String(post.id),
    title: stripTags(post.title.rendered),
    excerpt: stripTags(post.excerpt.rendered),
    date: post.date.slice(0, 10),
    href: post.link,
    image: null,
  });

export const wordpressAdapter: ContentAdapter = {
  getHomePage: async (locale: Locale) => {
    // Mapping from ACF fields to HomePageContent is defined once the WP field
    // groups exist. Until then this adapter must not be selected.
    throw new Error(`WordPress homepage mapping is not implemented yet (locale: ${locale}).`);
  },
  getLatestNews: async (locale, limit) => {
    const raw = await fetchJson(`/wp/v2/posts?per_page=${limit}&_embed&lang=${locale}`, ["news"]);
    return z.array(wpPostSchema).parse(raw).map(toNewsItem);
  },
};
