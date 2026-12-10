import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const webUrl = z.url({ protocol: /^https?$/ });
const assetUrl = z.union([webUrl, z.string().regex(/^\/(?![/\\])[^\\]*$/)]);
const link = z.object({ label: text, url: webUrl });
const photo = z.object({ src: assetUrl, alt: text, caption: text.optional() });
const video = z.object({
  type: z.literal('video'),
  src: assetUrl,
  title: text,
  caption: text.optional(),
  captions: assetUrl.optional(),
});
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text }),
  z.object({ type: z.literal('text'), text }),
  photo.extend({ type: z.literal('photo') }),
  video,
]);

export const profileSchema = z.object({
  name: text,
  headline: text.optional(),
  bio: text.optional(),
  portrait: photo.optional(),
  cv: assetUrl.optional(),
  links: z.array(link).default([]),
});

export const entrySchema = z.object({
  title: text,
  description: text.optional(),
  year: z.number().int().optional(),
  cover: photo.optional(),
  references: z.array(link).default([]),
  blocks: z.array(block).default([]),
  draft: z.boolean().default(false),
});
