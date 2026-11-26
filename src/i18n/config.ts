/**
 * Locale configuration.
 *
 * Milestone 1 ships English only. The content layer already takes a `locale`
 * argument everywhere, so adding a language later means: add it here, add its
 * content (or let WordPress serve it), and move routes under `app/[locale]/`.
 *
 * Planned additional languages must be confirmed by the project team before
 * they are enabled (the brand guidelines list tr, de, fr; earlier project
 * direction mentioned es).
 */
export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
