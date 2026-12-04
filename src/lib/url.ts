// The site is served under a base path (see `base` in astro.config.mjs), so
// every root-relative link and asset path has to go through these helpers.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes a root-relative path ("/about/") with the base path. Leaves external URLs alone. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return base + path;
}

/** Removes the base path from a pathname, so "/video_portfolio/about/" becomes "/about/". */
export function stripBase(pathname: string): string {
  if (base && pathname.startsWith(base)) return pathname.slice(base.length) || '/';
  return pathname;
}
