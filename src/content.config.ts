import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per project in src/content/projects/.
 * The frontmatter is validated against this schema at build time,
 * so a typo in a field name fails the build instead of shipping.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One or two sentences shown on the index and in link previews.
      dek: z.string(),
      date: z.coerce.date(),
      outlet: z.string(),
      // What you did on the piece, e.g. ["Producer", "Camera", "Editor"].
      role: z.array(z.string()).min(1),
      // Running time as you'd write it on a slate: "4:12".
      duration: z.string().regex(/^\d{1,2}:\d{2}(:\d{2})?$/, 'Use m:ss or h:mm:ss'),

      video: z.object({
        provider: z.enum(['vimeo', 'youtube', 'mux', 'cloudflare', 'file']),
        // Vimeo/YouTube video ID, Mux playback ID, Cloudflare Stream UID,
        // or for "file" a path under /public such as "/video/piece.mp4".
        id: z.string(),
      }),

      // Local image in src/assets so Astro can resize and compress it.
      poster: image(),
      posterAlt: z.string(),
      // Optional 3–6 second silent loop shown on hover on the index.
      // Path under /public, e.g. "/previews/night-shift.mp4".
      preview: z.string().optional(),

      collaborators: z.array(z.object({ name: z.string(), role: z.string() })).default([]),
      awards: z.array(z.string()).default([]),
      // Link to where the piece was originally published.
      originalUrl: z.url().optional(),

      // The featured project spans the full width at the top of the index.
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
