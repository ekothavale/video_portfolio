import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Published projects, featured first, then newest first. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}

export function formatDate(date: Date, style: 'long' | 'short' = 'long') {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: style === 'long' ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}

/** Builds the iframe URL for hosted players. Returns null for self-hosted files. */
export function embedUrl(video: Project['data']['video']): string | null {
  const id = encodeURIComponent(video.id);
  switch (video.provider) {
    case 'vimeo':
      return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    case 'mux':
      return `https://player.mux.com/${id}?autoplay=true`;
    case 'cloudflare':
      return `https://iframe.videodelivery.net/${id}?autoplay=true`;
    case 'file':
      return null;
  }
}
