import { z } from "zod";

/**
 * CMS-agnostic content contract for the homepage.
 *
 * Every content source (local files today, WordPress REST later) must produce
 * data that passes these schemas. Components only ever see the inferred types.
 */

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

/** Marks a piece of content that still needs approved information or assets. */
const placeholderSchema = z.object({
  label: z.string().min(1),
  note: z.string().min(1),
});

const sectionIntroSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  intro: z.string().optional(),
});

const featureSchema = z.object({
  title: z.string().min(1),
  body: z.string().min(1),
});

export const homePageSchema = z.object({
  meta: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  hero: z.object({
    eyebrow: z.string().min(1),
    title: z.string().min(1),
    lead: z.string().min(1),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    visualNote: z.string().min(1),
  }),
  about: sectionIntroSchema.extend({
    points: z.array(featureSchema).min(1),
  }),
  howItWorks: sectionIntroSchema.extend({
    steps: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          title: z.string().min(1),
          body: z.string().min(1),
        }),
      )
      .min(1),
  }),
  shadowMode: sectionIntroSchema.extend({
    disclaimer: z.string().min(1),
    humanLabel: z.string().min(1),
    modelLabel: z.string().min(1),
    controlLabel: z.string().min(1),
    controlValue: z.string().min(1),
    modelStatusLabel: z.string().min(1),
    modelStatus: z.string().min(1),
    channels: z.array(
      z.object({ id: z.enum(["steering", "throttle", "brake"]), label: z.string() }),
    ),
    notes: z.array(z.string().min(1)),
  }),
  technology: sectionIntroSchema.extend({
    items: z.array(featureSchema.extend({ tag: z.string().min(1) })).min(1),
  }),
  timeline: sectionIntroSchema.extend({
    start: z.object({ date: z.iso.date(), title: z.string().min(1) }),
    end: z.object({ date: z.iso.date(), title: z.string().min(1) }),
    milestonesPlaceholder: placeholderSchema,
  }),
  audiences: sectionIntroSchema.extend({
    items: z.array(featureSchema).min(1),
  }),
  news: sectionIntroSchema.extend({
    placeholder: placeholderSchema,
  }),
  contact: sectionIntroSchema.extend({
    body: z.string().min(1),
    placeholder: placeholderSchema,
  }),
  footer: z.object({
    projectName: z.string().min(1),
    projectExpansion: z.string().min(1),
    facts: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })),
    euAcknowledgement: z.object({
      emblem: placeholderSchema,
      text: placeholderSchema,
    }),
    legalLinks: z.array(placeholderSchema),
  }),
});

export const newsItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string(),
  date: z.iso.date(),
  href: z.string().min(1),
  image: z
    .object({ src: z.string().min(1), alt: z.string(), width: z.number(), height: z.number() })
    .nullable(),
});

export type HomePageContent = z.infer<typeof homePageSchema>;
export type NewsItem = z.infer<typeof newsItemSchema>;
export type Placeholder = z.infer<typeof placeholderSchema>;
export type ContentLink = z.infer<typeof linkSchema>;
